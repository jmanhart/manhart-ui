// component-index — which component folders src/index.ts exports, and the
// value names each one exports. Shared by gen-llms (writes the index) and
// check-docs (verifies it).

import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

export const root = join(dirname(fileURLToPath(import.meta.url)), "..");
export const componentsDir = join(root, "src", "components");
export const promptPath = (folder) => join(componentsDir, folder, `${folder}.prompt.md`);

// Value export names in an `export { … }` body (drops `type` specifiers;
// `a as b` exports `b`).
const valueNames = (body) =>
  body
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s && !s.startsWith("type "))
    .map((s) => s.split(/\s+as\s+/).pop());

// Map(folder -> export names), in src/index.ts order. Type-only exports
// (`export type { … }`) are skipped; `export * from "./components/<Folder>"`
// reads that folder's index.ts.
export function componentExports() {
  const src = readFileSync(join(root, "src", "index.ts"), "utf8");
  const byFolder = new Map();
  const add = (folder, names) => {
    if (!byFolder.has(folder)) byFolder.set(folder, []);
    byFolder.get(folder).push(...names);
  };
  const re = /^export\s+(?:\{([^}]*)\}|(\*))\s+from\s+"\.\/components\/([^/"]+)[^"]*";/gm;
  for (const [, body, star, folder] of src.matchAll(re)) {
    if (!star) {
      add(folder, valueNames(body));
      continue;
    }
    const inner = readFileSync(join(componentsDir, folder, "index.ts"), "utf8");
    for (const [, innerBody] of inner.matchAll(/^export\s+\{([^}]*)\}\s+from/gm)) add(folder, valueNames(innerBody));
  }
  return byFolder;
}
