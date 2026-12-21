#!/usr/bin/env node
// Docs benchmark: can a fresh agent with only the kit's docs build correct UI cheaply?
//
//   pnpm bench [--task 03] [--runs 3] [--parallel 1] [--visual] [--keep]
//              [--max-turns 80] [--max-tokens 4000000]
//
// Per task × run: copy bench/fixture to a temp dir, point its manhart-ui dep at
// this repo, `pnpm install`, hand the brief to bench/agent.mjs, then score the
// result with every bench/checks/*.mjs. Writes bench/results/<version>/<task>.json
// (all runs + median per metric + spread flags). Then: `pnpm bench:report`.
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { runAgent } from "./agent.mjs";
import {
  FIXTURE_DIR, REPO_ROOT, RESULTS_DIR,
  aggregate, kitVersion, listSourceFiles, loadTasks, run, runMetrics, tail,
} from "./lib.mjs";
import typecheck from "./checks/typecheck.mjs";
import build from "./checks/build.mjs";
import coverage from "./checks/coverage.mjs";
import handrolled from "./checks/handrolled.mjs";
import violations from "./checks/violations.mjs";
import forbids from "./checks/forbids.mjs";
import docsPath from "./checks/docs_path.mjs";

export const SYSTEM_PROMPT =
  "Build this in the app. The UI kit is manhart-ui; its docs are in node_modules/manhart-ui.";

// Order matters: typecheck before build (next build rewrites next-env.d.ts).
const CHECKS = { typecheck, build, coverage, handrolled, violations, forbids, docs_path: docsPath };

const { values: opts } = parseArgs({
  options: {
    task: { type: "string" },
    runs: { type: "string", default: "3" },
    parallel: { type: "string", default: "1" },
    visual: { type: "boolean", default: false },
    keep: { type: "boolean", default: false },
    "max-turns": { type: "string", default: "80" },
    "max-tokens": { type: "string", default: "4000000" },
    help: { type: "boolean", short: "h", default: false },
  },
});
if (opts.help) {
  console.log(readFileSync(new URL(import.meta.url), "utf8").split("\n").slice(1, 10).join("\n").replace(/^\/\/ ?/gm, ""));
  process.exit(0);
}
const runs = positiveInt("runs");
const parallel = positiveInt("parallel");
const budget = { maxTurns: positiveInt("max-turns"), maxTokens: positiveInt("max-tokens") };

function positiveInt(name) {
  const n = Number(opts[name]);
  if (!Number.isInteger(n) || n < 1) fail(`--${name} must be a positive integer (got "${opts[name]}")`);
  return n;
}
function fail(msg) {
  console.error(`bench: ${msg}`);
  process.exit(1);
}

const tasks = loadTasks(opts.task);
if (!tasks.length) fail(`no task id starts with "${opts.task}"`);
if (!existsSync(join(REPO_ROOT, "dist", "index.js"))) fail("dist/ is missing — run `pnpm build` first");

const version = kitVersion();
const outDir = join(RESULTS_DIR, version);
const driver = opts.visual ? await import("./visual.mjs").then((v) => v.loadDriver()).catch((e) => fail(e.message)) : null;
const git = async (...args) => (await run("git", args, { cwd: REPO_ROOT })).stdout.trim();
const kit = {
  version,
  commit: await git("rev-parse", "--short", "HEAD"),
  dirty: (await git("status", "--porcelain", "--", "src", "dist", "llms.txt", "llms-full.txt", "TOKENS.md")) !== "",
};

// pnpm: the one running us (`pnpm bench`), else whatever is on PATH.
const execpath = process.env.npm_execpath ?? "";
const pnpm = /pnpm/.test(execpath)
  ? /\.[cm]?js$/.test(execpath) ? [process.execPath, execpath] : [execpath]
  : ["pnpm"];

const log = (task, i, msg) => console.error(`[${task.id} #${i + 1}] ${msg}`);

async function runOnce(task, i) {
  const t0 = Date.now();
  const dir = mkdtempSync(join(tmpdir(), `mui-bench-${task.id}-r${i + 1}-`));
  const result = { run: i + 1 };
  try {
    cpSync(FIXTURE_DIR, dir, { recursive: true, filter: (p) => !/[\\/](node_modules|\.next)([\\/]|$)/.test(p) });
    const pkgFile = join(dir, "package.json");
    const pkg = JSON.parse(readFileSync(pkgFile, "utf8"));
    pkg.dependencies["manhart-ui"] = `file:${REPO_ROOT}`;
    writeFileSync(pkgFile, `${JSON.stringify(pkg, null, 2)}\n`);

    log(task, i, "pnpm install");
    const install = await run(pnpm[0], [...pnpm.slice(1), "install", "--prefer-offline"], { cwd: dir });
    result.install = { ms: install.ms, ok: install.code === 0 };
    if (install.code !== 0) {
      result.error = "pnpm install failed";
      result.install.log = tail(install.stdout + install.stderr, 30);
      log(task, i, `${result.error}\n${result.install.log}`);
      return result;
    }

    log(task, i, "agent");
    const prompt = `${SYSTEM_PROMPT}\n\n${task.body}`;
    const a0 = Date.now();
    const transcript = await runAgent(dir, prompt, budget);
    result.agentMs = Date.now() - a0;
    result.transcript = transcript;

    result.checks = {};
    for (const [name, check] of Object.entries(CHECKS)) {
      log(task, i, `check ${name}`);
      try {
        result.checks[name] = await check(dir, task, { transcript });
      } catch (e) {
        result.checks[name] = { error: String(e?.stack ?? e) };
      }
    }
    result.metrics = runMetrics(result);

    // Keep the app the agent wrote (source only) so it can be read and re-scored later.
    const snapshot = join(outDir, task.id, `run-${i + 1}`);
    rmSync(snapshot, { recursive: true, force: true });
    for (const f of listSourceFiles(dir)) cpSync(join(dir, f), join(snapshot, f));
    result.source = `${task.id}/run-${i + 1}`;

    if (driver && i === 0) {
      if (result.checks.build?.pass) {
        log(task, i, `screenshots (${driver.name})`);
        const { screenshots } = await import("./visual.mjs");
        try {
          const files = await screenshots(driver, dir, task.route, join(outDir, task.id));
          result.screenshots = files.map((f) => f.slice(outDir.length + 1));
        } catch (e) {
          result.screenshots = { error: String(e?.message ?? e) };
        }
      } else {
        result.screenshots = { error: "build failed — nothing to screenshot" };
      }
    }
    return result;
  } catch (e) {
    result.error = String(e?.stack ?? e);
    log(task, i, `error: ${result.error}`);
    return result;
  } finally {
    result.ms = Date.now() - t0;
    if (opts.keep) result.dir = dir;
    else {
      rmSync(dir, { recursive: true, force: true });
      if (result.transcript?.log) rmSync(result.transcript.log, { force: true });
    }
  }
}

/** Run `jobs` with at most `limit` in flight; results keep job order. */
async function pool(jobs, limit) {
  const out = new Array(jobs.length);
  let next = 0;
  const worker = async () => {
    while (next < jobs.length) {
      const j = next++;
      out[j] = await jobs[j]();
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, jobs.length) }, worker));
  return out;
}

const startedAt = new Date();
const jobs = tasks.flatMap((task) => Array.from({ length: runs }, (_, i) => () => runOnce(task, i)));
console.error(`bench: manhart-ui ${version} (${kit.commit}${kit.dirty ? ", dirty" : ""}) — ${tasks.length} task(s) × ${runs} run(s), parallel ${parallel}`);
const all = await pool(jobs, parallel);
const invocation = { startedAt: startedAt.toISOString(), wallMs: Date.now() - startedAt.getTime(), parallel, tasks: tasks.length };

mkdirSync(outDir, { recursive: true });
for (const [t, task] of tasks.entries()) {
  const taskRuns = all.slice(t * runs, (t + 1) * runs);
  const scored = taskRuns.filter((r) => r.metrics);
  const { median: med, spread: spr, flagged } = aggregate(scored);
  const { body, file, ...meta } = task;
  const record = {
    task: meta,
    kit,
    date: new Date().toISOString(),
    model: [...new Set(taskRuns.map((r) => r.transcript?.model).filter(Boolean))].join(", ") || null,
    options: { runs, ...budget, visual: opts.visual },
    invocation,
    completedRuns: scored.length,
    cappedRuns: taskRuns.filter((r) => r.transcript?.capped).map((r) => ({ run: r.run, capped: r.transcript.capped })),
    median: med,
    spread: spr,
    flagged,
    runs: taskRuns,
  };
  const jsonFile = join(outDir, `${task.id}.json`);
  writeFileSync(jsonFile, `${JSON.stringify(record, null, 2)}\n`);
  const show = (k) => (med[k] === null ? "–" : med[k]);
  console.log(
    `${task.id}: ${scored.length}/${runs} runs · tokens ${show("tokens")} · $${show("cost")} · typecheck ${show("typecheck")} · build ${show("build")} · ` +
      `coverage ${show("coverage")} · handrolled ${show("handrolled")} · violations ${show("violations")} · ` +
      `forbids ${show("forbids")} · source reads ${show("sourceReads")}` +
      (flagged.length ? ` · ⚠ spread >25%: ${flagged.join(", ")}` : "") +
      (record.cappedRuns.length ? ` · capped: ${record.cappedRuns.map((c) => `#${c.run} ${c.capped}`).join(", ")}` : "") +
      `\n  → ${jsonFile.slice(REPO_ROOT.length + 1)}`,
  );
}
const spent = all.reduce((a, r) => ({ tokens: a.tokens + (r.metrics?.tokens ?? 0), cost: a.cost + (r.transcript?.costUsd ?? 0) }), { tokens: 0, cost: 0 });
console.log(`Spent ${spent.tokens} tokens, $${spent.cost.toFixed(2)}, wall ${Math.round(invocation.wallMs / 1000)}s.`);
console.log("Next: pnpm bench:report");
if (all.some((r) => !r.metrics)) process.exitCode = 1;
