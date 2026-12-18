# manhart-ui

**Source of truth for shared UI across the manhart.io ecosystem**
(manhart.io, work.manhart.io, records.manhart.io, chess.manhart.io).

- **Tokens** — color, typography, spacing, sizing and themes as plain CSS
  custom properties. Framework-agnostic.
- **React components** — token-driven, zero runtime deps, SSR-safe. Every
  component has a spec (`src/components/<Name>/<Name>.md`) and a drop-in LLM
  prompt (`<Name>.prompt.md`).
- **[`llms.txt`](./llms.txt)** — one prompt for the whole kit (setup, rules,
  every component). Hand it to an LLM before asking it to build anything.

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

**Themes** are `data-theme` on `<html>`: `"dark"` (the product default — start
here), `"orange"`, `"metal"`, `"light"`. Don't set it by hand: drop in
`<ThemeToggle />`, or call `applyTheme(name)` (sets the attribute, persists to
localStorage) and list choices from `MANHART_THEMES`. Restore on load with
`applyTheme(getStoredTheme() ?? DEFAULT_THEME)`.

**Fonts** aren't bundled. Add to `<head>`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Work+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;700&family=Pirata+One&display=swap" rel="stylesheet" />
```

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
- **Validation:** put `noValidate` on the `<form>` and set `FormGroup` `error`
  from your own checks — otherwise native `required` / `type="email"` popups
  block submit before your errors render. `Checkbox` and `RadioGroup` inside a
  `FormGroup` pick up `error` too.
- **Form-level result** ("Saved", "Couldn't save"): `<Alert tone="success" |
  "error">`, rendered conditionally. Custom success styling uses `--success`.
  Token names and values: [`TOKENS.md`](./TOKENS.md).
- **Labelling a `RadioGroup`:** `<Label id="plan-label">` + `<RadioGroup
  aria-labelledby="plan-label">` (a `<label>` can't point at a group).
- Controlled components need `"use client"` in Next.js RSC.

## Components

| Area | Components |
|---|---|
| Forms | `FormGroup`, `Label`, `Input`, `Textarea`, `Select`, `Checkbox`, `Radio` / `RadioGroup`, `Switch`, `SegmentedControl`, `SearchBar` |
| Actions | `Button`, `Dropdown`, `CopyField` / `CopyButton`, `TextLink` |
| Layout | `AppBar`, `Sidebar`, `ContentLayout`, `Card`, `List` / `ListRow`, `TableOfContents`, `Tabs` |
| Feedback | `Alert`, `Badge`, `Progress`, `Skeleton`, `Modal` |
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

Set the theme with `data-theme="dark" | "orange" | "metal"` on `<html>`
(light is the base `:root`). The legacy `.dark-theme` / `.orange-theme` /
`.metal-theme` body classes still work for non-React sites. Load fonts as in
the quick start.

## Shared theme registry

`themes.json` lists `{ name, label, className }` so app theme-togglers can
stay in sync with the package instead of hardcoding the list.

## Token reference

Every token with its value in every theme: **[`TOKENS.md`](./TOKENS.md)**
(generated from `dist/tokens.css` on build).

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
