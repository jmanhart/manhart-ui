# manhart-tokens

**Source of truth for shared UI across the manhart.io ecosystem**
(manhart.io, work.manhart.io, records.manhart.io, chess.manhart.io).

- **Shipped:** design tokens — **color, typography, spacing, sizing, and
  themes** as plain CSS custom properties. Framework-agnostic: Astro, React
  (Vite/Next), or anything that loads CSS.
- **Next:** shared React components that consume these tokens. Plan + context
  in [`ROADMAP.md`](./ROADMAP.md). (Rename pending — this repo will likely be
  renamed as it grows past tokens.)

> Tokens are **the look** (values). Behavior — theme switching, applying
> tokens to elements, decorative textures — stays in each app.

## Install (git, no registry)

```bash
pnpm add github:jmanhart/manhart-tokens
```

## Use

Drop-in compiled CSS:

```ts
import "manhart-tokens/tokens.css";
```

Or pull the SCSS source (to compose with your own):

```scss
@use "manhart-tokens/scss" as *;
```

Then apply the tokens in your own base styles, e.g.:

```css
body { background: var(--surface000); color: var(--text-primary); }
h1   { font-family: var(--font-heading); font-size: var(--h1-size); }
.card{ border-radius: var(--radius-lg); padding: var(--space-5); }
```

Set the theme by putting the class on `<body>` (and mirroring `data-theme`
on `<html>` for the scrollbar vars): `dark-theme` / `orange-theme` /
`metal-theme`; light is the base `:root`.

Fonts are referenced, not bundled — load Work Sans (and Pirata One for
metal headings) in your app's `<head>`.

## Shared theme registry

`themes.json` lists `{ name, label, className }` so app theme-togglers can
stay in sync with the package instead of hardcoding the list.

## Token categories

- **color** — `--surface000..500`, `--text-*`, `--divider`, `--link*`,
  `--card-*`, `--shadow-100..300`, `--red*`, `--media-filter` (per theme)
- **type** — `--font-sans/-mono/-heading`, `--h1..h6-*`, `--p-*`, `--label-*`
- **spacing** — `--space-0..12`
- **sizing** — `--radius-*`, `--icon-*`, `--container-*`, `--border-width`

Spacing/sizing are a starting scale — extend as real usage lands.

## Add a theme (one file)

1. Add `src/themes/_<name>.scss` with a `.<name>-theme, [data-theme="<name>"]`
   block overriding whatever tokens the theme changes (+ its `--sb-*`).
2. `@use "themes/<name>"` in `src/index.scss`.
3. Add it to `themes.json`.
4. `pnpm build` to regenerate `dist/tokens.css`.

## Build

```bash
pnpm build   # src/index.scss -> dist/tokens.css (committed, so installs need no build)
```
