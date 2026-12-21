// Hits of the task's `forbids` patterns (JS regex source) in app source.
import { matchHits, readSources } from "../lib.mjs";

export default function forbids(dir, task) {
  const sources = readSources(dir);
  const hits = [];
  const perPattern = {};
  for (const pattern of task.forbids) {
    const re = new RegExp(pattern, "g");
    const found = sources.flatMap((s) => matchHits(s, re, `forbid:${pattern}`));
    perPattern[pattern] = found.length;
    hits.push(...found);
  }
  return { score: hits.length, total: hits.length, perPattern, hits };
}
