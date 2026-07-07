"use client";

import { useState, useCallback, useEffect, useRef, type CSSProperties, type RefObject, type TransitionEvent } from "react";
import { isLocked, setActiveCardId } from "./activeCardLock";

export type CardPhase = "idle" | "expanding" | "expanded" | "shrinking";

interface UseCardExpansionConfig {
  cardRef: RefObject<HTMLDivElement | null>;
  moreContainerRef: RefObject<HTMLDivElement | null>;
  bookTextRef: RefObject<HTMLSpanElement | null>;
  cardId: string;
}

const MOBILE_BREAKPOINT = 1100;
const LAPTOP_BREAKPOINT = 1550;

function remToPx(rem: number): number {
  return rem * parseFloat(getComputedStyle(document.documentElement).fontSize);
}

function getTextWidth(text: string, font: string): number {
  const canvas = (getTextWidth as unknown as { canvas?: HTMLCanvasElement }).canvas
    || ((getTextWidth as unknown as { canvas?: HTMLCanvasElement }).canvas = document.createElement("canvas"));
  const context = canvas.getContext("2d")!;
  context.font = font;
  return context.measureText(text).width;
}

function getCanvasFont(el: HTMLElement): string {
  const style = window.getComputedStyle(el);
  const fontWeight = style.getPropertyValue("font-weight") || "normal";
  const fontSize = style.getPropertyValue("font-size") || "16px";
  const fontFamily = style.getPropertyValue("font-family") || "sans-serif";
  return `${fontWeight} ${fontSize} ${fontFamily}`;
}

export function useCardExpansion({ cardRef, moreContainerRef, bookTextRef, cardId }: UseCardExpansionConfig) {
  const [phase, setPhase] = useState<CardPhase>("idle");
  const [placeholderStyle, setPlaceholderStyle] = useState<CSSProperties | null>(null);
  const [cardStyle, setCardStyle] = useState<CSSProperties | undefined>(undefined);
  const [imageStyle, setImageStyle] = useState<CSSProperties | undefined>(undefined);
  const [moreHeight, setMoreHeight] = useState(0);
  const [bookTextWidth, setBookTextWidth] = useState<string | undefined>(undefined);

  const isMobileRef = useRef(false);
  const savedRectRef = useRef<DOMRect | null>(null);
  const scrollbarWidthRef = useRef(0);

  const cardClasses = (() => {
    if (phase === "idle") return "";
    const classes = ["card-expanding"];
    if (phase === "expanded" || phase === "shrinking") classes.push("card-expanded");
    if (phase === "shrinking") classes.push("card-shrinking");
    return classes.join(" ");
  })();

  const expand = useCallback(() => {
    if (isLocked()) return;
    const card = cardRef.current;
    if (!card) return;

    setActiveCardId(cardId);
    const isMobile = window.innerWidth <= MOBILE_BREAKPOINT;
    isMobileRef.current = isMobile;

    // Measure scrollbar BEFORE hiding overflow
    scrollbarWidthRef.current = window.innerWidth - document.documentElement.clientWidth;

    const scaleFactor = isMobile ? 1 : 1.01;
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

    setPhase("expanding");
  }, [cardRef, cardId]);

  useEffect(() => {
    if (phase !== "expanding") return;

    const card = cardRef.current;
    if (!card) return;
    const saved = savedRectRef.current;
    if (!saved) return;

    const isMobile = isMobileRef.current;
    const scaleFactor = isMobile ? 1 : 1.01;
    const originalWidth = saved.width / scaleFactor;
    const originalHeight = saved.height / scaleFactor;

    // Lock scroll + compensate scrollbar before calculating positions
    document.body.style.overflow = "hidden";
    if (scrollbarWidthRef.current > 0) {
      document.body.style.marginRight = `${scrollbarWidthRef.current}px`;
      const header = document.querySelector("header");
      if (header instanceof HTMLElement) {
        header.style.paddingRight = `calc(2rem + ${scrollbarWidthRef.current}px)`;
      }
    }

    const image = card.querySelector(".card-image");
    const imageRect = image?.getBoundingClientRect();

    let newWidth = Math.min(MOBILE_BREAKPOINT, window.innerWidth - remToPx(8));
    let newHeight = originalHeight;

    let newImageHeight: number | undefined;
    if (imageRect && !isMobile) {
      const originalImageHeight = imageRect.height;
      newImageHeight = Math.min(
        window.innerWidth <= LAPTOP_BREAKPOINT ? 375 : 550,
        (window.innerWidth - remToPx(8)) / 2
      );
      newHeight += newImageHeight - originalImageHeight;
    }

    let measuredMoreHeight = 0;
    const moreEl = moreContainerRef.current;
    if (moreEl?.firstElementChild) {
      measuredMoreHeight = moreEl.firstElementChild.getBoundingClientRect().height;
      newHeight += measuredMoreHeight;
    }

    let measuredBookWidth: string | undefined;
    const bookEl = bookTextRef.current;
    if (bookEl) {
      const text = bookEl.textContent || "";
      const font = getCanvasFont(bookEl);
      measuredBookWidth = `calc(${getTextWidth(text, font)}px + 1.5rem)`;
    }

    if (isMobile) {
      newWidth = window.innerWidth;
      newHeight = window.innerHeight;
    }

    const x = (window.innerWidth - newWidth) / 2;
    const y = isMobile ? 0 : (window.innerHeight - newHeight) / 2;

    setCardStyle({
      width: newWidth,
      height: newHeight,
      transform: `translate(${x}px, ${y}px)`,
      zIndex: 999999,
    });

    if (newImageHeight !== undefined) {
      setImageStyle({ height: newImageHeight, maxHeight: newImageHeight });
    }

    setMoreHeight(measuredMoreHeight);
    setBookTextWidth(measuredBookWidth);
    setPhase("expanded");
  }, [phase, cardRef, moreContainerRef, bookTextRef]);

  const collapse = useCallback(() => {
    if (phase !== "expanded") return;

    const card = cardRef.current;
    const placeholder = card?.previousElementSibling as HTMLElement | null;
    if (!card || !placeholder) return;

    const isMobile = isMobileRef.current;
    const scaleFactor = isMobile ? 1 : 1.01;

    // Restore scroll before measuring placeholder position
    document.body.style.overflow = "";
    document.body.style.marginRight = "";
    const header = document.querySelector("header");
    if (header instanceof HTMLElement) {
      header.style.paddingRight = "";
    }

    const originalRect = placeholder.getBoundingClientRect();

    setCardStyle({
      width: originalRect.width * scaleFactor,
      height: originalRect.height,
      transform: `translate(${originalRect.x}px, ${originalRect.y}px)`,
      zIndex: 999999,
    });
    setImageStyle(undefined);
    setMoreHeight(0);
    setBookTextWidth(undefined);
    setPhase("shrinking");
  }, [phase, cardRef]);

  const onTransitionEnd = useCallback((e: TransitionEvent) => {
    if (phase !== "shrinking") return;
    if (e.target !== cardRef.current) return;
    if (e.propertyName !== "width") return;
    if (e.elapsedTime < 0.1) return;

    // Batch all cleanup into a single React render — card goes from
    // fixed-at-original-position to in-flow-at-same-position in one paint
    setCardStyle(undefined);
    setPlaceholderStyle(null);
    setPhase("idle");
    setActiveCardId(null);
  }, [phase, cardRef]);

  // Mobile resize handler
  useEffect(() => {
    if (phase !== "expanded" || !isMobileRef.current) return;

    const onResize = () => {
      if (window.innerWidth > MOBILE_BREAKPOINT) return;
      setCardStyle({
        width: window.innerWidth,
        height: window.innerHeight,
        transform: "translate(0px, 0px)",
        zIndex: 999999,
      });
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [phase]);

  return {
    phase,
    cardClasses,
    placeholderStyle,
    cardStyle,
    imageStyle,
    moreHeight,
    bookTextWidth,
    expand,
    collapse,
    onTransitionEnd,
  };
}
