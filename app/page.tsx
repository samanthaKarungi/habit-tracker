"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import type { Habit } from "@/types/habit";
import { loadHabits, saveHabits } from "@/lib/storage";
import {
  getTodayISO,
  toggleCompletion,
  calculateStreak,
  STREAK_MILESTONES,
} from "@/lib/habitUtils";
import { triggerConfetti } from "@/lib/confetti";
import { HabitForm } from "@/components/HabitForm";
import { HabitCard } from "@/components/HabitCard";
import { DailyProgressBar } from "@/components/DailyProgressBar";
import { Toast } from "@/components/Toast";
import { ThemeToggle } from "@/components/ThemeToggle";

const TOAST_DURATION = 2800;

export default function Home() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [toast, setToast] = useState({ show: false, message: "" });
  const toastTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    setHabits(loadHabits());
  }, []);

  // Persist whenever habits change
  useEffect(() => {
    saveHabits(habits);
  }, [habits]);

  const showToast = useCallback((message: string) => {
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    setToast({ show: true, message });
    toastTimeoutRef.current = setTimeout(
      () => setToast((prev) => ({ ...prev, show: false })),
      TOAST_DURATION
    );
  }, []);

  useEffect(() => () => {
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
  }, []);

  const handleAdd = useCallback((name: string, color: string) => {
    const habit: Habit = {
      id: crypto.randomUUID(),
      name,
      color,
      createdAt: new Date().toISOString(),
      completionHistory: [],
    };
    setHabits((prev) => [...prev, habit]);
  }, []);

  const handleComplete = useCallback((habitId: string) => {
    const today = getTodayISO();
    const habit = habits.find((h) => h.id === habitId);
    const newHistory = habit
      ? toggleCompletion(habit.completionHistory, today)
      : [];
    const newStreak = calculateStreak(newHistory);

    if ((STREAK_MILESTONES as readonly number[]).includes(newStreak)) {
      triggerConfetti();
      showToast(`${newStreak} day streak! 🎉`);
    } else {
      showToast("Habit completed!");
    }

    setHabits((prev) =>
      prev.map((h) =>
        h.id === habitId ? { ...h, completionHistory: newHistory } : h
      )
    );
  }, [habits, showToast]);

  const handleDelete = useCallback((habitId: string) => {
    setHabits((prev) => prev.filter((h) => h.id !== habitId));
  }, []);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
        <header className="mb-10 flex items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              Smart Habit Tracker
            </h1>
            <p className="mt-1 text-zinc-600 dark:text-zinc-400">
              Stay consistent. Build streaks.
            </p>
          </div>
          <ThemeToggle />
        </header>

        <section className="mb-8">
          <HabitForm onAdd={handleAdd} />
        </section>

        <DailyProgressBar habits={habits} />

        {habits.length === 0 ? (
          <section
            className="rounded-xl border border-dashed border-zinc-300 bg-white py-16 text-center dark:border-zinc-700 dark:bg-zinc-900"
            aria-label="Empty state"
          >
            <p className="text-lg font-medium text-zinc-700 dark:text-zinc-300">
              No habits yet.
            </p>
            <p className="mt-2 text-zinc-500 dark:text-zinc-400">
              Start building better routines today.
            </p>
            <p className="mt-6 text-sm text-zinc-500 dark:text-zinc-400">
              Add your first habit above.
            </p>
          </section>
        ) : (
          <section className="space-y-4" aria-label="Habit list">
            {habits.map((habit) => (
              <HabitCard
                key={habit.id}
                habit={habit}
                onComplete={handleComplete}
                onDelete={handleDelete}
              />
            ))}
          </section>
        )}

        <Toast message={toast.message} visible={toast.show} duration={TOAST_DURATION} />
      </div>
    </div>
  );
}
