# Roadmap — shared design system for the manhart.io ecosystem

Context + battle plan for growing this repo from **tokens** (shipped) into the
**source of truth for shared UI** across the ecosystem. Captured so we can pick
up cold.

## Consumers

- **manhart.io** — Astro (the "beast", see below)
- **work.manhart.io** — Vite + React + TS (already consumes tokens)
- **records.manhart.io** — React
- **chess.manhart.io** — React (new)

## The decision that defines everything: the shared component layer must be React

- React components are consumable by **work, records, chess** (all React) *and*
  by **manhart.io** (Astro renders React as islands via `@astrojs/react`).
- Astro components can't go the other way — `.astro` → shared lib is a dead end.
- So: **React-first component library; manhart.io is a *selective consumer*,
  not a peer.** That's why Astro stays "its own beast" — and that's fine.

## Layering

```mermaid
graph TD
  tokens["tokens (CSS vars — DONE)"] --> ui["components (React)"]
  tokens --> astro["manhart.io (Astro)"]
  ui --> work["work.manhart.io"]
  ui --> records["records.manhart.io"]
  ui --> chess["chess.manhart.io"]
  ui -.selective islands.-> astro
```

- **tokens** (done) — values, framework-agnostic CSS. Already gives ~80% of
  "one ecosystem" across *every* stack, including Astro, for free.
- **components** — React components that *consume* token vars. Never bundle
  tokens; the host app loads `tokens.css` once and components assume the vars
  exist. Structure/behavior consistency on top of the value consistency.
- Open question for when we start: one repo with two entry points
  (`/tokens.css` + components) vs. a sibling `*-components` repo. Leaning
  one repo, multiple exports — simpler, matches "one source of truth".

## Component package shape

- React + TS, built with **tsup** (zero-config: ESM + `.d.ts` + one
  `components.css`).
- **`react` as a `peerDependency`** — non-negotiable, or duplicate-React bugs.
- **Commit `dist/`, git-install** — same free, no-registry pattern as tokens.
  Graduate to GitHub Packages only if versioning actually bites.
- **CSS:** co-located CSS Modules referencing token vars; bundler emits one
  `components.css` the app imports once. No CSS-in-JS (runtime cost).
- **Only generic primitives:** Tag/badge, Button, Card, ThemeToggle, layout
  bits. **Never app features** (records' NowPlaying/Supabase, work's auth gate,
  the chess board) — those stay in their apps.

## Phased rollout (each component earns its place)

- **Phase 0 — DONE.** tokens → work.manhart.io.
- **Phase 1 — prove the pipeline with ONE component.** Ship the single
  highest-reuse primitive (ThemeToggle or Tag), consume it in work.manhart.io.
  Validates the whole toolchain — tsup build, types, peer-React, CSS emission,
  git-install — *before* pouring components in. Cheap de-risking.
- **Phase 2 — migrate primitives as real duplication appears** across
  work/records/chess. Rule: a component enters only when needed in **2+ apps**.
  No pre-building the catalog.
- **Phase 3 — adopt in records + chess** as they're built/touched.
- **Phase 4 (maybe never) — selectively island into manhart.io** only where
  interactivity justifies shipping React. Static Astro components stay `.astro`;
  tokens already keep them visually consistent. Don't force-migrate static
  components to islands for DRY's sake.

## Risks to design around up front (cheap now, expensive later)

1. **Standardize React 19** across all consumers + `react` as peerDep.
2. **Don't over-island Astro.** Tokens carry manhart.io's look; reserve islands
   for real interactivity.
3. **CSS-var contract:** components assume tokens are loaded. Document it + add a
   dev-only runtime assert (warn if `--surface000` is missing).
4. **Keep components client-safe** (`"use client"`-clean) — Astro islands and
   any future RSC consumer need that boundary.
5. **Versioning:** tag releases, pin consumers. Early on we control every
   consumer, so tracking `main` is acceptable; add tags the moment a breaking
   change could bite.

## Strategic read

Tokens already bought most of the consistency, everywhere. The component layer
is the next tier but it's **React-clean only** and carries real cost (build
pipeline, peer deps, the Astro caveat). Roll it out **one proven component at a
time**, let each earn its complexity, and keep manhart.io a selective consumer
rather than bending Astro into React. That's the consistency without rebuilding
a monorepo we deliberately avoided.
