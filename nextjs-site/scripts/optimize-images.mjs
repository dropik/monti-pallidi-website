// Build-time image optimization for the static export.
// For every JPEG in public/images: recompress the original in place (capped
// dimensions) and emit a sibling .webp. PNG and SVG are left untouched
// (transparency / vector). The social OG image stays an untouched JPEG.
//
// Run with: npm run optimize-images

import { readFile, writeFile, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const IMAGES_DIR = path.join(process.cwd(), "public", "images");
const SKIP = new Set(["monti-pallidi-og-image.jpg"]);
const MAX_EDGE = 2048;
const JPEG_QUALITY = 80;
const WEBP_QUALITY = 78;

function kb(bytes) {
  return `${Math.round(bytes / 1024)} KB`;
}

const entries = await readdir(IMAGES_DIR);
const jpegs = entries
  .filter((f) => /\.jpe?g$/i.test(f) && !SKIP.has(f))
  .sort();

let originalBefore = 0;
let originalAfter = 0;
let webpTotal = 0;

for (const file of jpegs) {
  const jpegPath = path.join(IMAGES_DIR, file);
  const webpPath = jpegPath.replace(/\.jpe?g$/i, ".webp");

  const input = await readFile(jpegPath);
  const meta = await sharp(input).metadata();
  const needsResize = Math.max(meta.width ?? 0, meta.height ?? 0) > MAX_EDGE;

  // Single pipeline (EXIF auto-orient + optional downscale), cloned for both outputs.
  const pipeline = sharp(input).rotate();
  if (needsResize) {
    pipeline.resize({ width: MAX_EDGE, height: MAX_EDGE, fit: "inside", withoutEnlargement: true });
  }

  const recompressed = await pipeline.clone().jpeg({ quality: JPEG_QUALITY, mozjpeg: true }).toBuffer();
  const webpBuf = await pipeline.clone().webp({ quality: WEBP_QUALITY, effort: 6 }).toBuffer();

  // For small images that weren't resized, re-encoding can grow the file; keep
  // whichever JPEG is smaller so the fallback never regresses.
  const jpegBuf = !needsResize && recompressed.length >= input.length ? input : recompressed;

  await writeFile(jpegPath, jpegBuf);
  await writeFile(webpPath, webpBuf);

  originalBefore += input.length;
  originalAfter += jpegBuf.length;
  webpTotal += webpBuf.length;

  console.log(
    `${file.padEnd(34)} ${kb(input.length).padStart(8)} -> jpg ${kb(jpegBuf.length).padStart(8)} | webp ${kb(webpBuf.length).padStart(8)}`
  );
}

console.log("\n----------------------------------------------------------------");
console.log(`Processed ${jpegs.length} JPEG(s)`);
console.log(`Originals : ${kb(originalBefore)} -> ${kb(originalAfter)} (recompressed)`);
console.log(`WebP      : ${kb(webpTotal)} (served to modern browsers)`);
console.log(`Skipped (untouched): ${[...SKIP].join(", ")}, plus all PNG/SVG`);
