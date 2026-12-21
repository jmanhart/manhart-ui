// Native controls and custom dialogs/menus the app wrote itself instead of using the kit.
// A role on a kit component (`<Modal role="alertdialog">`) isn't hand-rolled.
import { CODE_EXT, kitImports, matchHits, readSources } from "../lib.mjs";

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

/** Name of the JSX element whose attributes contain `index` (nearest `<Name` before it). */
function enclosingTag(text, index) {
  const before = text.slice(Math.max(0, index - 2000), index);
  const tags = [...before.matchAll(/<([A-Za-z][\w.]*)/g)];
  return tags.length ? tags[tags.length - 1][1] : null;
}

export default function handrolled(dir) {
  const sources = readSources(dir);
  const kit = new Set(kitImports(sources));
  const onKit = (m, src) => !m[0].startsWith("role") || !kit.has(enclosingTag(src.text, m.index));
  const hits = [];
  for (const src of sources) {
    if (!CODE_EXT.has(src.ext)) continue;
    for (const [kind, re] of Object.entries(PATTERNS)) hits.push(...matchHits(src, re, kind, onKit));
  }
  const counts = Object.fromEntries(Object.keys(PATTERNS).map((k) => [k, hits.filter((h) => h.kind === k).length]));
  return { score: hits.length, total: hits.length, ...counts, hits };
}
