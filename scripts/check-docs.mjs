// check-docs — fail the build when the agent docs drift from the code.
// Runs after build:llms (part of `pnpm build`). Checks:
//   1. every component folder exported from src/index.ts has <Name>.prompt.md
//   2. every value export from those folders appears in llms.txt's index
//   3. every token in the core cheat sheet has a base value
//   4. the core llms.txt stays short (≤ MAX_LINES) and has its sections
// Exports are read with the TypeScript parser, independently of the regex
// gen-llms uses, so a syntax the generator misses still fails here.

import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript";
import { root, componentsDir, promptPath } from "./component-index.mjs";

const MAX_LINES = 400;
const REQUIRED_SECTIONS = ["Setup", "Rules", "Framework notes", "Recipes", "Components", "Token cheat sheet"];

const errors = [];

// Map(folder -> value export names) for `./components/<Folder>…` re-exports.
function exportsFromSource() {
  const byFolder = new Map();
  const visit = (file, folderOf) => {
    const sf = ts.createSourceFile(file, readFileSync(file, "utf8"), ts.ScriptTarget.Latest);
    for (const stmt of sf.statements) {
      if (!ts.isExportDeclaration(stmt) || stmt.isTypeOnly || !stmt.moduleSpecifier) continue;
      const spec = stmt.moduleSpecifier.text;
      const folder = folderOf(spec);
      if (!folder) continue;
      if (!byFolder.has(folder)) byFolder.set(folder, []);
      if (!stmt.exportClause) {
        // export * from "./components/<Folder>" → that folder's index.ts
        visit(join(componentsDir, folder, "index.ts"), () => folder);
        continue;
      }
      for (const el of stmt.exportClause.elements) if (!el.isTypeOnly) byFolder.get(folder).push(el.name.text);
    }
  };
  visit(join(root, "src", "index.ts"), (spec) => spec.match(/^\.\/components\/([^/]+)/)?.[1]);
  return byFolder;
}

const llms = readFileSync(join(root, "llms.txt"), "utf8");
const lines = llms.split("\n");

// llms.txt section body by `## <title>`.
function coreSection(title) {
  const start = lines.findIndex((l) => l === `## ${title}`);
  if (start === -1) return null;
  const end = lines.findIndex((l, i) => i > start && l.startsWith("## "));
  return lines.slice(start + 1, end === -1 ? undefined : end).join("\n");
}

// 1 + 2
const indexRows = new Map();
for (const [, folder, names] of (coreSection("Components") ?? "").matchAll(/^\| (\w+) \| ([^|]+) \|/gm)) {
  if (folder !== "Folder") indexRows.set(folder, names.split(",").map((n) => n.trim()));
}
for (const [folder, names] of exportsFromSource()) {
  if (!existsSync(promptPath(folder))) errors.push(`${folder}: no ${folder}.prompt.md (write src/components/${folder}/${folder}.md, then pnpm build)`);
  const listed = indexRows.get(folder);
  if (!listed) {
    errors.push(`${folder}: exported from src/index.ts but has no row in the llms.txt component index`);
    continue;
  }
  for (const name of names) if (!listed.includes(name)) errors.push(`${folder}: export \`${name}\` is missing from its llms.txt index row`);
}

// 3
const tokens = [...(coreSection("Token cheat sheet") ?? "").matchAll(/`(--[\w-]+)` ([^·\n]*)/g)];
if (!tokens.length) errors.push("llms.txt token cheat sheet lists no tokens");
for (const [, name, value] of tokens) {
  const v = value.trim();
  if (!v || v.startsWith("(theme-only")) errors.push(`${name}: no base value in the token cheat sheet (check the :root / light block in dist/tokens.css)`);
}

// 4
const count = lines.at(-1) === "" ? lines.length - 1 : lines.length;
if (count > MAX_LINES) errors.push(`llms.txt is ${count} lines (max ${MAX_LINES}); move detail into the component prompts`);
for (const title of REQUIRED_SECTIONS) if (coreSection(title) === null) errors.push(`llms.txt is missing "## ${title}" (add it to README)`);

if (errors.length) {
  console.error(`check-docs: ${errors.length} problem(s)\n${errors.map((e) => `  - ${e}`).join("\n")}`);
  process.exit(1);
}
console.log(`check-docs: ok (${indexRows.size} index rows, ${tokens.length} tokens, llms.txt ${count} lines)`);
