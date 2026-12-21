// Styling workarounds: `.mui-*` selectors, hard-coded colours, raw px font sizes,
// var(--x) names that are neither in TOKENS.md nor declared by the app itself
// (its own `--x:` custom properties, next/font `variable: "--x"`), and !important.
import { STYLE_EXT, matchHits, readSources, tokenNames } from "../lib.mjs";

const HEX = /(?<![\w&#/-])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![\w-])/g;
const FUNC_COLOR = /\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\(\s*(?!var\()/g;
const CSS_PX_FONT = /\bfont-size\s*:\s*[\d.]+px|\bfont\s*:[^;{}]*?\b[\d.]+px/g;
const JS_PX_FONT = /\bfontSize\s*:\s*(?:[\d.]+(?![\w%.])|["'`][\d.]+px["'`])|\bfont\s*:\s*["'`][^"'`]*?\b[\d.]+px/g;
const VAR = /\bvar\(\s*(--[\w-]+)/g;
const DECLARED = /(?<![\w-])(--[a-zA-Z][\w-]*)["'`]?\s*:|\bvariable\s*:\s*["'`](--[\w-]+)["'`]/g;
// In code, a hex is a colour only in a colour context on the same line
// (`color: "#f00"`, `fill="#fff"`, `brandColor = "#…"`), not `number: "#1048"`.
const COLOUR_CONTEXT = /(?:colou?r|background|\bbg|border|fill|stroke|shadow|outline|accent|tint|palette|swatch)[^\n]*$/i;

/** Skip hex that is a CSS id selector (#add { … }), or in code, not in a colour context. */
function realColour(m, src) {
  if (STYLE_EXT.has(src.ext)) {
    const rest = src.text.slice(m.index, src.text.indexOf("\n", m.index) >>> 0);
    return !/^[^;:]*\{/.test(rest);
  }
  const lineStart = src.text.lastIndexOf("\n", m.index) + 1;
  return COLOUR_CONTEXT.test(src.text.slice(lineStart, m.index));
}

export default function violations(dir) {
  const tokens = tokenNames();
  const sources = readSources(dir);
  const declared = new Set(sources.flatMap((s) => [...s.text.matchAll(DECLARED)].map((m) => m[1] ?? m[2])));
  const hits = [];
  for (const src of sources) {
    const style = STYLE_EXT.has(src.ext);
    hits.push(
      ...matchHits(src, /\.mui-[\w-]+/g, "muiSelector"),
      ...matchHits(src, HEX, "hardcodedColor", realColour),
      ...matchHits(src, FUNC_COLOR, "hardcodedColor"),
      ...matchHits(src, style ? CSS_PX_FONT : JS_PX_FONT, "pxFontSize"),
      ...matchHits(src, VAR, "unknownToken", (m) => !tokens.has(m[1]) && !declared.has(m[1])),
      ...matchHits(src, /!\s*important\b/g, "important"),
    );
  }
  const kinds = ["muiSelector", "hardcodedColor", "pxFontSize", "unknownToken", "important"];
  const counts = Object.fromEntries(kinds.map((k) => [k, hits.filter((h) => h.kind === k).length]));
  return { score: hits.length, total: hits.length, ...counts, hits };
}
