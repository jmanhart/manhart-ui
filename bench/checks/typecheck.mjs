// tsc --noEmit over the app: pass/fail + error count. Run before `build`
// (next build rewrites next-env.d.ts / tsconfig).
import { join } from "node:path";
import { run, tail } from "../lib.mjs";

export default async function typecheck(dir) {
  const r = await run(join(dir, "node_modules", ".bin", "tsc"), ["--noEmit", "-p", "."], { cwd: dir });
  const out = r.stdout + r.stderr;
  const hits = [...out.matchAll(/^(.+?)\((\d+),\d+\): error (TS\d+): (.*)$/gm)].map((m) => ({
    file: m[1], line: Number(m[2]), kind: m[3], text: m[4].slice(0, 160),
  }));
  const errors = (out.match(/error TS\d+/g) ?? []).length;
  return { score: r.code === 0 ? 1 : 0, pass: r.code === 0, errors, ms: r.ms, hits, ...(r.code ? { log: tail(out) } : {}) };
}
