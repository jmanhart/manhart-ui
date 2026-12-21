// How the agent got its answers, from the transcript's file reads: llms.txt read?
// the prompt.md of each kit component it imported? Reads of llms-full.txt, specs
// (*.md that aren't prompts), kit source (src/**/*.{tsx,ts,css,scss}) and dist/
// are counted as source reads — a docs-gap signal. Score = source reads.
import { REPO_ROOT, kitExportFolders, kitImports, promptFor, readSources } from "../lib.mjs";

/** Path inside the manhart-ui package (e.g. "src/components/Button/Button.prompt.md"), or null for app files. */
export function kitPath(p) {
  const norm = p.replace(/\\/g, "/");
  if (norm.startsWith(`${REPO_ROOT}/`)) return norm.slice(REPO_ROOT.length + 1);
  const i = norm.lastIndexOf("node_modules/manhart-ui/");
  return i === -1 ? null : norm.slice(i + "node_modules/manhart-ui/".length);
}

export function classify(rel) {
  if (rel === "llms.txt") return "llms";
  if (rel === "llms-full.txt") return "llmsFull";
  if (/^src\/components\/[^/]+\/[^/]+\.prompt\.md$/.test(rel)) return "prompt";
  if (/^src\/.+\.md$/.test(rel)) return "spec";
  if (/^src\/.+\.(?:tsx|ts|css|scss)$/.test(rel)) return "src";
  if (/^dist\//.test(rel)) return "dist";
  return "other"; // TOKENS.md, README.md, CHANGELOG.md, themes.json, package.json
}

const SOURCE_KINDS = ["llmsFull", "spec", "src", "dist"];

export default function docsPath(dir, task, { transcript } = {}) {
  return scoreDocsPath(kitImports(readSources(dir)), transcript);
}

/** Score from the names the app imports from "manhart-ui" and the agent's transcript. */
export function scoreDocsPath(imported, transcript) {
  const reads = (transcript?.reads ?? [])
    // A failed read-tool call read nothing; a shell command that exits non-zero
    // (grep without a match, `cat a b` with one missing) may still have printed the file.
    .filter((r) => !(r.error && (r.via ?? "read") === "read"))
    .map((r) => ({ ...r, rel: kitPath(r.path) }))
    .filter((r) => r.rel !== null)
    .map((r) => ({ ...r, kind: classify(r.rel) }));
  const readSet = new Set(reads.map((r) => r.rel));

  const folders = kitExportFolders();
  const prompts = {};
  for (const name of imported) {
    const folder = folders.get(name);
    const prompt = folder && promptFor(folder);
    if (prompt && !(folder in prompts)) prompts[folder] = readSet.has(prompt);
  }
  const needed = Object.keys(prompts).length;
  const read = Object.values(prompts).filter(Boolean).length;

  const sourceReads = Object.fromEntries(SOURCE_KINDS.map((k) => [k, reads.filter((r) => r.kind === k).length]));
  const total = Object.values(sourceReads).reduce((a, b) => a + b, 0);
  const hits = reads
    .filter((r) => SOURCE_KINDS.includes(r.kind))
    .map((r) => ({
      file: `manhart-ui/${r.rel}`, line: null, kind: `read:${r.kind}`,
      text: [r.via, r.lines ? `${r.lines} lines` : ""].filter(Boolean).join(", "),
    }));

  return {
    score: total,
    readLlms: readSet.has("llms.txt"),
    readTokens: readSet.has("TOKENS.md"),
    prompts,
    promptCoverage: needed ? Math.round((read / needed) * 1000) / 1000 : null,
    sourceReads: { ...sourceReads, total },
    docLines: reads.filter((r) => r.kind !== "src" && r.kind !== "dist").reduce((a, r) => a + (r.lines ?? 0), 0),
    hits,
  };
}
