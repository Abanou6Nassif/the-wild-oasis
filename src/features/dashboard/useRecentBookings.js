import { useSearchParams } from "react-router";
import { subDays } from "date-fns";
import { useQuery } from "@tanstack/react-query";
import { getBookingsAfterDate } from "../../services/apiBookings";

export function useRecentBookings() {
  const [searchParms] = useSearchParams();
  const numDays = !searchParms.get("last")
    ? 7
    : Number(searchParms.get("last"));

  const queryDate = subDays(new Date(), numDays);

  const { data: bookings, isPending: isLoadingBookings } = useQuery({
    queryFn: () => getBookingsAfterDate(queryDate),
    queryKey: ["bookings", `last-${numDays}`],
  });

  return { bookings, isLoadingBookings };
}
