// gen-token-reference — emit TOKENS.md: every CSS custom property in
// dist/tokens.css with its base (:root / light) value and each theme's
// override. Generated, never hand-edited; run via `pnpm build:token-ref`
// (part of `pnpm build`, after build:tokens).

import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
// Drop comments and @media blocks (e.g. the reduced-motion overrides) so only
// base and per-theme values are listed.
const css = readFileSync(join(root, "dist", "tokens.css"), "utf8")
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/@media[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, "");
const { themes } = JSON.parse(readFileSync(join(root, "themes.json"), "utf8"));
const themeNames = themes.map((t) => t.name).filter((n) => n !== "light");

// scope -> Map(token -> value). Base = any rule with `:root` among its
// comma-separated selectors (the light block is `:root, [data-theme=light]`);
// theme = a block whose selector mentions [data-theme=<name>].
const base = new Map();
const perTheme = Object.fromEntries(themeNames.map((n) => [n, new Map()]));

for (const [, rawSelector, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
  // Drop any at-rule before the selector (e.g. `@charset "UTF-8";`).
  const selector = rawSelector.split(";").pop();
  const decls = [...body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)];
  if (!decls.length) continue;
  const theme = themeNames.find((n) => new RegExp(`data-theme="?${n}"?\\]`).test(selector));
  const isBase = selector.split(",").some((part) => part.trim() === ":root");
  const target = theme ? perTheme[theme] : isBase ? base : null;
  if (!target) continue;
  for (const [, name, value] of decls) target.set(name, value.trim());
}

const GROUPS = [
  ["Surfaces & text", /^--(surface|text|divider|link|inverse|card|media|knob)/],
  ["Code", /^--(astro-)?code-/],
  ["Accent & status", /^--(accent|success|warning|red\d)/],
  ["Utility palette (theme-agnostic)", /^--(orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate|gray|zinc|neutral|stone|brown)\d/],
  ["Typography", /^--(font|h\d|p-|label|body|list)/],
  ["Spacing", /^--space-/],
  ["Radius, borders, shadows", /^--(radius|border|shadow|focus)/],
  ["Sizing", /^--(icon|control|container|drawer)/],
  ["Elevation (z-index)", /^--z-/],
  ["State", /^--opacity-/],
  ["Motion (durations drop to 0ms under prefers-reduced-motion)", /^--(duration|ease)-/],
  ["Glitch", /^--glitch-/],
  ["Scrollbar", /^--sb-/],
];

const all = new Set([...base.keys(), ...themeNames.flatMap((n) => [...perTheme[n].keys()])]);
const grouped = new Map(GROUPS.map(([title]) => [title, []]));
grouped.set("Other", []);
for (const token of all) {
  const group = GROUPS.find(([, re]) => re.test(token));
  grouped.get(group ? group[0] : "Other").push(token);
}

const cell = (v) => (v === undefined ? "" : `\`${v.replace(/\|/g, "\\|")}\``);
const lines = [
  "<!-- GENERATED from dist/tokens.css — do not edit. Run `pnpm build`. -->",
  "",
  "# Token reference",
  "",
  "Every design token, its base value (`:root`, which is the **light** theme)",
  `and each theme's override (blank = inherits the base). Themes: \`data-theme\` on \`<html>\`.`,
  "Use them as `var(--token)`; never hard-code a colour, size or font the kit has a token for.",
  "",
];
for (const [title, tokens] of grouped) {
  if (!tokens.length) continue;
  lines.push(`## ${title}`, "", `| Token | light (base) | ${themeNames.join(" | ")} |`, `|---|---|${themeNames.map(() => "---|").join("")}`);
  for (const t of tokens) {
    lines.push(`| \`${t}\` | ${cell(base.get(t))} | ${themeNames.map((n) => cell(perTheme[n].get(t))).join(" | ")} |`);
  }
  lines.push("");
}

writeFileSync(join(root, "TOKENS.md"), lines.join("\n"));

// The same data for code (docs theme pages, tooling): base values, each theme's
// overrides and the groups, in TOKENS.md order.
const json = {
  themes: themes.map(({ name, label }) => ({ name, label })),
  groups: [...grouped].filter(([, tokens]) => tokens.length).map(([title, tokens]) => ({ title, tokens })),
  base: Object.fromEntries(base),
  overrides: Object.fromEntries(themeNames.map((n) => [n, Object.fromEntries(perTheme[n])])),
};
writeFileSync(join(root, "dist", "tokens.json"), JSON.stringify(json, null, 2) + "\n");
console.log(`TOKENS.md: ${all.size} tokens`);
