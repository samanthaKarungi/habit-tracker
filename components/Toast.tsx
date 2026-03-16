"use client";

interface ToastProps {
  message: string;
  visible: boolean;
  duration?: number;
}

export function Toast({
  message,
  visible,
  duration = 3000,
}: ToastProps) {
  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-lg bg-zinc-900 px-4 py-3 text-sm font-medium text-white shadow-lg dark:bg-zinc-100 dark:text-zinc-900"
      style={{ animation: "toast-in 0.3s ease-out" }}
    >
      {message}
    </div>
  );
}
