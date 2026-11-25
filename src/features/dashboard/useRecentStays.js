import { useSearchParams } from "react-router";
import { subDays } from "date-fns";
import { useQuery } from "@tanstack/react-query";
import { getStaysAfterDate } from "../../services/apiBookings";

export function useRecentStays() {
  const [searchParms] = useSearchParams();
  const numDays = !searchParms.get("last")
    ? 7
    : Number(searchParms.get("last"));

  const queryDate = subDays(new Date(), numDays);

  const { data: stays, isPending: isLoadingStays } = useQuery({
    queryFn: () => getStaysAfterDate(queryDate),
    queryKey: ["stays", `last-${numDays}`],
  });

  const confirmedStays = stays?.filter(
    (stay) => stay.status === "checked-in" || stay.status === "checked-out",
  );

  return { confirmedStays, isLoadingStays, numDays };
}
