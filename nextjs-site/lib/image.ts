export const cdn = process.env.NEXT_PUBLIC_ASSET_PREFIX ?? "";

// Maps a JPEG source path to its optimized WebP sibling (produced by
// scripts/optimize-images.mjs). Non-JPEG paths are returned unchanged.
export function webpSrc(src: string): string {
  return src.replace(/\.jpe?g$/i, ".webp");
}

export function isJpeg(src: string): boolean {
  return /\.jpe?g$/i.test(src);
}
