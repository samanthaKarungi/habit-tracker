"use client";

import type { Habit } from "@/types/habit";
import { isCompletedToday } from "@/lib/habitUtils";

interface DailyProgressBarProps {
  habits: Habit[];
}

export function DailyProgressBar({ habits }: DailyProgressBarProps) {
  const total = habits.length;
  const completedToday = habits.filter((h) =>
    isCompletedToday(h.completionHistory)
  ).length;
  const percent = total > 0 ? Math.round((completedToday / total) * 100) : 0;

  if (total === 0) return null;

  return (
    <section
      className="mb-6 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-900"
      aria-label="Daily progress"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Today&apos;s progress
        </span>
        <span className="text-sm text-zinc-500 dark:text-zinc-400">
          {completedToday} of {total} habits
        </span>
      </div>
      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-700">
        <div
          className="h-full rounded-full bg-zinc-900 transition-all duration-500 ease-out dark:bg-zinc-100"
          style={{ width: `${percent}%` }}
          role="progressbar"
          aria-valuenow={completedToday}
          aria-valuemin={0}
          aria-valuemax={total}
          aria-label={`${completedToday} of ${total} habits completed today`}
        />
      </div>
    </section>
  );
}
