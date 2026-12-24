# manhart-ui — project context

The shared design system (design tokens + React components) for the
manhart.io ecosystem. **This repo is the library.** Its live docs / showcase
is a **separate** app — `ui.manhart.io` (sibling dir `../ui.manhart.io`,
deployed at https://ui.manhart.io) — which consumes this package.

## Dev workflow — live preview while building

The docs app can source-alias this library, so edits here hot-reload there
with no build / commit / push / publish:

```bash
pnpm dev:docs   # starts ui.manhart.io's dev:local preview → http://localhost:5173
```

- Edit any component in `src/components/**` → **instant HMR** in the preview.
- Components resolve from source. **Tokens** come from the built
  `dist/tokens.css`; editing SCSS tokens? run `pnpm watch:tokens` (or
  `pnpm build:tokens` once) to refresh them live.
- First time only: `pnpm -C ../ui.manhart.io install`.

> **Agent:** when the user starts building in this repo, start `pnpm dev:docs`
> as a background process and hand them the localhost URL, so they see changes
> in a live dev link before anything is built or shipped.

## Layout & conventions

- `src/components/<Name>/` — one component per folder: `<Name>.tsx` +
  co-located `<name>.css`. Classes namespaced `mui-<name>`; every value is a
  token var; zero runtime deps; SSR / island-safe. Export from `src/index.ts`.
- `src/tokens/`, `src/themes/` — SCSS tokens; `src/index.scss` compiles to
  `dist/tokens.css`. Four themes via `data-theme` on `<html>` (light is base).
- `src/components/icons/` — `currentColor` icon components (IconProps).
- `dist/` is **committed** (git-installed, no registry).
- Each component ships as its own commit; versions are cut with `pnpm release` (below).

## Versioning & releases

Stay on 0.x. **minor** = new component / prop / token / feature, or any
breaking change (commit type with `!`, e.g. `refactor!:`, lands under
"Breaking"). **patch** = fixes, visual tweaks, docs/spec only.

- Commit subjects drive release notes: `feat` → Added, `fix`/`perf` → Fixed,
  `refactor`/`style`/`docs` → Changed; `chore`/`release`/`build` are skipped.
- `pnpm release:preview` — unreleased commits since the last `v*` tag + the
  bump they call for.
- `pnpm release patch|minor` (on clean `main`) — bumps, builds, prepends
  CHANGELOG.md, commits `release: X`, tags `vX`, pushes, creates the GitHub
  Release, then pins `../ui.manhart.io` to `#vX`, builds it, commits
  `chore: update manhart-ui to vX`, pushes, deploys and checks the live
  `/llms.txt` shows vX. `--no-docs` skips the docs; `--dry-run` prints both.
  Docs step failed (kit already released)? Fix it, then `pnpm release --docs-only`.

> **Agent:** after each chunk of kit work, run `release:preview` and tell the
> user the recommended bump. **Don't release until they say so.** Don't hand-bump
> `package.json` anymore.

**Docs benchmark.** Per release (not per commit), after `pnpm release`, run
`pnpm bench` then `pnpm bench:report` and put the summary's deltas vs the
previous version (`bench/results/<version>/summary.md`) in the release notes.
It measures whether a fresh agent with only the docs builds the eight
`bench/tasks/` correctly and cheaply; its Gaps list (source reads, handrolled
controls, styling workarounds) is the docs to-do list. Fix docs for the
general gap, never to win one task — and never edit a task file once it has
results (add a `-v2` task instead).

## Ship workflow

```bash
git commit -am "feat: …" && git push  # library live on main (unreleased)
pnpm release minor                    # when the user says ship a version;
                                      # also pins, builds and deploys the docs

# docs work against unreleased kit changes:
pnpm -C ../ui.manhart.io run update:ui       # docs onto kit main (release re-pins to the tag)
# add/adjust the doc page + nav entry + route in ../ui.manhart.io,
# then commit + push there (vercel --prod) to deploy ui.manhart.io
```

## Adding a component

1. Build it in `src/components/<Name>/`, export from `src/index.ts`, bump version.
2. Verify live via `pnpm dev:docs`.
3. In `../ui.manhart.io`: add `src/pages/components/<Name>Doc.tsx`, a `nav.ts`
   entry, and an `App.tsx` route.
4. Validation ground is **work.manhart.io** and **chess** (React consumers) —
   not the Astro main site yet.
