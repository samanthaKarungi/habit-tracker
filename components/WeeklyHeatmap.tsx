"use client";

import { getLast7Days, getTodayISO } from "@/lib/habitUtils";

interface WeeklyHeatmapProps {
  completionHistory: string[];
  habitColor: string;
  todayISO?: string;
}

export function WeeklyHeatmap({
  completionHistory,
  habitColor,
  todayISO = getTodayISO(),
}: WeeklyHeatmapProps) {
  const days = getLast7Days();
  const set = new Set(completionHistory);

  return (
    <div className="flex items-center gap-1">
      {days.map(({ date, label }) => {
        const completed = set.has(date);
        const isToday = date === todayISO;
        return (
          <div
            key={date}
            className="flex flex-col items-center gap-0.5"
            title={`${label} ${date}${completed ? " – Completed" : ""}`}
          >
            <span className="text-[10px] text-zinc-500 dark:text-zinc-400">
              {label}
            </span>
            <div
              className={`h-6 w-6 rounded-md border-2 transition-all ${
                isToday
                  ? "ring-2 ring-offset-2 ring-zinc-400 dark:ring-zinc-500 dark:ring-offset-zinc-900"
                  : "border-transparent"
              } ${completed ? "" : "bg-zinc-200 dark:bg-zinc-700"}`}
              style={completed ? { backgroundColor: habitColor } : undefined}
              aria-label={completed ? `${label} completed` : `${label} not completed`}
            />
          </div>
        );
      })}
    </div>
  );
}
