import { useTranslations } from "next-intl";
import { CalendarDay } from "@/components/calendar-day";
import { dayKeys } from "@/data/holidays";

interface CalendarGridProps {
  year: number;
  month: number;
  holidayKeys: Record<string, { key: string; observed?: boolean }>;
}

export function CalendarGrid({ year, month, holidayKeys }: CalendarGridProps) {
  const t = useTranslations();

  const dayNames = dayKeys.map((key) => t(`days.${key}`));

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const daysInMonth = lastDayOfMonth.getDate();
  const startingDayOfWeek = firstDayOfMonth.getDay();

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

  const calendarDays: (number | null)[] = [];
  for (let i = 0; i < startingDayOfWeek; i++) {
    calendarDays.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  return (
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
        {calendarDays.map((day, index) => (
          <CalendarDay
            // biome-ignore lint/suspicious/noArrayIndexKey: days are static within month view
            key={index}
            day={day}
            isToday={day !== null && isToday(day)}
            holiday={day !== null ? getHoliday(day) : null}
          />
        ))}
      </div>
    </div>
  );
}
