import { buddhistHolidayDates, fixedHolidayKeys } from "@/data/holidays";

export function generateHolidayKeys(
  year: number,
): Record<string, { key: string; observed?: boolean }> {
  const holidays: Record<string, { key: string; observed?: boolean }> = {};

  // Add fixed holidays
  for (const [date, key] of Object.entries(fixedHolidayKeys)) {
    holidays[`${year}-${date}`] = { key };

    // Add observed holiday if it falls on weekend
    const [month, day] = date.split("-").map(Number);
    const holidayDate = new Date(year, month - 1, day);
    const dayOfWeek = holidayDate.getDay();

    if (dayOfWeek === 0) {
      // Sunday -> Monday
      const observed = new Date(year, month - 1, day + 1);
      const obsKey = `${year}-${String(observed.getMonth() + 1).padStart(2, "0")}-${String(observed.getDate()).padStart(2, "0")}`;
      holidays[obsKey] = { key, observed: true };
    } else if (dayOfWeek === 6) {
      // Saturday -> Monday
      const observed = new Date(year, month - 1, day + 2);
      const obsKey = `${year}-${String(observed.getMonth() + 1).padStart(2, "0")}-${String(observed.getDate()).padStart(2, "0")}`;
      if (!holidays[obsKey]) {
        holidays[obsKey] = { key, observed: true };
      }
    }
  }

  // Songkran Festival (April 13-15)
  holidays[`${year}-04-13`] = { key: "songkran" };
  holidays[`${year}-04-14`] = { key: "songkran" };
  holidays[`${year}-04-15`] = { key: "songkran" };

  // Add lunar-based Buddhist holidays
  const lunarHolidays = buddhistHolidayDates[year];
  if (lunarHolidays) {
    for (const [date, key] of Object.entries(lunarHolidays)) {
      holidays[`${year}-${date}`] = { key };
    }
  }

  return holidays;
}
