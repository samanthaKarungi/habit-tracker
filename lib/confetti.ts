/**
 * Trigger confetti animation (client-only). Safe to call from SSR; no-op if window undefined.
 */
export function triggerConfetti(): void {
  if (typeof window === "undefined") return;
  import("canvas-confetti").then((mod) => {
    const confetti = mod.default;
    const count = 120;
    const defaults = { origin: { y: 0.7 }, zIndex: 9999 };

    confetti({ ...defaults, particleCount: count * 0.25, spread: 26, startVelocity: 55 });
    confetti({ ...defaults, particleCount: count * 0.2, spread: 60 });
    confetti({ ...defaults, particleCount: count * 0.35, spread: 100, scalar: 0.8 });
    confetti({ ...defaults, particleCount: count * 0.1, spread: 120, scalar: 1.2 });
    confetti({ ...defaults, particleCount: count * 0.1, spread: 120, scalar: 0.9 });
  });
}
