#!/usr/bin/env node
/**
 * Token replacement for Next.js static export.
 *
 * Next.js splits RSC flight data across multiple inline <script> tags
 * (`self.__next_f.push([1,"…"])`). A sed-based replacement will miss tokens
 * that straddle the boundary between two adjacent push calls.
 *
 * This script handles it by:
 *  1. Joining all `push([1,"…"])` strings in each HTML file.
 *  2. Replacing tokens in the joined string.
 *  3. Writing the result back as a single push call.
 *  4. Replacing tokens normally in all other files (.js, .txt).
 */
import { readFileSync, writeFileSync, readdirSync, statSync } from "fs";
import { join, extname } from "path";

const [outDir, ...rawPairs] = process.argv.slice(2);
if (!outDir || rawPairs.length === 0) {
  console.error("Usage: replace-tokens.mjs <dir> TOKEN=VALUE ...");
  process.exit(1);
}

const replacements = rawPairs.map((pair) => {
  const eq = pair.indexOf("=");
  return [pair.slice(0, eq), pair.slice(eq + 1)];
});

function applyReplacements(content) {
  for (const [token, value] of replacements) {
    content = content.replaceAll(token, value);
  }
  return content;
}

const PUSH_RE = /self\.__next_f\.push\(\[1,"((?:[^"\\]|\\.)*)"\]\)/g;

function replaceInHtml(content) {
  content = applyReplacements(content);

  const parts = [];
  let match;
  PUSH_RE.lastIndex = 0;
  while ((match = PUSH_RE.exec(content)) !== null) {
    parts.push({ full: match[0], data: match[1], index: match.index });
  }

  if (parts.length < 2) return content;

  const joined = parts.map((p) => p.data).join("");
  const replaced = applyReplacements(joined);

  if (replaced === joined) return content;

  const newPush = `self.__next_f.push([1,"${replaced}"])`;

  let result = content.slice(0, parts[0].index);
  result += newPush;

  let prevEnd = parts[0].index + parts[0].full.length;
  for (let i = 1; i < parts.length; i++) {
    const between = content.slice(prevEnd, parts[i].index);
    const stripped = between.replace(/<\/script>\s*<script>/i, "");
    result += stripped;
    prevEnd = parts[i].index + parts[i].full.length;
  }
  result += content.slice(prevEnd);

  return result;
}

const handlers = {
  ".html": replaceInHtml,
  ".js": applyReplacements,
  ".txt": applyReplacements,
};

let filesChanged = 0;

function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
      continue;
    }
    const ext = extname(entry.name);
    const handler = handlers[ext];
    if (!handler) continue;

    const original = readFileSync(full, "utf8");
    const result = handler(original);
    if (result !== original) {
      writeFileSync(full, result);
      filesChanged++;
    }
  }
}

walk(outDir);
console.log(`Replaced tokens in ${filesChanged} files.`);
