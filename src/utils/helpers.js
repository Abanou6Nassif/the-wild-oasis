import { formatDistance, parseISO, startOfDay, subDays } from "date-fns";
import { differenceInDays } from "date-fns";

// We want to make this function work for both Date objects and strings (which come from Supabase)
export const subtractDates = (dateStr1, dateStr2) =>
  differenceInDays(parseISO(String(dateStr1)), parseISO(String(dateStr2)));

export const formatDistanceFromNow = (dateStr) =>
  formatDistance(parseISO(dateStr), new Date(), {
    addSuffix: true,
  })
    .replace("about ", "")
    .replace("in", "In");

// Supabase needs an ISO date string. However, that string will be different on every render because the MS or SEC have changed, which isn't good. So we use this trick to remove any time
export const getToday = function (options = {}) {
  const today = new Date();

  // This is necessary to compare with created_at from Supabase, because it it not at 0.0.0.0, so we need to set the date to be END of the day when we compare it with earlier dates
  if (options?.end)
    // Set to the last second of the day
    today.setUTCHours(23, 59, 59, 999);
  else today.setUTCHours(0, 0, 0, 0);
  return today.toISOString();
};

export const formatCurrency = (value) =>
  new Intl.NumberFormat("en", { style: "currency", currency: "USD" }).format(
    value,
  );

export function occupation(confirmedStays, numDays) {
  const today = startOfDay(new Date());
  const subDate = subDays(today, numDays);

  const occupation = confirmedStays.reduce((acc, curr) => {
    const currentBookingStartDate = new Date(curr.startDate);
    const currentBookingEndDate = new Date(curr.endDate);
    if (currentBookingEndDate <= subDate || currentBookingStartDate > today) {
      return acc + 0;
    } else if (
      currentBookingStartDate >= subDate &&
      currentBookingEndDate <= today
    ) {
      return acc + curr.numNights;
    } else if (
      currentBookingStartDate < subDate &&
      currentBookingEndDate <= today
    ) {
      const NightsDiff = differenceInDays(subDate, currentBookingStartDate);
      return acc + curr.numNights - NightsDiff;
    } else if (
      currentBookingStartDate >= subDate &&
      currentBookingEndDate > today
    ) {
      const NightsDiff = differenceInDays(currentBookingEndDate, today);
      return acc + curr.numNights - NightsDiff;
    } else {
      const NightsDiff1 = differenceInDays(subDate, currentBookingStartDate);
      const NightsDiff2 = differenceInDays(currentBookingEndDate, today);
      return acc + curr.numNights - NightsDiff1 - NightsDiff2;
    }
  }, 0);

  return occupation;
}
