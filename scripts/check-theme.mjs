// Theme guard: run with `npm run check:theme`.
// Fails on raw hex in components, sub-floor type sizes, leaked "Google Sheets"
// copy, and token contrast pairs below WCAG AA.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const root = process.cwd();
const appDir = join(root, "app");
const EXCLUDED = new Set([
  join("app", "stone-landing.tsx"),
  join("app", "_components", "landing", "StorySection.tsx"),
  join("app", "globals.css"),
]);

const CONTRAST_PAIRS = [
  ["ink", "canvas", 4.5],
  ["ink-soft", "canvas", 4.5],
  ["ink-muted", "canvas", 4.5],
  ["ink-muted", "section", 4.5],
  ["ink-muted", "surface", 4.5],
  ["accent-text", "canvas", 4.5],
  ["accent-text", "section", 4.5],
  ["accent-strong", "canvas", 4.5],
  ["accent", "canvas", 3],
  ["accent-light", "ink", 4.5],
  ["hero-accent", "ink-deep", 4.5],
  ["ink", "champagne", 4.5],
  ["ink-soft", "champagne", 4.5],
  ["bronze", "champagne", 4.5],
];

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

function luminance(hex) {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const problems = [];

// (a) tokens
const css = readFileSync(join(appDir, "globals.css"), "utf8");
const tokens = {};
for (const [, name, hex] of css.matchAll(/--color-([a-z-]+):\s*(#[0-9a-fA-F]{6})\s*;/g)) {
  tokens[name] = hex;
}

// (b)(c)(d) source scan
const files = walk(appDir).filter((f) => /\.(ts|tsx)$/.test(f));
for (const file of files) {
  const rel = relative(root, file);
  if (EXCLUDED.has(rel.split(sep).join(sep))) continue;
  readFileSync(file, "utf8")
    .split("\n")
    .forEach((line, i) => {
      const where = `${rel}:${i + 1}`;
      if (/#[0-9a-fA-F]{6}\b/.test(line)) problems.push(`raw hex      ${where}`);
      if (/text-\[(9|10)px\]|text-\[0\.\d+rem\]/.test(line)) problems.push(`small type   ${where}`);
      if (rel.includes("_components") && line.includes("Google Sheets")) {
        problems.push(`leaked copy  ${where}`);
      }
    });
}

// (e) contrast
for (const [fg, bg, min] of CONTRAST_PAIRS) {
  if (!tokens[fg] || !tokens[bg]) {
    problems.push(`token missing ${!tokens[fg] ? fg : bg} (pair ${fg}/${bg})`);
    continue;
  }
  const ratio = contrast(tokens[fg], tokens[bg]);
  if (ratio < min) {
    problems.push(`contrast      ${fg}/${bg} = ${ratio.toFixed(2)} < ${min}`);
  }
}

if (problems.length > 0) {
  console.error(problems.join("\n"));
  console.error(`\ncheck:theme FAILED (${problems.length} problem${problems.length === 1 ? "" : "s"})`);
  process.exit(1);
}
console.log(`check:theme OK (${Object.keys(tokens).length} tokens, ${files.length} files scanned)`);
