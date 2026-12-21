// Styling workarounds: `.mui-*` selectors, hard-coded colours, raw px font sizes,
// var(--x) names that aren't in TOKENS.md, and !important.
import { STYLE_EXT, matchHits, readSources, tokenNames } from "../lib.mjs";

const HEX = /(?<![\w&#/-])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![\w-])/g;
const FUNC_COLOR = /\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\(\s*(?!var\()/g;
const CSS_PX_FONT = /\bfont-size\s*:\s*[\d.]+px|\bfont\s*:[^;{}]*?\b[\d.]+px/g;
const JS_PX_FONT = /\bfontSize\s*:\s*(?:[\d.]+(?![\w%.])|["'`][\d.]+px["'`])|\bfont\s*:\s*["'`][^"'`]*?\b[\d.]+px/g;
const VAR = /\bvar\(\s*(--[\w-]+)/g;

/** Skip hex that is a link fragment (href="#top") or a CSS id selector (#add { … }). */
function realColour(m, src) {
  const before = src.text.slice(Math.max(0, m.index - 24), m.index);
  if (/\b(?:href|to|id)\s*=\s*\{?\s*["'`]$/.test(before)) return false;
  if (STYLE_EXT.has(src.ext)) {
    const rest = src.text.slice(m.index, src.text.indexOf("\n", m.index) >>> 0);
    if (/^[^;:]*\{/.test(rest)) return false;
  }
  return true;
}

export default function violations(dir) {
  const tokens = tokenNames();
  const hits = [];
  for (const src of readSources(dir)) {
    const style = STYLE_EXT.has(src.ext);
    hits.push(
      ...matchHits(src, /\.mui-[\w-]+/g, "muiSelector"),
      ...matchHits(src, HEX, "hardcodedColor", realColour),
      ...matchHits(src, FUNC_COLOR, "hardcodedColor"),
      ...matchHits(src, style ? CSS_PX_FONT : JS_PX_FONT, "pxFontSize"),
      ...matchHits(src, VAR, "unknownToken", (m) => !tokens.has(m[1])),
      ...matchHits(src, /!\s*important\b/g, "important"),
    );
  }
  const kinds = ["muiSelector", "hardcodedColor", "pxFontSize", "unknownToken", "important"];
  const counts = Object.fromEntries(kinds.map((k) => [k, hits.filter((h) => h.kind === k).length]));
  return { score: hits.length, total: hits.length, ...counts, hits };
}
