import { useQuery } from "@tanstack/react-query";
import { getBookings } from "../../services/apiBookings";
import { useSearchParams } from "react-router";

export function useBookings() {
  const [searchParams] = useSearchParams();

  const filterValue = searchParams.get("status");
  const filter =
    !filterValue || filterValue === "all"
      ? null
      : { field: "status", value: filterValue, method: "eq" };

  const {
    status,
    data: bookings,
    error,
    isLoading,
  } = useQuery({
    // We added the filter object here as a queryKey also, so it works like a dependency array
    // whenever the object changes the data got refetched with that new key
    queryKey: ["bookings", filter],
    queryFn: () => getBookings({ filter }),
  });

  return { status, bookings, error, isLoading };
}
