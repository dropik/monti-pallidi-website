"use client";

import { useEffect, useRef, type RefObject } from "react";

interface UseSwipeConfig {
  elementRef: RefObject<HTMLElement | null>;
  enabled: boolean;
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
  threshold?: number;
}

export function useSwipe({ elementRef, enabled, onSwipeLeft, onSwipeRight, threshold = 50 }: UseSwipeConfig) {
  const callbacksRef = useRef({ onSwipeLeft, onSwipeRight });
  callbacksRef.current = { onSwipeLeft, onSwipeRight };

  useEffect(() => {
    const el = elementRef.current;
    if (!el || !enabled) return;

    let touchStarted = false;
    let prevX = 0;
    let currentDrag = 0;
    let imageChanged = false;

    const onTouchStart = (e: TouchEvent) => {
      if (touchStarted) return;
      prevX = e.touches[0].screenX;
      touchStarted = true;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!touchStarted || imageChanged) return;
      const diff = e.touches[0].screenX - prevX;
      currentDrag += diff;
      prevX = e.touches[0].screenX;

      if (Math.abs(currentDrag) >= threshold) {
        if (currentDrag < 0) {
          callbacksRef.current.onSwipeLeft();
        } else {
          callbacksRef.current.onSwipeRight();
        }
        imageChanged = true;
      }
    };

    const reset = (e: TouchEvent) => {
      if (e.touches.length === 0) {
        touchStarted = false;
        prevX = 0;
        currentDrag = 0;
        imageChanged = false;
      }
    };

    el.addEventListener("touchstart", onTouchStart);
    el.addEventListener("touchmove", onTouchMove);
    el.addEventListener("touchend", reset);
    el.addEventListener("touchcancel", reset);
    return () => {
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", reset);
      el.removeEventListener("touchcancel", reset);
    };
  }, [elementRef, enabled, threshold]);
}
