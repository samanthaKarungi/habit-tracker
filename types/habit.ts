/**
 * Core habit type for the Smart Habit Tracker.
 * completionHistory stores ISO date strings (YYYY-MM-DD).
 */
export type Habit = {
  id: string;
  name: string;
  color: string;
  createdAt: string;
  completionHistory: string[];
};

/** Payload for creating a new habit (name + color only; id and dates from app). */
export type HabitFormPayload = {
  name: string;
  color: string;
};
