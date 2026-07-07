"use client";

import { useState, useRef, useEffect } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface SlideshowProps {
  slides: React.ReactNode[];
  autoPlay?: boolean;
  interval?: number;
  className?: string;
  overlay?: React.ReactNode;
}

export function Slideshow({ slides, autoPlay, interval = 5000, className, overlay }: SlideshowProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!autoPlay || !isVisible || reducedMotion) return;
    const id = setInterval(() => {
      setActiveIndex((i) => (i + 1) % slides.length);
    }, interval);
    return () => clearInterval(id);
  }, [autoPlay, isVisible, reducedMotion, activeIndex, slides.length, interval]);

  return (
    <div ref={containerRef} className={`pointer-events-none ${className || ""}`}>
      <div className="absolute inset-0 overflow-hidden -z-1">
        {slides.map((slide, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-300 ${
              i === activeIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            {slide}
          </div>
        ))}
        {overlay}
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex gap-2 pointer-events-auto">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setActiveIndex(i)}
            className={`group relative h-3 border border-primary-container rounded-lg box-border cursor-pointer transition-[background-color,width] duration-[0.2s,0.3s] ${
              i === activeIndex
                ? "w-12 bg-primary-container"
                : "w-4 bg-transparent"
            }`}
          >
            <div className="absolute inset-0 rounded-lg transition-colors duration-200 group-hover:bg-[rgba(255,218,218,0.08)] group-active:bg-[rgba(255,218,218,0.12)]" />
          </button>
        ))}
      </div>
    </div>
  );
}
