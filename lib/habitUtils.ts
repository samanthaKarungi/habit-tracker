/**
 * Today's date as ISO date string (YYYY-MM-DD) for consistent comparisons.
 */
export function getTodayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Whether the habit was completed today.
 */
export function isCompletedToday(completionHistory: string[]): boolean {
  return completionHistory.includes(getTodayISO());
}

/** One day in ms for date arithmetic. */
const ONE_DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Last 7 days with ISO date and short label (Mon–Sun), ordered Mon first.
 */
export function getLast7Days(): { date: string; label: string }[] {
  const days: { date: string; label: string }[] = [];
  const labels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const now = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now.getTime() - i * ONE_DAY_MS);
    const date = d.toISOString().slice(0, 10);
    const label = labels[d.getDay()];
    days.push({ date, label });
  }
  return days;
}

/**
 * Current streak: consecutive days including today.
 * If today is not completed, streak is 0.
 * Counts backwards from today.
 */
export function calculateStreak(completionHistory: string[]): number {
  const set = new Set(completionHistory);
  const today = getTodayISO();
  if (!set.has(today)) return 0;

  let streak = 0;
  let current = today;
  while (set.has(current)) {
    streak++;
    const d = new Date(current + "T12:00:00Z");
    d.setUTCDate(d.getUTCDate() - 1);
    current = d.toISOString().slice(0, 10);
  }
  return streak;
}

/** Streak counts that trigger a celebration (e.g. confetti). */
export const STREAK_MILESTONES = [3, 5, 7, 10, 14, 21, 30] as const;

/**
 * Toggle completion for a given date: add if missing, remove if present.
 * Returns a new sorted array.
 */
export function toggleCompletion(
  completionHistory: string[],
  date: string
): string[] {
  const has = completionHistory.includes(date);
  if (has) return completionHistory.filter((d) => d !== date).sort();
  return [...completionHistory, date].sort();
}
