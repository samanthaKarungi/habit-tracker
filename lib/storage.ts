import type { Habit } from "@/types/habit";

const STORAGE_KEY = "smart-habit-tracker-habits";

/**
 * Load habits from localStorage. Returns empty array if missing or invalid.
 */
export function loadHabits(): Habit[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY) ?? "[]";
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as Habit[]) : [];
  } catch {
    return [];
  }
}

/**
 * Persist habits to localStorage.
 */
export function saveHabits(habits: Habit[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
}

export { STORAGE_KEY };
