interface CalendarDayProps {
  day: number | null;
  isToday: boolean;
  holiday: string | null;
}

export function CalendarDay({ day, isToday, holiday }: CalendarDayProps) {
  return (
    <div className="aspect-square border-b border-r border-zinc-100 p-2 last:border-r-0 dark:border-zinc-800 [&:nth-child(7n)]:border-r-0">
      {day && (
        <button
          type="button"
          className={`flex h-full w-full flex-col items-start justify-start rounded-lg p-2 text-sm transition-colors ${
            isToday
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
}
