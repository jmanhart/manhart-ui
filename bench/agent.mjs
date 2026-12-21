// Agent adapter — the ONE place the benchmark talks to a coding agent.
//
// Runs omp headless (`omp -p --mode=json`) in the app dir as a fresh agent:
// no session file, no memory / autolearn / skills / checkpoints
// (bench/omp-isolation.yml), no rules, no context files (AGENTS.md…), no
// extensions, LSP or MCP, and only the core file + shell tools — no web
// search, no subagents. The prompt (benchmark system line + task brief) is the
// first user message; omp's own default system prompt stays, as a real user
// session would have it.
//
// Contract
//   runAgent(dir, prompt, { maxTurns, maxTokens }) → Promise<Transcript>
//   dir     — the app (a fixture copy with deps installed); the agent's cwd.
//             Kit docs: dir/node_modules/manhart-ui.
//   prompt  — full prompt: the benchmark's system line + the task brief.
//   maxTurns / maxTokens — budget; the agent is killed when either is
//             exceeded (or after MAX_MINUTES) and the run is marked `capped`.
//
// Transcript
//   model, thinking        model id ("provider/id") and resolved thinking level
//   turns                  model turns (assistant messages)
//   inputTokens            prompt tokens processed: uncached + cache read + cache write
//   cacheReadTokens        part of inputTokens served from the prompt cache
//   cacheWriteTokens       part of inputTokens written to the prompt cache
//   outputTokens           output tokens (incl. reasoning)
//   costUsd                provider cost as reported by omp
//   reads                  [{ path, lines, via }] every file read, in order;
//                          `path` absolute; via = read | grep | glob | bash
//   edits                  [{ path, turn, via }] every file write/edit and its turn
//   tokensBeforeFirstEdit  input+output tokens up to and including the turn of
//                          the first edit (null when the agent never edited)
//   capped                 null, or "turns" | "tokens" | "time" when killed
//   exitCode, stderr       omp's exit status and the tail of its stderr
//   log                    raw omp JSON event stream, saved next to the app
//                          as `<dir>.omp.jsonl` (run.mjs deletes it unless --keep)
import { spawn } from "node:child_process";
import { createWriteStream, existsSync, realpathSync, statSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";

/** Model the benchmark pins (override with BENCH_MODEL). */
export const MODEL = process.env.BENCH_MODEL ?? "anthropic/claude-opus-5-5";
/** Thinking level, pinned so runs don't vary with omp's `auto` pick (override with BENCH_THINKING). */
export const THINKING = process.env.BENCH_THINKING ?? "high";
const MAX_MINUTES = Number(process.env.BENCH_MAX_MINUTES ?? 45);
const ISOLATION = fileURLToPath(new URL("./omp-isolation.yml", import.meta.url));
const TOOLS = "read,edit,write,bash,grep,glob";

export function ompArgs(dir, prompt) {
  return [
    "-p", "--mode=json", "--cwd", dir, "--model", MODEL, `--thinking=${THINKING}`,
    "--no-session", "--no-title",
    "--no-tools", `--tools=${TOOLS}`,
    "--no-skills", "--no-rules", "--no-context-files", "--no-extensions", "--no-lsp", "--no-pty",
    "--auto-approve", `--max-time=${MAX_MINUTES}m`,
    `--config=${ISOLATION}`,
    prompt,
  ];
}

export async function runAgent(dir, prompt, { maxTurns = Infinity, maxTokens = Infinity } = {}) {
  const t = {
    model: null, thinking: THINKING, turns: 0,
    inputTokens: 0, cacheReadTokens: 0, cacheWriteTokens: 0, outputTokens: 0, costUsd: 0,
    reads: [], edits: [], tokensBeforeFirstEdit: null, capped: null, exitCode: null, stderr: "",
    log: `${dir}.omp.jsonl`,
  };
  const log = createWriteStream(t.log);
  const child = spawn(process.env.BENCH_OMP ?? "omp", ompArgs(dir, prompt), {
    cwd: dir,
    env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
    stdio: ["ignore", "pipe", "pipe"],
  });
  let stderr = "";
  child.stderr.on("data", (d) => { stderr = (stderr + d).slice(-4000); });

  const cap = (why) => {
    if (t.capped) return;
    t.capped = why;
    child.kill("SIGTERM");
    setTimeout(() => child.kill("SIGKILL"), 5000).unref();
  };
  const timer = setTimeout(() => cap("time"), (MAX_MINUTES + 2) * 60_000);

  const calls = new Map(); // toolCallId → { name, args, turn }
  // Internal URIs (proc://, local://, skill://…) and URLs aren't files.
  const isUri = (p) => /^[a-z][\w+.-]*:\/\//i.test(p);
  const abs = (p) => (isAbsolute(p) ? p : resolve(dir, p));
  const roots = [...new Set([dir, realpathSync(dir)])].map((r) => `${r}/`);

  const exited = new Promise((r) => child.on("close", (code) => r(code)));
  for await (const line of createInterface({ input: child.stdout })) {
    log.write(`${line}\n`);
    let ev;
    try { ev = JSON.parse(line); } catch { continue; }
    if (ev.type === "thinking_level_changed") t.thinking = ev.resolved ?? ev.thinkingLevel ?? null;
    if (ev.type === "message_end" && ev.message?.role === "assistant") {
      const m = ev.message;
      t.turns++;
      t.model ??= m.provider && m.model ? `${m.provider}/${m.model}` : m.model ?? null;
      const u = m.usage ?? {};
      t.inputTokens += (u.input ?? 0) + (u.cacheRead ?? 0) + (u.cacheWrite ?? 0);
      t.cacheReadTokens += u.cacheRead ?? 0;
      t.cacheWriteTokens += u.cacheWrite ?? 0;
      t.outputTokens += u.output ?? 0;
      t.costUsd += u.cost?.total ?? 0;
      for (const c of m.content ?? []) {
        if (c.type !== "toolCall") continue;
        calls.set(c.id, { name: c.name, args: c.arguments ?? {}, turn: t.turns });
        const edited = editedPaths(c.name, c.arguments ?? {})
          .filter((e) => !isUri(e.path))
          .map((e) => ({ ...e, path: abs(e.path) }))
          .filter((e) => roots.some((r) => e.path.startsWith(r)) && !e.path.includes("/node_modules/"));
        for (const { path, via } of edited) t.edits.push({ path, turn: t.turns, via });
        if (edited.length && t.tokensBeforeFirstEdit === null) t.tokensBeforeFirstEdit = t.inputTokens + t.outputTokens;
      }
      if (t.turns > maxTurns) cap("turns");
      else if (t.inputTokens + t.outputTokens > maxTokens) cap("tokens");
    }
    if (ev.type === "tool_execution_end") {
      const call = calls.get(ev.toolCallId);
      if (!call) continue;
      const text = (ev.result?.content ?? []).filter((c) => c.type === "text").map((c) => c.text).join("\n");
      const lines = text ? text.split("\n").length : 0;
      const paths = readPaths(call.name, call.args, text, dir).filter((r) => !isUri(r.path));
      // One shell command over several files: split its output evenly (approximate).
      const each = paths.length > 1 ? Math.round(lines / paths.length) : lines;
      for (const { path, via } of paths) t.reads.push({ path: abs(path), lines: each, via, ...(ev.isError ? { error: true } : {}) });
    }
  }
  t.exitCode = await exited;
  clearTimeout(timer);
  await new Promise((r) => log.end(r));
  t.stderr = stderr.trim().split("\n").slice(-10).join("\n");
  t.costUsd = Math.round(t.costUsd * 10000) / 10000;
  return t;
}

// ---------------------------------------------------------------- tool-call parsing

/** Strip a read selector suffix (`file.md:50-80`, `:raw`, `:-60`). */
const stripSelector = (p) => p.replace(/:(?:raw|[-+\d,:]+)(?::raw|:[-+\d,]+)*$/, "");
const splitPaths = (p) => String(p).split(";").map((s) => s.trim()).filter((s) => s && !s.startsWith("!"));

function readPaths(name, args, output, dir) {
  if (name === "read") return splitPaths(args.path ?? "").map((p) => ({ path: stripSelector(p), via: "read" }));
  if (name === "grep" || name === "glob") return splitPaths(args.path ?? ".").map((p) => ({ path: stripSelector(p), via: name }));
  if (name === "bash") return bashReads(String(args.command ?? ""), output, dir).map((path) => ({ path, via: "bash" }));
  return [];
}

// Kit files a shell command printed. Two sources, deduped:
// 1. arguments of file viewers that resolve to an existing kit file, tracking
//    `cd` within the command (`cd node_modules/manhart-ui && cat llms.txt`);
// 2. prompt.md headers in the output (`<!-- GENERATED from Button.md`), which
//    catches loops like `for n in …; do cat $n/$n.prompt.md; done`.
const VIEWERS = new Set(["cat", "head", "tail", "less", "more", "sed", "awk", "nl", "bat", "grep", "egrep", "rg", "jq", "strings", "xxd", "od"]);
const LEADERS = new Set(["do", "then", "else", "time", "sudo", "command", "xargs", "!", "{", "("]);
const isKit = (p) => /\/node_modules\/manhart-ui\/|\/node_modules\/\.pnpm\/manhart-ui@[^/]+\/node_modules\/manhart-ui\//.test(p);

function bashReads(command, output, dir) {
  const found = new Set();
  let cwd = dir;
  for (const segment of shellSegments(command)) {
    const words = shellWords(segment);
    while (words.length && (LEADERS.has(words[0]) || /^\w+=/.test(words[0]))) words.shift();
    if (!words.length) continue;
    if (words[0] === "cd") {
      if (words[1] && !words[1].includes("$")) cwd = resolve(cwd, words[1].replace(/^~(?=\/|$)/, process.env.HOME ?? "~"));
      continue;
    }
    if (!VIEWERS.has(words[0].split("/").pop())) continue;
    for (const w of words.slice(1)) {
      if (w.startsWith("-") || /[$*?]/.test(w)) continue;
      const p = resolve(cwd, w);
      if (isKit(p) && existsSync(p) && statSync(p).isFile()) found.add(p);
    }
  }
  const kitRoot = join(dir, "node_modules", "manhart-ui");
  for (const m of output.matchAll(/<!-- GENERATED from ([\w-]+)\.md — do not edit\. Run `pnpm build:prompts`/g)) {
    const prompt = join(kitRoot, "src", "components", m[1], `${m[1]}.prompt.md`);
    if (![...found].some((f) => f.endsWith(`/src/components/${m[1]}/${m[1]}.prompt.md`))) found.add(prompt);
  }
  return [...found];
}

/** Split a command at unquoted ; && || | and newlines (heredoc bodies dropped). */
function shellSegments(command) {
  const cmd = command.replace(/(<<-?\s*['"]?(\w+)['"]?[^\n]*)\n[\s\S]*?\n\s*\2\s*(?=\n|$)/g, "$1");
  const out = [];
  let cur = "";
  let q = null;
  for (let i = 0; i < cmd.length; i++) {
    const c = cmd[i];
    if (q) {
      if (c === "\\" && q === '"') { cur += c + (cmd[++i] ?? ""); continue; }
      if (c === q) q = null;
      cur += c;
    } else if (c === "'" || c === '"') { q = c; cur += c; }
    else if (c === "\\") { cur += c + (cmd[++i] ?? ""); }
    else if (c === "\n" || c === ";" || c === "|" || (c === "&" && cmd[i + 1] === "&")) {
      if (c === "&" || (c === "|" && cmd[i + 1] === "|")) i++;
      out.push(cur);
      cur = "";
    } else cur += c;
  }
  out.push(cur);
  return out.map((s) => s.trim()).filter(Boolean);
}

/** Shell words with quotes removed (no expansion). */
function shellWords(segment) {
  return [...segment.matchAll(/"((?:\\.|[^"\\])*)"|'([^']*)'|([^\s"']+)/g)].map((m) => m[1] ?? m[2] ?? m[3]);
}

function editedPaths(name, args) {
  if (name === "write") return args.path ? [{ path: args.path, via: "write" }] : [];
  if (name === "edit") {
    const paths = [...String(args.input ?? "").matchAll(/^@@:open\s+(.+?)\s*$/gm)].map((m) => m[1]);
    if (args.path) paths.push(args.path);
    return [...new Set(paths)].map((path) => ({ path, via: "edit" }));
  }
  if (name === "bash") {
    // Heredoc bodies are file content, not redirections.
    const cmd = String(args.command ?? "").replace(/(<<-?\s*['"]?(\w+)['"]?[^\n]*)\n[\s\S]*?\n\s*\2\s*(?=\n|$)/g, "$1");
    const targets = [
      ...[...cmd.matchAll(/(?:^|[^\d&>])>{1,2}\s*([^\s;&|<>()]+)/g)].map((m) => m[1]),
      ...[...cmd.matchAll(/\btee\s+(?:-a\s+)?([^\s;&|<>()]+)/g)].map((m) => m[1]),
    ].map((p) => p.replace(/^['"]|['"]$/g, ""));
    return [...new Set(targets)]
      .filter((p) => p && !p.startsWith("/dev/") && !p.startsWith("&"))
      .map((path) => ({ path, via: "bash" }));
  }
  return [];
}
