// gen-llms — emit llms.txt: ONE drop-in prompt for building with the whole kit.
// README's setup + rules, the component index, then every component's
// generated prompt (<Name>.prompt.md). Run after build:prompts (part of
// `pnpm build`). Generated, never hand-edited.

import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const readme = readFileSync(join(root, "README.md"), "utf8");
const { version } = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));

// README section body by its `## ` heading text (up to the next `## `).
function section(heading) {
  const m = readme.match(new RegExp(`^## ${heading}[^\\n]*\\n`, "m"));
  if (!m) throw new Error(`README is missing "## ${heading}"`);
  const rest = readme.slice(m.index + m[0].length);
  const next = rest.search(/^## /m);
  return (next === -1 ? rest : rest.slice(0, next)).trim();
}

// Token cheat sheet: every token name with its base (light) value, grouped —
// so the prompt is self-contained and an LLM never guesses a name. Read from
// the generated TOKENS.md (first value column = base).
const tokenRef = readFileSync(join(root, "TOKENS.md"), "utf8");
const cheatSheet = [];
for (const block of tokenRef.split(/^## /m).slice(1)) {
  const [title, ...rows] = block.split("\n");
  const pairs = rows
    .map((r) => r.match(/^\| `(--[\w-]+)` \| `?([^|`]*)`? \|/))
    .filter(Boolean)
    .map(([, name, value]) => `- \`${name}\`: ${value.trim() || "(theme-only; no light value)"}`);
  if (pairs.length) cheatSheet.push(`### ${title.trim()}\n\n${pairs.join("\n")}`);
}

const componentsDir = join(root, "src", "components");
const prompts = readdirSync(componentsDir, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => join(componentsDir, d.name, `${d.name}.prompt.md`))
  .filter(existsSync)
  .map((p) =>
    readFileSync(p, "utf8")
      .replace(/^<!--[\s\S]*?-->\s*/, "")
      // Each prompt opens with "Use the `X` component from manhart-ui (already
      // installed in this project)." — keep it, it names the section.
      .trim(),
  );

const out = [
  `# manhart-ui ${version} — build with this kit`,
  "",
  "You are building UI with manhart-ui, a token-driven React design system. Use its components and tokens instead of writing your own buttons, fields, menus, cards or colours.",
  "",
  "## Setup",
  "",
  section("Quick start \\(React\\)"),
  "",
  "## Rules",
  "",
  // In the single-file prompt, "its spec" is its section below.
  section("Building with the kit").replace(
    "read its `<Name>.md` spec (props, behavior, gotchas)",
    "read its section below (props, behavior, rules)",
  ),
  "",
  "## Components",
  "",
  section("Components").replace(/\n*Live docs[^\n]*$/, ""),
  "",
  "## Token cheat sheet",
  "",
  "Every token that exists (base = light value; themes override colours). Use only these names.",
  "",
  ...cheatSheet.flatMap((line) => [line, ""]),
  "Optional, if you can read files: per-theme values in `node_modules/manhart-ui/TOKENS.md`; full per-component specs in `node_modules/manhart-ui/src/components/<Name>/<Name>.md`. Everything needed to build is in this file.",
  "",
  ...prompts.flatMap((p) => ["---", "", p, ""]),
];

writeFileSync(join(root, "llms.txt"), out.join("\n"));
console.log(`llms.txt: ${prompts.length} components`);
