import type { CSSProperties, ReactNode, Ref } from "react";
import { Picture } from "@/components/ui/Picture";

interface ImageContainerProps {
  src: string;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  ref?: Ref<HTMLDivElement>;
}

export function ImageContainer({ src, children, className, style, ref }: ImageContainerProps) {
  return (
    <div
      ref={ref}
      className={`relative isolate overflow-hidden rounded-xl h-[calc(100vw/4*3)] max-h-[375px] shrink-0 lg:h-[calc(100vw/4)] ${className || ""}`}
      style={style}
    >
      <Picture src={src} alt="" fill className="-z-10" />
      {children}
    </div>
  );
}
