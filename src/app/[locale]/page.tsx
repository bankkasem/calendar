"use client";

import { useMemo, useState } from "react";
import { CalendarGrid } from "@/components/calendar-grid";
import { CalendarHeader } from "@/components/calendar-header";
import { generateHolidayKeys } from "@/lib/holidays";

export default function Home() {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const holidayKeys = useMemo(() => generateHolidayKeys(year), [year]);

  return (
    <div className="min-h-screen bg-zinc-50 px-4 py-8 dark:bg-black">
      <div className="mx-auto max-w-4xl">
        <CalendarHeader
          year={year}
          month={month}
          onChangeDate={setCurrentDate}
        />
        <CalendarGrid year={year} month={month} holidayKeys={holidayKeys} />
      </div>
    </div>
  );
}
