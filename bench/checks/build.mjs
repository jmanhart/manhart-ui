// `next build`: pass/fail.
import { join } from "node:path";
import { run, tail } from "../lib.mjs";

export default async function build(dir) {
  const r = await run(join(dir, "node_modules", ".bin", "next"), ["build"], {
    cwd: dir,
    env: { NEXT_TELEMETRY_DISABLED: "1", CI: "1" },
  });
  return { score: r.code === 0 ? 1 : 0, pass: r.code === 0, ms: r.ms, ...(r.code ? { log: tail(r.stdout + r.stderr, 30) } : {}) };
}
