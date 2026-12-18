// gen-prompts — generate a drop-in LLM prompt per component from its authored
// spec. For each src/components/<Name>/<Name>.md, emit <Name>.prompt.md: a
// tight, imperative "use this component" directive projected from the spec
// (import + lead + example + gotchas + the universal theming rule).
//
// Generated output, never hand-edited — the spec is the single source. Run via
// `pnpm build:prompts` (part of `pnpm build`).

import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const componentsDir = join(root, "src", "components");

const UNIVERSAL_RULE =
  "Token-driven — theme via tokens; never override `.mui-*` classes.";

function parseFrontmatter(md) {
  const m = md.match(/^---\n([\s\S]*?)\n---\n/);
  const fm = {};
  if (m) {
    for (const line of m[1].split("\n")) {
      const i = line.indexOf(":");
      if (i === -1) continue;
      const key = line.slice(0, i).trim();
      let val = line.slice(i + 1).trim();
      val = val.replace(/^'(.*)'$/, "$1").replace(/^"(.*)"$/, "$1");
      fm[key] = val;
    }
  }
  return { fm, body: m ? md.slice(m[0].length) : md };
}

// The blockquote immediately after the `# <Name>` heading, de-quoted + joined.
function extractLead(body) {
  const out = [];
  let started = false;
  for (const line of body.split("\n")) {
    if (line.startsWith("# ")) {
      started = true;
      continue;
    }
    if (!started) continue;
    if (line.startsWith(">")) out.push(line.replace(/^>\s?/, ""));
    else if (out.length) break;
    else if (line.trim() === "") continue;
    else break;
  }
  return out.join(" ").replace(/\s+/g, " ").trim();
}

// Content under `## <heading>` up to the next `## ` (or EOF).
function extractSection(body, heading) {
  const m = body.match(new RegExp(`^##\\s+${heading}.*$`, "m"));
  if (!m) return "";
  const rest = body.slice(m.index + m[0].length);
  const next = rest.search(/^##\s/m);
  return (next === -1 ? rest : rest.slice(0, next)).trim();
}

function firstCodeFence(section) {
  const m = section.match(/```(?:tsx?|jsx?)?\n([\s\S]*?)```/);
  return m ? m[1].trim() : "";
}

// Bullets, joining wrapped continuation lines into one entry each.
function bullets(section) {
  const out = [];
  let cur = null;
  for (const line of section.split("\n")) {
    if (/^-\s/.test(line)) {
      if (cur) out.push(cur);
      cur = line.replace(/^-\s/, "").trim();
    } else if (cur && line.trim()) {
      cur += " " + line.trim();
    } else if (cur) {
      out.push(cur);
      cur = null;
    }
  }
  if (cur) out.push(cur);
  return out;
}

function buildPrompt(name, { fm, body }) {
  const lead = extractLead(body);
  // The full props tables (incl. sub-type tables like DataTableColumn), so an
  // LLM never has to guess a prop name — the blind tests showed it otherwise
  // probes the compiler for "Did you mean".
  const props = extractSection(body, "Props");
  const example = firstCodeFence(extractSection(body, "Example"));
  const rules = [UNIVERSAL_RULE, ...bullets(extractSection(body, "Gotchas"))];

  const lines = [
    `<!-- GENERATED from ${name}.md — do not edit. Run \`pnpm build:prompts\`. -->`,
    "",
    `Use the \`${name}\` component from manhart-ui (already installed in this project).`,
  ];
  if (lead) lines.push("", lead);
  lines.push(
    "",
    "Import:",
    "```tsx",
    fm.import || `import { ${name} } from "manhart-ui";`,
    "```",
  );
  if (props) lines.push("", "Props:", "", props);
  if (example) lines.push("", "Example:", "```tsx", example, "```");
  if (rules.length) {
    lines.push("", "Rules:");
    for (const r of rules) lines.push(`- ${r}`);
  }
  lines.push("");
  return lines.join("\n");
}

let count = 0;
for (const dir of readdirSync(componentsDir, { withFileTypes: true })) {
  if (!dir.isDirectory()) continue;
  const specPath = join(componentsDir, dir.name, `${dir.name}.md`);
  if (!existsSync(specPath)) continue;
  const parsed = parseFrontmatter(readFileSync(specPath, "utf8"));
  const name = parsed.fm.name || dir.name;
  writeFileSync(
    join(componentsDir, dir.name, `${dir.name}.prompt.md`),
    buildPrompt(name, parsed),
  );
  count++;
  console.log(`  ${dir.name}.prompt.md`);
}
console.log(`Generated ${count} prompt file(s).`);
