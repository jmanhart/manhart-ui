// release — cut a manhart-ui version end to end.
//
//   pnpm release:preview      what's unreleased + the bump it calls for (no changes)
//   pnpm release patch|minor  bump, build, CHANGELOG, commit, tag, push, GitHub Release
//   pnpm release minor --dry-run   print the notes without changing anything
//   pnpm release minor --no-docs   release the kit only
//   pnpm release --docs-only       re-run the docs step for the current version
//
// After the GitHub Release, the docs (../ui.manhart.io) are pinned to the new
// tag, built, committed (chore: update manhart-ui to vX), pushed and deployed,
// then the live /llms.txt is checked for the new version. A docs failure stops
// the script with the kit already released; fix it and run --docs-only.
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
const noDocs = args.includes("--no-docs");
const docsOnly = args.includes("--docs-only");
const level = args.find((a) => ["patch", "minor", "major"].includes(a));
if (!preview && !level && !docsOnly) {
  console.error("usage: pnpm release patch|minor|major [--dry-run] [--no-docs]  ·  pnpm release --docs-only  ·  pnpm release:preview");
  process.exit(1);
}

const pkgPath = join(root, "package.json");
const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));

// ---- Docs: pin ui.manhart.io to the release tag, build, commit, push, deploy.
const DOCS_DIR = join(root, "..", "ui.manhart.io");
const DOCS_URL = "https://ui.manhart.io";

async function syncDocs(version) {
  const docs = (cmd) => execSync(cmd, { cwd: DOCS_DIR, encoding: "utf8" }).trim();
  const docsRun = (cmd) => execSync(cmd, { cwd: DOCS_DIR, stdio: "inherit" });
  const steps = [
    `git pull --ff-only`,
    `pnpm add manhart-ui@github:jmanhart/manhart-ui#v${version}`,
    `pnpm build`,
    `git commit -m "chore: update manhart-ui to v${version}" -- package.json pnpm-lock.yaml`,
    `git push -q origin main`,
    `npx -y vercel --prod --yes`,
  ];
  if (dryRun) {
    console.log(`\nDocs (${DOCS_DIR}):\n${steps.map((s) => `  ${s}`).join("\n")}\n  check ${DOCS_URL}/llms.txt says ${version}`);
    return;
  }
  const manual = `cd ../ui.manhart.io && ${steps.join(" && ")}`;
  if (!existsSync(DOCS_DIR)) {
    console.warn(`\nDocs skipped: no checkout at ${DOCS_DIR}. To finish by hand:\n  ${manual}`);
    return;
  }
  if (docs("git branch --show-current") !== "main" || docs("git status --porcelain")) {
    console.error(`\nDocs not updated: ui.manhart.io must be on a clean main. Then run: pnpm release --docs-only`);
    process.exit(1);
  }
  console.log(`\nDocs: pinning ui.manhart.io to v${version}…`);
  try {
    for (const step of steps.slice(0, 3)) docsRun(step);
  } catch {
    console.error(`\nDocs build failed; nothing committed there. Fix it, then: pnpm release --docs-only`);
    process.exit(1);
  }
  if (docs("git status --porcelain -- package.json pnpm-lock.yaml")) docsRun(steps[3]);
  else console.log("Docs already on this version; nothing to commit.");
  docsRun(steps[4]);
  docsRun(steps[5]);

  // The deploy can take a moment to go live.
  for (let attempt = 1; attempt <= 10; attempt++) {
    const text = await fetch(`${DOCS_URL}/llms.txt?v=${Date.now()}`).then((r) => r.text()).catch(() => "");
    if (text.includes(`manhart-ui ${version} `)) {
      console.log(`Docs live: ${DOCS_URL}/llms.txt is v${version}.`);
      return;
    }
    await new Promise((r) => setTimeout(r, 6000));
  }
  console.warn(`Deployed, but ${DOCS_URL}/llms.txt doesn't show v${version} yet. Check it in a minute.`);
}

if (docsOnly) {
  await syncDocs(pkg.version);
  process.exit(0);
}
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
  if (!noDocs) await syncDocs(next);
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

if (!noDocs) await syncDocs(next);
