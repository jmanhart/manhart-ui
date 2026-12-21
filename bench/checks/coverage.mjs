// Share of the task's `expects` (kit exports, `*` globs allowed) imported from "manhart-ui".
import { expectMatcher, kitImports, readSources } from "../lib.mjs";

export default function coverage(dir, task) {
  const imported = kitImports(readSources(dir));
  const found = [];
  const missing = [];
  for (const e of task.expects) (imported.some(expectMatcher(e)) ? found : missing).push(e);
  const score = task.expects.length ? found.length / task.expects.length : 1;
  return { score: Math.round(score * 1000) / 1000, found, missing, imported };
}
