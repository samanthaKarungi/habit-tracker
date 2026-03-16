export function StreakCounter({ streak }: { streak: number }) {
  const label = streak === 1 ? "day streak" : "days streak";
  return (
    <p className="text-sm text-zinc-600 dark:text-zinc-400">
      <span aria-hidden>🔥</span> {streak} {label}
    </p>
  );
}
