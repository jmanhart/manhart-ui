# manhart-ui

**Source of truth for shared UI across the manhart.io ecosystem**
(manhart.io, work.manhart.io, records.manhart.io, chess.manhart.io).

- **Tokens** — color, typography, spacing, sizing and themes as plain CSS
  custom properties. Framework-agnostic.
- **React components** — token-driven, zero runtime deps, SSR-safe. Every
  component has a spec (`src/components/<Name>/<Name>.md`) and a drop-in LLM
  prompt (`<Name>.prompt.md`).

## Quick start (React)

```bash
pnpm add github:jmanhart/manhart-ui
```

```tsx
// once, at the app root — BOTH stylesheets are required
import "manhart-ui/tokens.css";      // design tokens + themes
import "manhart-ui/components.css";  // component styles (not imported by the JS)

import { FormGroup, Label, Input, Button } from "manhart-ui";
```

Theme: set `data-theme="dark" | "orange" | "metal"` on `<html>` (no attribute
= light). Load Work Sans in your `<head>`.

## Building with the kit (humans and LLMs)

- **Use the components first.** Before writing a button, field, menu or card,
  check the index below; read its `<Name>.md` spec (props, behavior, gotchas).
- **Style with tokens, never by overriding `.mui-*` classes.** Layout around
  components with `var(--space-*)`, colours with `var(--surface*)` /
  `var(--text-*)`.
- **Forms:** every field row is `FormGroup` > `Label htmlFor` + field. Hints
  and errors go in `FormGroup`'s `hint` / `error` props (shown under the field,
  wired to `aria-describedby`, field turns red). Use one `size`
  (`"small" | "medium" | "large"`) across a form.
- **Event vs value:** `Input`, `Textarea`, `Checkbox`, `Switch` `onChange` get
  a native event; `Select`, `RadioGroup`, `SegmentedControl` `onChange` get the
  value string.
- Controlled components need `"use client"` in Next.js RSC.

## Components

| Area | Components |
|---|---|
| Forms | `FormGroup`, `Label`, `Input`, `Textarea`, `Select`, `Checkbox`, `Radio` / `RadioGroup`, `Switch`, `SegmentedControl`, `SearchBar` |
| Actions | `Button`, `Dropdown`, `CopyField` / `CopyButton`, `TextLink` |
| Layout | `AppBar`, `Sidebar`, `ContentLayout`, `Card`, `List` / `ListRow`, `TableOfContents`, `Tabs` |
| Feedback | `Badge`, `Progress`, `Skeleton`, `Modal` |
| Media | `Media`, `Lightbox`, `MaskedIcon`, icons |
| Theme | `ThemeToggle` |

Live docs and examples: https://ui.manhart.io

## Tokens only (any framework)

Drop-in compiled CSS:

```ts
import "manhart-ui/tokens.css";
```

Or pull the SCSS source (to compose with your own):

```scss
@use "manhart-ui/scss" as *;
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
