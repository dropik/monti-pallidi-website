"use client";

import { useRef, useEffect, useState, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface AppearableProps {
  children: ReactNode;
  className?: string;
  fast?: boolean;
}

const TRANSITION = "opacity 0.5s var(--ease-emphasized), translate 0.6s var(--ease-emphasized-decelerate)";
const TRANSITION_FAST = "opacity 0.3s var(--ease-emphasized), translate 0.35s var(--ease-emphasized-decelerate)";

export function Appearable({ children, className, fast }: AppearableProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reducedMotion) return; // rendered visible immediately; no scroll-reveal
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        } else if (entry.boundingClientRect.top > 0) {
          setVisible(false);
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const shown = visible || reducedMotion;

  return (
    <div
      ref={ref}
      className={`${shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[100px]"} ${className || ""}`}
      style={{ transition: reducedMotion ? "none" : fast ? TRANSITION_FAST : TRANSITION }}
    >
      {children}
    </div>
  );
}
