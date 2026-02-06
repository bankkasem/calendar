import { useLocale, useTranslations } from "next-intl";
import { monthKeys } from "@/data/holidays";
import { usePathname, useRouter } from "@/i18n/navigation";

interface CalendarHeaderProps {
  year: number;
  month: number;
  onChangeDate: (date: Date) => void;
}

export function CalendarHeader({
  year,
  month,
  onChangeDate,
}: CalendarHeaderProps) {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const currentYear = new Date().getFullYear();
  const monthNames = monthKeys.map((key) => t(`months.${key}`));

  const previousMonth = () => onChangeDate(new Date(year, month - 1, 1));
  const nextMonth = () => onChangeDate(new Date(year, month + 1, 1));
  const goToToday = () => onChangeDate(new Date());
  const switchLocale = (newLocale: string) =>
    router.replace(pathname, { locale: newLocale });

  return (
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
              onChangeDate(new Date(year, Number(e.target.value), 1))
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
              onChangeDate(new Date(Number(e.target.value), month, 1))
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
  );
}
