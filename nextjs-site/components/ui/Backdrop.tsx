"use client";

interface BackdropProps {
  visible: boolean;
  onClick: () => void;
  light?: boolean;
}

export function Backdrop({ visible, onClick, light }: BackdropProps) {
  const bgClass = light
    ? "bg-surface lg:bg-[rgba(0,0,0,0.15)]"
    : "bg-surface lg:bg-[rgba(0,0,0,0.4)]";

  return (
    <div
      className={`fixed inset-0 z-[99999] cursor-pointer transition-opacity duration-[0.4s] ${bgClass} ${
        visible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      style={{ transitionTimingFunction: "var(--ease-emphasized)" }}
      onClick={onClick}
    />
  );
}
