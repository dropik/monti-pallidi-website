"use client";

import { useEffect } from "react";

interface SnackbarProps {
  message: string;
  visible: boolean;
  onDismiss: () => void;
  duration?: number;
}

export function Snackbar({ message, visible, onDismiss, duration = 4000 }: SnackbarProps) {
  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(onDismiss, duration);
    return () => clearTimeout(timer);
  }, [visible, onDismiss, duration]);

  return (
    <div
      className={`fixed bottom-4 left-4 right-4 z-[100000] flex justify-center pointer-events-none transition-[translate,opacity] duration-300 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      }`}
      style={{ transitionTimingFunction: "var(--ease-emphasized-decelerate)" }}
    >
      <div className="bg-inverse-surface text-inverse-on-surface rounded-[4px] px-4 py-3 text-sm tracking-[0.25px] shadow-[0px_3px_5px_-1px_rgba(0,0,0,0.2),0px_6px_10px_0px_rgba(0,0,0,0.14),0px_1px_18px_0px_rgba(0,0,0,0.12)] pointer-events-auto max-w-[600px] w-full lg:w-fit">
        {message}
      </div>
    </div>
  );
}
