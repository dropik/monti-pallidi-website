"use client";

import { useState, useCallback, useEffect, useRef, type CSSProperties, type RefObject, type TransitionEvent } from "react";
import { isLocked, setActiveCardId } from "./activeCardLock";

export type DishPhase = "idle" | "expanding" | "expanded" | "shrinking";

interface UseDishExpansionConfig {
  cardRef: RefObject<HTMLDivElement | null>;
  moreContainerRef: RefObject<HTMLDivElement | null>;
  cardId: string;
  expanded: boolean;
}

const MOBILE_BREAKPOINT = 1100;

function remToPx(rem: number): number {
  return rem * parseFloat(getComputedStyle(document.documentElement).fontSize);
}

export function useDishExpansion({ cardRef, moreContainerRef, cardId, expanded }: UseDishExpansionConfig) {
  const [phase, setPhase] = useState<DishPhase>("idle");
  const [placeholderStyle, setPlaceholderStyle] = useState<CSSProperties | null>(null);
  const [cardStyle, setCardStyle] = useState<CSSProperties | undefined>(undefined);
  const [moreHeight, setMoreHeight] = useState(0);

  const isMobileRef = useRef(false);
  const savedRectRef = useRef<DOMRect | null>(null);
  const scrollbarWidthRef = useRef(0);
  const wasExpandedRef = useRef(false);

  const cardClasses = (() => {
    const isMobile = isMobileRef.current;
    if (isMobile) {
      if (phase === "expanded") return "dish-expanded";
      if (phase === "shrinking") return "dish-expanded dish-shrinking";
      return "";
    }
    if (phase === "idle") return "";
    const classes = ["card-expanding"];
    if (phase === "expanded" || phase === "shrinking") classes.push("card-expanded");
    if (phase === "shrinking") classes.push("card-shrinking");
    return classes.join(" ");
  })();

  const chevronFlipped = phase === "expanding" || phase === "expanded";

  // React to expanded prop changes
  useEffect(() => {
    const justExpanded = expanded && !wasExpandedRef.current;
    const justCollapsed = !expanded && wasExpandedRef.current;
    wasExpandedRef.current = expanded;

    if (justExpanded) {
      const isMobile = window.innerWidth <= MOBILE_BREAKPOINT;
      isMobileRef.current = isMobile;

      // Measure more-container height
      let measuredHeight = 0;
      const moreEl = moreContainerRef.current;
      if (moreEl?.firstElementChild) {
        measuredHeight = moreEl.firstElementChild.getBoundingClientRect().height;
      }

      if (isMobile) {
        setMoreHeight(measuredHeight);
        setPhase("expanded");
      } else {
        if (isLocked()) return;
        setActiveCardId(cardId);

        scrollbarWidthRef.current = window.innerWidth - document.documentElement.clientWidth;

        const card = cardRef.current;
        if (!card) return;

        const scaleFactor = 1.01;
        const rect = card.getBoundingClientRect();
        savedRectRef.current = rect;
        const originalWidth = rect.width / scaleFactor;
        const originalHeight = rect.height / scaleFactor;

        setPlaceholderStyle({
          width: originalWidth,
          height: originalHeight,
          flexShrink: 0,
        });

        setCardStyle({
          width: rect.width,
          height: rect.height,
          transform: `translate(${rect.x}px, ${rect.y}px)`,
          zIndex: 999999,
        });

        setMoreHeight(measuredHeight);
        setPhase("expanding");
      }
    } else if (justCollapsed) {
      const isMobile = isMobileRef.current;

      if (isMobile) {
        setMoreHeight(0);
        setPhase("shrinking");
      } else if (phase === "expanded") {
        // Restore scroll
        document.body.style.overflow = "";
        document.body.style.marginRight = "";
        const header = document.querySelector("header");
        if (header instanceof HTMLElement) {
          header.style.paddingRight = "";
        }

        const card = cardRef.current;
        const placeholder = card?.previousElementSibling as HTMLElement | null;
        if (!card || !placeholder) return;

        const originalRect = placeholder.getBoundingClientRect();

        setCardStyle({
          width: originalRect.width * 1.01,
          height: originalRect.height,
          transform: `translate(${originalRect.x}px, ${originalRect.y}px)`,
          zIndex: 999999,
        });
        setMoreHeight(0);
        setPhase("shrinking");
      }
    }
  }, [expanded, cardRef, moreContainerRef, cardId, phase]);

  // Desktop: after "expanding" paints, calculate target position
  useEffect(() => {
    if (phase !== "expanding") return;

    const saved = savedRectRef.current;
    if (!saved) return;

    // Lock scroll + compensate scrollbar
    document.body.style.overflow = "hidden";
    if (scrollbarWidthRef.current > 0) {
      document.body.style.marginRight = `${scrollbarWidthRef.current}px`;
      const header = document.querySelector("header");
      if (header instanceof HTMLElement) {
        header.style.paddingRight = `calc(2rem + ${scrollbarWidthRef.current}px)`;
      }
    }

    const scaleFactor = 1.01;
    const originalWidth = saved.width / scaleFactor;
    const originalHeight = saved.height / scaleFactor;

    const newWidth = 550;
    const newHeight = originalHeight + moreHeight;

    // Center horizontally from card center, clamp to viewport edges
    const centerX = saved.x + saved.width / 2;
    let x = Math.max(remToPx(2), centerX - newWidth / 2);
    if (x + newWidth > window.innerWidth - remToPx(2)) {
      x = window.innerWidth - remToPx(2) - newWidth;
    }

    let y = Math.max(remToPx(2), saved.y);
    if (y + newHeight > window.innerHeight - remToPx(2)) {
      y = window.innerHeight - remToPx(2) - newHeight;
    }

    setCardStyle({
      width: newWidth,
      height: newHeight,
      transform: `translate(${x}px, ${y}px)`,
      zIndex: 999999,
    });

    setPhase("expanded");
  }, [phase, moreHeight]);

  const onTransitionEnd = useCallback((e: TransitionEvent) => {
    if (phase !== "shrinking") return;
    if (e.elapsedTime < 0.1) return;

    const isMobile = isMobileRef.current;

    if (isMobile) {
      if (e.target !== moreContainerRef.current) return;
      if (e.propertyName !== "height") return;
      setPhase("idle");
    } else {
      if (e.target !== cardRef.current) return;
      if (e.propertyName !== "width") return;
      setCardStyle(undefined);
      setPlaceholderStyle(null);
      setPhase("idle");
      setActiveCardId(null);
    }
  }, [phase, cardRef, moreContainerRef]);

  return {
    phase,
    isDesktop: !isMobileRef.current,
    cardClasses,
    placeholderStyle,
    cardStyle,
    moreHeight,
    chevronFlipped,
    onTransitionEnd,
  };
}
