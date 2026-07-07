import { isJpeg, webpSrc } from "@/lib/image";

interface PictureProps {
  src: string;
  alt: string;
  /** Background mode: fills the nearest positioned ancestor with object-cover. */
  fill?: boolean;
  /** In `fill` mode applied to the positioned <picture> (e.g. z-index); otherwise to the <img>. */
  className?: string;
  width?: number;
  height?: number;
  /** Defaults to eager for `fill` backgrounds (matches CSS background behaviour), lazy otherwise. */
  loading?: "lazy" | "eager";
}

/**
 * Static-export-friendly image: serves an optimized WebP via <source> with the
 * recompressed JPEG as a universal fallback. For non-JPEG (PNG/SVG) it renders a
 * plain <img> (no WebP variant exists). Use `fill` to replace a CSS background.
 */
export function Picture({
  src,
  alt,
  fill = false,
  className,
  width,
  height,
  loading,
}: PictureProps) {
  // CSS backgrounds load eagerly; match that for fill mode so it isn't a gray flash
  // on scroll (and so visual tests are deterministic). Content images stay lazy.
  const resolvedLoading = loading ?? (fill ? "eager" : "lazy");
  // In fill mode the <picture> is the positioned layer (so a z-index on it works),
  // and the <img> is the object-cover fill. Otherwise styling goes on the <img>.
  const pictureClassName = fill ? `absolute inset-0 ${className ?? ""}`.trim() : undefined;
  const imgClassName = fill ? "h-full w-full object-cover" : className;

  const img = (
    <img
      src={src}
      alt={alt}
      className={imgClassName}
      width={width}
      height={height}
      loading={resolvedLoading}
    />
  );

  if (!isJpeg(src)) {
    return fill ? <picture className={pictureClassName}>{img}</picture> : img;
  }

  return (
    <picture className={pictureClassName}>
      <source srcSet={webpSrc(src)} type="image/webp" />
      {img}
    </picture>
  );
}
