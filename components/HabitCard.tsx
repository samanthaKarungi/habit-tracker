"use client";

import type { Habit } from "@/types/habit";
import {
  calculateStreak,
  isCompletedToday,
} from "@/lib/habitUtils";
import { StreakCounter } from "@/components/StreakCounter";
import { WeeklyHeatmap } from "@/components/WeeklyHeatmap";

interface HabitCardProps {
  habit: Habit;
  onComplete: (habitId: string) => void;
  onDelete: (habitId: string) => void;
}

export function HabitCard({ habit, onComplete, onDelete }: HabitCardProps) {
  const completedToday = isCompletedToday(habit.completionHistory);
  const streak = calculateStreak(habit.completionHistory);

  return (
    <article
      className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-700 dark:bg-zinc-900"
      aria-label={`Habit: ${habit.name}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className="h-3 w-3 shrink-0 rounded-full"
            style={{ backgroundColor: habit.color }}
            aria-hidden
          />
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            {habit.name}
          </h2>
        </div>
      </div>

      <div className="mt-3">
        <StreakCounter streak={streak} />
      </div>

      <div className="mt-4">
        <WeeklyHeatmap
          completionHistory={habit.completionHistory}
          habitColor={habit.color}
        />
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => onComplete(habit.id)}
          disabled={completedToday}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
            completedToday
              ? "cursor-default bg-zinc-200 text-zinc-500 dark:bg-zinc-700 dark:text-zinc-400"
              : "bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          }`}
        >
          {completedToday ? "Done for today" : "Complete Today"}
        </button>
        <button
          type="button"
          onClick={() => onDelete(habit.id)}
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          Delete
        </button>
      </div>
    </article>
  );
}
