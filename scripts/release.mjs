// release — cut a manhart-ui version end to end.
//
//   pnpm release:preview      what's unreleased + the bump it calls for (no changes)
//   pnpm release patch|minor  bump, build, CHANGELOG, commit, tag, push, GitHub Release
//   pnpm release minor --dry-run   print the notes without changing anything
//
// Versioning (0.x): minor = new component / prop / token / feature, or a breaking
// change (flagged "Breaking"); patch = fixes, visual tweaks, docs / spec only.
// Commit subjects drive the notes (conventional prefixes):
//   feat → Added · fix / perf → Fixed · refactor / style / docs → Changed
//   "!" after the type (refactor!:) or "BREAKING" in the subject → Breaking
//   release: / chore: / build: / ci: / test: are left out.

import { execSync } from "node:child_process";
import { readFileSync, writeFileSync, existsSync, mkdtempSync } from "node:fs";
import { join, dirname } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const REPO = "https://github.com/jmanhart/manhart-ui";
const sh = (cmd, opts = {}) => execSync(cmd, { cwd: root, encoding: "utf8", ...opts }).trim();
const run = (cmd) => execSync(cmd, { cwd: root, stdio: "inherit" });

const args = process.argv.slice(2);
const preview = args.includes("--preview");
const dryRun = args.includes("--dry-run");
const level = args.find((a) => ["patch", "minor", "major"].includes(a));
if (!preview && !level) {
  console.error("usage: pnpm release patch|minor|major [--dry-run]  ·  pnpm release:preview");
  process.exit(1);
}

const pkgPath = join(root, "package.json");
const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
const lastTag = sh("git tag --list 'v*' --sort=-v:refname").split("\n")[0] || null;
const range = lastTag ? `${lastTag}..HEAD` : "HEAD";

const GROUPS = { Breaking: [], Added: [], Changed: [], Fixed: [] };
const SKIP = /^(release|chore|build|ci|test)(\(.+\))?!?:/;
for (const line of sh(`git log ${range} --no-merges --format=%h%x09%s`).split("\n").filter(Boolean)) {
  const [hash, subject] = line.split("\t");
  if (SKIP.test(subject)) continue;
  const m = subject.match(/^(\w+)(\((.+?)\))?(!)?:\s*(.+)$/);
  const type = m?.[1] ?? "";
  const scope = m?.[3];
  const text = m ? m[5] : subject;
  const breaking = Boolean(m?.[4]) || /BREAKING/.test(subject);
  const entry = `${scope ? `**${scope}:** ` : ""}${text} ([${hash}](${REPO}/commit/${hash}))`;
  const group = breaking ? "Breaking" : type === "feat" ? "Added" : type === "fix" || type === "perf" ? "Fixed" : "Changed";
  GROUPS[group].push(entry);
}
const total = Object.values(GROUPS).reduce((n, g) => n + g.length, 0);
const suggested = GROUPS.Breaking.length || GROUPS.Added.length ? "minor" : total ? "patch" : null;

const notes = Object.entries(GROUPS)
  .filter(([, items]) => items.length)
  .map(([title, items]) => `### ${title}\n\n${items.map((i) => `- ${i}`).join("\n")}`)
  .join("\n\n");

if (preview) {
  console.log(`Current: ${pkg.version} · last tag: ${lastTag ?? "none"}`);
  if (!total) {
    console.log("Nothing unreleased.");
  } else {
    console.log(`Unreleased changes (${total}) → suggested bump: ${suggested}\n\n${notes}`);
  }
  process.exit(0);
}

function bump(version, kind) {
  const [maj, min, pat] = version.split(".").map(Number);
  if (kind === "major") return `${maj + 1}.0.0`;
  if (kind === "minor") return `${maj}.${min + 1}.0`;
  return `${maj}.${min}.${pat + 1}`;
}
const next = bump(pkg.version, level);
const date = new Date().toISOString().slice(0, 10);
const heading = `## [${next}](${REPO}/releases/tag/v${next}) — ${date}`;
const body = notes || "_Maintenance release; no user-facing changes._";

if (dryRun) {
  console.log(`${pkg.version} → ${next} (${level}; suggested: ${suggested ?? "none"})\n\n${heading}\n\n${body}`);
  process.exit(0);
}

if (!total) {
  console.error("Nothing to release since " + (lastTag ?? "the start") + ".");
  process.exit(1);
}
if (sh("git branch --show-current") !== "main") {
  console.error("Release from main.");
  process.exit(1);
}
if (sh("git status --porcelain")) {
  console.error("Working tree not clean; commit or stash first.");
  process.exit(1);
}

pkg.version = next;
writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + "\n");
run("pnpm build");

const changelogPath = join(root, "CHANGELOG.md");
const existing = existsSync(changelogPath) ? readFileSync(changelogPath, "utf8") : "# Changelog\n";
const [title, ...rest] = existing.split(/\n(?=## )/);
writeFileSync(changelogPath, [title.trimEnd(), `${heading}\n\n${body}\n`, ...rest].join("\n\n"));

run("git add -A");
run(`git commit -q -m "release: ${next}"`);
run(`git tag -a v${next} -m "v${next}"`);
run("git push -q origin main --follow-tags");

const notesFile = join(mkdtempSync(join(tmpdir(), "mui-release-")), "notes.md");
writeFileSync(notesFile, `${body}\n\n[Changelog](${REPO}/blob/main/CHANGELOG.md)\n`);
run(`gh release create v${next} --repo jmanhart/manhart-ui --title "v${next}" --notes-file "${notesFile}"`);
console.log(`\nReleased v${next}: ${REPO}/releases/tag/v${next}`);
