// Native controls and custom dialogs/menus the app wrote itself instead of using the kit.
import { CODE_EXT, matchHits, readSources } from "../lib.mjs";

const role = (r) => new RegExp(`\\brole\\s*=\\s*\\{?\\s*["'\`]${r}["'\`]`, "g");
const PATTERNS = {
  button: /<button\b/g,
  select: /<select\b/g,
  table: /<table\b/g,
  input: /<input\b/g,
  dialog: new RegExp(`<dialog\\b|${role("(?:alert)?dialog").source}`, "g"),
  menu: role("menu"),
  listbox: role("listbox"),
};

export default function handrolled(dir) {
  const hits = [];
  for (const src of readSources(dir)) {
    if (!CODE_EXT.has(src.ext)) continue;
    for (const [kind, re] of Object.entries(PATTERNS)) hits.push(...matchHits(src, re, kind));
  }
  const counts = Object.fromEntries(Object.keys(PATTERNS).map((k) => [k, hits.filter((h) => h.kind === k).length]));
  return { score: hits.length, total: hits.length, ...counts, hits };
}
