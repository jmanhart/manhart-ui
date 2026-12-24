// gen-llms — emit the agent docs from README + generated sources:
//   llms.txt       small core: setup, rules, framework notes, recipes, the
//                  component index and the token cheat sheet. An agent reads
//                  it once, then only the <Name>.prompt.md files it needs.
//   llms-full.txt  the same, plus every component prompt under `## <Name>`,
//                  for tools that can't read files.
// The component index is generated from src/index.ts (and also written into
// README between the components markers). Run after build:prompts (part of
// `pnpm build`). Generated, never hand-edited.

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { root, componentExports, promptPath } from "./component-index.mjs";

const readmePath = join(root, "README.md");
const readme = readFileSync(readmePath, "utf8");
const { version } = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));

// README section body by its `## ` heading text (up to the next `## `).
function section(heading) {
  const m = readme.match(new RegExp(`^## ${heading}[^\\n]*\\n`, "m"));
  if (!m) throw new Error(`README is missing "## ${heading}"`);
  const rest = readme.slice(m.index + m[0].length);
  const next = rest.search(/^## /m);
  return (next === -1 ? rest : rest.slice(0, next)).trim();
}

// `## <title>` + body, or nothing when README doesn't have that section yet
// (check-docs requires the ones the core must carry).
const optional = (heading, title = heading) =>
  readme.match(new RegExp(`^## ${heading}\\b`, "m")) ? [`## ${title}`, "", section(heading), ""] : [];

// ---------------------------------------------------------------------------
// Component index, from src/index.ts.

// Area per component folder. A folder missing here still gets a row, under
// "Other" — the index never drops an export.
const AREAS = {
  Forms: ["FormGroup", "Label", "Input", "Textarea", "Select", "Combobox", "DatePicker", "Calendar", "MonthPicker", "TimePicker", "Checkbox", "Radio", "Switch", "Slider", "SegmentedControl", "SearchBar"],
  Actions: ["Button", "Dropdown", "CopyField", "TextLink"],
  Navigation: ["AppBar", "Sidebar", "Tabs", "Breadcrumbs", "Pagination", "TableOfContents"],
  Layout: ["Section", "Container", "Split", "Grid", "ContentLayout", "Card", "Background", "List"],
  Data: ["Table", "Timeline"],
  Overlays: ["Modal", "Drawer", "Popover", "Tooltip"],
  Feedback: ["Alert", "Toast", "Pill", "Progress", "Skeleton"],
  Typography: ["Prose", "Typewriter", "CodeBlock"],
  Media: ["Media", "Lightbox", "Figure", "MaskedIcon", "Avatar", "icons"],
  Theme: ["ThemeToggle"],
};

const promptBody = (folder) => readFileSync(promptPath(folder), "utf8").replace(/^<!--[\s\S]*?-->\s*/, "").trim();

// First sentence of the prompt's description paragraph (the one after the
// "Use the `X` component…" line).
function purpose(folder) {
  const paragraphs = promptBody(folder).split(/\n\s*\n/);
  const lead = (paragraphs[1] ?? "").replace(/\s+/g, " ").trim();
  const end = lead.search(/[.!?]["”']?(?=\s+[A-Z"“`<(])/);
  return (end === -1 ? lead : lead.slice(0, end + 1)).replace(/\|/g, "\\|");
}

function indexAreas() {
  const exportsByFolder = componentExports();
  const areaOf = (folder) => Object.keys(AREAS).find((a) => AREAS[a].includes(folder)) ?? "Other";
  const areas = new Map([...Object.keys(AREAS), "Other"].map((a) => [a, []]));
  for (const [folder, names] of exportsByFolder) areas.get(areaOf(folder)).push({ folder, names });
  return areas;
}

// One table; each area opens with a bold divider row (cheaper than a
// heading + table per area).
function indexMarkdown() {
  const out = ["| Folder | Exports | Use it for | Prompt |", "|---|---|---|---|"];
  for (const [area, rows] of indexAreas()) {
    if (!rows.length) continue;
    out.push(`| **${area}** | | | |`);
    for (const { folder, names } of rows) {
      const prompt = existsSync(promptPath(folder)) ? `src/components/${folder}/${folder}.prompt.md` : "—";
      out.push(`| ${folder} | ${names.join(", ")} | ${purpose(folder)} | ${prompt} |`);
    }
  }
  return out.join("\n");
}

// ---------------------------------------------------------------------------
// Token cheat sheet, from the generated TOKENS.md (first value column = base).
// One line per token family (`--surface000…500`, `--space-*`, …) to keep the
// core short.

// check-docs fails the build on this placeholder (it means a token lost its
// base value, as when the light block's selector changed shape).
const THEME_ONLY = "(theme-only; no base value)";

function cheatSheet() {
  const tokenRef = readFileSync(join(root, "TOKENS.md"), "utf8");
  const out = [];
  for (const block of tokenRef.split(/^## /m).slice(1)) {
    const [title, ...rows] = block.split("\n");
    const families = new Map();
    for (const r of rows) {
      const m = r.match(/^\| `(--[\w-]+)` \| `?([^|`]*)`? \|/);
      if (!m) continue;
      const [, name, value] = m;
      const family = name.slice(2).split("-")[0].replace(/\d+$/, "");
      if (!families.has(family)) families.set(family, []);
      families.get(family).push(`\`${name}\` ${value.trim() || THEME_ONLY}`);
    }
    if (!families.size) continue;
    const lines = [...families.values()].map((f) => `- ${f.join(" · ")}`);
    if (title.startsWith("Motion"))
      lines.push(
        "- Entrances (classes, CSS only): `mui-enter` fade · `mui-enter mui-enter--pop` spring scale-up · `mui-enter mui-enter--rise` fade up 16px; `--mui-enter-index` staggers a group, `--mui-enter-delay` waits. `--mui-enter-distance` / `--mui-enter-scale` tune rise / pop. Runs once on render; re-mount to replay. `data-enter=\"view\"` waits until scrolled into view: call `revealOnScroll()` (\"manhart-ui/reveal\", no React) or `useRevealOnScroll()` (\"manhart-ui\"); plays once.",
      );
    if (title.startsWith("Sizing"))
      lines.push(
        "- Breakpoints (not tokens: CSS variables don't work inside `@media`): `40rem` (640px) · `48rem` (768px) · `64rem` (1024px), as `max-width` queries.",
      );
    out.push(`### ${title.trim()}`, "", ...lines, "");
  }
  return out.join("\n").trim();
}

// ---------------------------------------------------------------------------

const indexTable = indexMarkdown();

// Keep README's human index in sync with the generated one.
const START = "<!-- components:start (generated from src/index.ts — run `pnpm build:llms`) -->";
const END = "<!-- components:end -->";
const markers = new RegExp(`${START.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}[\\s\\S]*?${END}`);
if (!markers.test(readme)) throw new Error("README is missing the components:start / components:end markers");
writeFileSync(readmePath, readme.replace(markers, () => `${START}\n\n${indexTable}\n\n${END}`));

const READ_PROMPTS =
  "Read this file, then `node_modules/manhart-ui/src/components/<Name>/<Name>.prompt.md` for each component you use. Don't read the <Name>.md specs or llms-full.txt.";

const head = (note) => [
  note,
  "",
  `# manhart-ui ${version} — build with this kit`,
  "",
  "You are building UI with manhart-ui, a token-driven React design system. Use its components and tokens instead of writing your own buttons, fields, menus, cards or colours.",
  "",
  "## Setup",
  "",
  section("Quick start \\(React\\)"),
  "",
];

const rules = section("Building with the kit");
const shared = (rulesText) => [
  "## Rules",
  "",
  rulesText,
  "",
  ...optional("Framework notes"),
  ...optional("Recipes"),
  "## Components",
  "",
  "One row per folder; every export is listed so a search for `Toaster` or `DataTable` lands on the right prompt. Prompt paths are relative to `node_modules/manhart-ui/`.",
  "",
  indexTable,
  "",
  "## Token cheat sheet",
  "",
  "Every token that exists, with its base (light) value; themes override colours. Use only these names. Per-theme values: `node_modules/manhart-ui/TOKENS.md`.",
  "",
  cheatSheet(),
  "",
];

const core = [...head(READ_PROMPTS), ...shared(rules)];
writeFileSync(join(root, "llms.txt"), core.join("\n"));

const folders = [...componentExports().keys()].filter((f) => existsSync(promptPath(f)));
const full = [
  ...head("Everything in one file, for tools that can't read files. If you can, read `llms.txt` and the per-component prompts instead — it's a fraction of the size."),
  ...shared(rules.replace(/read its `<Name>\.prompt\.md`[^.;\n]*/, "read its `## <Name>` section below")),
  "# Component prompts",
  "",
  ...folders.flatMap((folder) => {
    const body = promptBody(folder);
    const name = body.match(/^Use the `([^`]+)`/)?.[1] ?? folder;
    return [`## ${name}`, "", body, ""];
  }),
];
writeFileSync(join(root, "llms-full.txt"), full.join("\n"));

console.log(`llms.txt: ${core.join("\n").split("\n").length} lines; llms-full.txt: ${folders.length} components`);
