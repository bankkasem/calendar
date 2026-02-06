"use client";

import { useMemo, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";

// Thai Buddhist holidays (lunar-based) - approximate dates for 2020-2030
const buddhistHolidayDates: Record<number, Record<string, string>> = {
  2020: {
    "02-08": "makhaBucha",
    "05-06": "visakhaBucha",
    "07-05": "asalhaBucha",
    "07-06": "buddhistLent",
  },
  2021: {
    "02-26": "makhaBucha",
    "05-26": "visakhaBucha",
    "07-24": "asalhaBucha",
    "07-25": "buddhistLent",
  },
  2022: {
    "02-16": "makhaBucha",
    "05-15": "visakhaBucha",
    "07-13": "asalhaBucha",
    "07-14": "buddhistLent",
  },
  2023: {
    "03-06": "makhaBucha",
    "06-03": "visakhaBucha",
    "08-01": "asalhaBucha",
    "08-02": "buddhistLent",
  },
  2024: {
    "02-24": "makhaBucha",
    "05-22": "visakhaBucha",
    "07-20": "asalhaBucha",
    "07-21": "buddhistLent",
  },
  2025: {
    "02-12": "makhaBucha",
    "05-12": "visakhaBucha",
    "07-10": "asalhaBucha",
    "07-11": "buddhistLent",
  },
  2026: {
    "03-03": "makhaBucha",
    "06-01": "visakhaBucha",
    "06-30": "asalhaBucha",
    "07-01": "buddhistLent",
  },
  2027: {
    "02-21": "makhaBucha",
    "05-20": "visakhaBucha",
    "07-18": "asalhaBucha",
    "07-19": "buddhistLent",
  },
  2028: {
    "02-10": "makhaBucha",
    "05-08": "visakhaBucha",
    "07-06": "asalhaBucha",
    "07-07": "buddhistLent",
  },
  2029: {
    "02-28": "makhaBucha",
    "05-27": "visakhaBucha",
    "07-25": "asalhaBucha",
    "07-26": "buddhistLent",
  },
  2030: {
    "02-17": "makhaBucha",
    "05-16": "visakhaBucha",
    "07-14": "asalhaBucha",
    "07-15": "buddhistLent",
  },
};

// Fixed holiday date-to-key mapping
const fixedHolidayKeys: Record<string, string> = {
  "01-01": "newYear",
  "04-06": "chakri",
  "05-01": "labourDay",
  "05-04": "coronation",
  "06-03": "queenSuthida",
  "07-28": "kingBirthday",
  "08-12": "queenMother",
  "10-13": "kingBhumibolMemorial",
  "10-23": "kingChulalongkorn",
  "12-05": "kingBhumibolBirthday",
  "12-10": "constitution",
  "12-31": "newYearEve",
};

const monthKeys = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
];

const dayKeys = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

function generateHolidayKeys(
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

export default function Home() {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const [currentDate, setCurrentDate] = useState(new Date());
  const currentYear = useMemo(() => new Date().getFullYear(), []);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const holidayKeys = useMemo(() => generateHolidayKeys(year), [year]);

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const daysInMonth = lastDayOfMonth.getDate();
  const startingDayOfWeek = firstDayOfMonth.getDay();

  const monthNames = monthKeys.map((key) => t(`months.${key}`));
  const dayNames = dayKeys.map((key) => t(`days.${key}`));

  const today = new Date();
  const isToday = (day: number) =>
    day === today.getDate() &&
    month === today.getMonth() &&
    year === today.getFullYear();

  const getHoliday = (day: number) => {
    const dateKey = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const holiday = holidayKeys[dateKey];
    if (!holiday) return null;
    const name = t(`holidays.${holiday.key}`);
    if (holiday.observed) {
      return `${name} ${t("holidays.observed")}`;
    }
    return name;
  };

  const previousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const switchLocale = (newLocale: string) => {
    router.replace(pathname, { locale: newLocale });
  };

  const calendarDays = [];
  for (let i = 0; i < startingDayOfWeek; i++) {
    calendarDays.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  return (
    <div className="min-h-screen bg-zinc-50 px-4 py-8 dark:bg-black">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={previousMonth}
              className="group flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-500 transition-all hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-700 active:scale-95 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:bg-zinc-700 dark:hover:text-zinc-300"
              aria-label={t("ui.previousMonth")}
            >
              <svg
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <div className="flex items-center gap-1">
              <select
                value={month}
                onChange={(e) =>
                  setCurrentDate(new Date(year, Number(e.target.value), 1))
                }
                className="h-9 cursor-pointer appearance-none rounded-md border border-zinc-200 bg-white px-3 py-1 pr-7 text-base font-semibold text-zinc-900 transition-all hover:border-zinc-300 hover:bg-zinc-50 focus:border-blue-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-700"
              >
                {monthNames.map((name, index) => (
                  <option key={monthKeys[index]} value={index}>
                    {name}
                  </option>
                ))}
              </select>
              <select
                value={year}
                onChange={(e) =>
                  setCurrentDate(new Date(Number(e.target.value), month, 1))
                }
                className="h-9 cursor-pointer appearance-none rounded-md border border-zinc-200 bg-white px-3 py-1 pr-7 text-base font-semibold text-zinc-900 transition-all hover:border-zinc-300 hover:bg-zinc-50 focus:border-blue-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-700"
              >
                {Array.from({ length: 31 }, (_, i) => currentYear - 15 + i).map(
                  (y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ),
                )}
              </select>
            </div>
            <button
              type="button"
              onClick={nextMonth}
              className="group flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-500 transition-all hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-700 active:scale-95 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:bg-zinc-700 dark:hover:text-zinc-300"
              aria-label={t("ui.nextMonth")}
            >
              <svg
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goToToday}
              className="rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-zinc-800 hover:shadow-md active:scale-95 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              {t("ui.today")}
            </button>
            <button
              type="button"
              onClick={() => switchLocale(locale === "en" ? "th" : "en")}
              className="rounded-full border border-zinc-200 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-700 shadow-sm transition-all hover:border-zinc-300 hover:bg-zinc-50 hover:shadow-md active:scale-95 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:bg-zinc-700"
            >
              {locale === "en" ? "TH" : "EN"}
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="grid grid-cols-7 border-b border-zinc-200 dark:border-zinc-800">
            {dayNames.map((day, index) => (
              <div
                key={dayKeys[index]}
                className="px-4 py-3 text-center text-sm font-semibold text-zinc-600 dark:text-zinc-400"
              >
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7">
            {calendarDays.map((day, index) => {
              const holiday = day ? getHoliday(day) : null;
              return (
                <div
                  // biome-ignore lint/suspicious/noArrayIndexKey: days are static within month view
                  key={index}
                  className="aspect-square border-b border-r border-zinc-100 p-2 last:border-r-0 dark:border-zinc-800 [&:nth-child(7n)]:border-r-0"
                >
                  {day && (
                    <button
                      type="button"
                      className={`flex h-full w-full flex-col items-start justify-start rounded-lg p-2 text-sm transition-colors ${
                        isToday(day)
                          ? "bg-blue-500 font-semibold text-white hover:bg-blue-600"
                          : holiday
                            ? "bg-red-50 text-red-700 hover:bg-red-100 dark:bg-red-950 dark:text-red-300 dark:hover:bg-red-900"
                            : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
                      }`}
                      title={holiday || undefined}
                    >
                      <span>{day}</span>
                      {holiday && (
                        <span className="mt-1 line-clamp-2 text-xs leading-tight">
                          {holiday}
                        </span>
                      )}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
