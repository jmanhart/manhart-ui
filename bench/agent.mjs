// Agent adapter — the ONE place the benchmark talks to a coding agent.
//
// STUB: returns an empty transcript without touching `dir`, so a run scores
// the untouched fixture. Wire it to omp / Claude Code (headless, cwd = `dir`,
// fresh session, no memory or skills from this repo) and translate its log
// into the shape below. Keep `stub: true` out of the real adapter's result —
// run.mjs records it so stub runs are never mistaken for a baseline.
//
// Contract
//   runAgent(dir, prompt, { maxTurns, maxTokens }) → Promise<Transcript>
//   dir     — the app (a fixture copy with deps installed). The agent's cwd;
//             it edits only inside it. Kit docs: dir/node_modules/manhart-ui.
//   prompt  — full prompt: the benchmark's system line + the task brief.
//   maxTurns / maxTokens — hard budget; stop the agent when either is hit.
//
// Transcript
//   turns                  number of model turns used
//   inputTokens            total input tokens (incl. cached reads)
//   outputTokens           total output tokens
//   reads                  [{ path, lines }] every file read, in order; `path`
//                          absolute or relative to `dir` (docs_path resolves
//                          node_modules/manhart-ui/… and the repo root);
//                          `lines` = lines returned by that read
//   edits                  [{ path, turn }] every file write/edit and the turn
//                          it happened on
//   tokensBeforeFirstEdit  input+output tokens spent before the first edit
//                          (null when the agent never edited)

export async function runAgent(dir, prompt, { maxTurns, maxTokens } = {}) {
  return {
    stub: true,
    turns: 0,
    inputTokens: 0,
    outputTokens: 0,
    reads: [],
    edits: [],
    tokensBeforeFirstEdit: null,
  };
}
