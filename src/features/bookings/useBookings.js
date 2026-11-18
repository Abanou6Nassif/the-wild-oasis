import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getBookings } from "../../services/apiBookings";
import { useSearchParams } from "react-router";
import { PAGE_SIZE } from "../../utils/constants";

export function useBookings() {
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();

  // Filtering
  const filterValue = searchParams.get("status") || "all";
  const filter =
    !filterValue || filterValue === "all"
      ? null
      : { field: "status", value: filterValue, method: "eq" };

  // Sorting
  const sortByRaw = searchParams.get("sortBy") || "startDate-desc";

  const sortByFields =
    !sortByRaw || sortByRaw === "startDate-desc" ? null : sortByRaw.split("-");

  let sortBy;

  if (!sortByFields) sortBy = null;
  else {
    const [field, direction] = sortByFields;
    sortBy = { field, direction };
  }

  // Pagination
  const page = !searchParams.get("page") ? 1 : Number(searchParams.get("page"));
  const {
    status,
    data: { data: bookings, count } = {},
    error,
    isLoading,
  } = useQuery({
    // We added the filter object here as a queryKey also, so it works like a dependency array
    // whenever the object changes the data got refetched with that new key
    queryKey: ["bookings", filter, sortBy, page],
    queryFn: () => getBookings({ filter, sortBy, page }),
  });

  // Pre-fetching
  const pageCount = count / PAGE_SIZE;
  if (page) {
    if (page < pageCount) {
      queryClient.query({
        queryKey: ["bookings", filter, sortBy, page + 1],
        queryFn: () => getBookings({ filter, sortBy, page: page + 1 }),
      });
    }

    if (page > 1) {
      queryClient.query({
        queryKey: ["bookings", filter, sortBy, page - 1],
        queryFn: () => getBookings({ filter, sortBy, page: page - 1 }),
      });
    }
  }

  return { status, bookings, error, isLoading, count };
}
