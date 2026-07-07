"use client";

import React from "react";

type ButtonVariant = "filled" | "text" | "icon" | "outlined" | "tonal" | "nav";
type ButtonColorScheme = "primary" | "on-primary" | "dark-primary" | "on-surface-variant" | "on-secondary-container" | "inverse-primary";

interface ButtonProps {
  variant: ButtonVariant;
  colorScheme?: ButtonColorScheme;
  icon?: React.ReactNode;
  children?: React.ReactNode;
  href?: string;
  target?: string;
  rel?: string;
  disabled?: boolean;
  onClick?: (e: React.MouseEvent) => void;
  className?: string;
  title?: string;
  ref?: React.Ref<HTMLElement>;
}

const hoverMap: Record<ButtonColorScheme, string> = {
  primary: "hover:bg-[var(--primary-hover)] active:bg-[var(--primary-focus)]",
  "on-primary":
    "hover:bg-[var(--on-primary-hover)] active:bg-[var(--on-primary-focus)]",
  "dark-primary":
    "hover:bg-[var(--dark-primary-hover)] active:bg-[var(--dark-primary-focus)]",
  "on-surface-variant":
    "hover:bg-[var(--on-surface-variant-hover)] active:bg-[var(--on-surface-variant-focus)]",
  "on-secondary-container":
    "hover:bg-[var(--on-secondary-container-hover)] active:bg-[var(--on-secondary-container-focus)]",
  "inverse-primary":
    "hover:bg-[var(--inverse-primary-hover)] active:bg-[var(--inverse-primary-focus)]",
};

const elevatedShadow =
  "hover:shadow-[0px_1px_3px_1px_rgba(0,0,0,0.15),0px_1px_2px_rgba(0,0,0,0.3)] active:shadow-none";

export function Button({
  variant,
  colorScheme,
  icon,
  children,
  href,
  target,
  rel,
  disabled,
  onClick,
  className,
  title,
  ref,
}: ButtonProps) {
  const isIconOnly = !children;
  const Tag = href && !disabled ? "a" : "button";

  const linkProps =
    href && !disabled
      ? { href, target, rel: rel || (target === "_blank" ? "noopener noreferrer" : undefined) }
      : {};

  const buttonProps = Tag === "button" ? { type: "button" as const, disabled } : {};

  let outerClasses: string;
  let innerClasses: string;

  switch (variant) {
    case "filled": {
      const padding = isIconOnly ? "" : icon ? "pl-4 pr-6" : "px-6";
      if (disabled) {
        outerClasses = `block ${isIconOnly ? "w-10 h-10" : "h-10 w-fit"} rounded-full bg-[var(--on-surface-focus)] text-[var(--on-surface-disabled)] font-medium text-sm tracking-[0.1px] overflow-hidden cursor-default select-none border-none shadow-none`;
        innerClasses = `h-full flex items-center justify-center ${padding}`;
      } else {
        const isInverse = colorScheme === "inverse-primary";
        const bg = isInverse ? "bg-inverse-primary text-inverse-on-primary" : "bg-primary text-on-primary";
        const hover = isInverse ? hoverMap["inverse-primary"] : hoverMap["on-primary"];
        outerClasses = `block ${isIconOnly ? "w-10 h-10" : "h-10 w-fit"} rounded-full ${bg} font-medium text-sm tracking-[0.1px] no-underline overflow-hidden cursor-pointer select-none transition-[box-shadow,background-color,color] duration-200 ${elevatedShadow}`;
        innerClasses = `h-full flex items-center justify-center ${padding} ${hover}`;
      }
      break;
    }
    case "text": {
      outerClasses =
        "flex h-10 w-fit items-center rounded-full text-primary font-medium text-sm tracking-[0.1px] no-underline overflow-hidden cursor-pointer";
      innerClasses = `h-full flex items-center px-4 ${hoverMap[colorScheme || "primary"]}`;
      break;
    }
    case "icon": {
      const scheme = colorScheme || "primary";
      outerClasses =
        "w-10 h-10 rounded-full flex items-center justify-center cursor-pointer border-none bg-transparent shrink-0 transition-colors duration-200";
      if (scheme === "primary") {
        outerClasses += " text-primary";
      } else if (scheme === "dark-primary") {
        outerClasses += " text-on-primary";
      }
      innerClasses = `w-full h-full flex items-center justify-center rounded-full ${hoverMap[scheme]}`;
      break;
    }
    case "outlined": {
      const isInverse = colorScheme === "inverse-primary";
      const borderColor = isInverse ? "border-inverse-on-surface" : "border-outline";
      const textColor = isInverse ? "text-inverse-on-surface" : "text-primary";
      outerClasses = `${isIconOnly ? "w-10 h-10" : "h-10 w-fit"} rounded-full border ${borderColor} flex items-center justify-center cursor-pointer bg-transparent ${textColor} ${isIconOnly ? "shrink-0" : "font-medium text-sm tracking-[0.1px] overflow-hidden select-none"} transition-colors duration-200`;
      innerClasses = `${isIconOnly ? "w-full h-full" : "h-full px-6"} flex items-center justify-center rounded-full ${hoverMap[colorScheme || "primary"]}`;
      break;
    }
    case "tonal": {
      const tonalBg = colorScheme === "on-secondary-container" ? "bg-secondary-container text-on-secondary-container" : "bg-surface-dim text-on-surface-variant";
      outerClasses = `h-10 w-fit rounded-full ${tonalBg} font-medium text-sm tracking-[0.5px] cursor-pointer select-none transition-[box-shadow,background-color,color] duration-200 overflow-hidden ${elevatedShadow}`;
      innerClasses = `h-full flex items-center justify-center px-4 gap-2 ${hoverMap[colorScheme || "on-surface-variant"]}`;
      break;
    }
    case "nav": {
      const textColor = colorScheme === "primary" ? "text-primary" : "text-on-primary";
      outerClasses = `block h-10 w-fit rounded-full ${textColor} font-medium text-sm tracking-[0.5px] no-underline overflow-hidden cursor-pointer select-none transition-colors duration-200`;
      innerClasses = `h-full flex items-center justify-center px-6 ${hoverMap[colorScheme || "dark-primary"]}`;
      break;
    }
  }

  if (className) {
    outerClasses += ` ${className}`;
  }

  const renderContent = () => {
    if (variant === "tonal") {
      return children;
    }
    return (
      <>
        {icon && <span className={children ? "mr-3 text-sm flex items-center" : "text-sm flex items-center"}>{icon}</span>}
        {children && <span>{children}</span>}
      </>
    );
  };

  return (
    <Tag ref={ref as React.Ref<never>} {...linkProps} {...buttonProps} className={outerClasses} onClick={onClick} title={title}>
      <div className={innerClasses}>
        {renderContent()}
      </div>
    </Tag>
  );
}
