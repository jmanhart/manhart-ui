# manhart-ui

**Source of truth for shared UI across the manhart.io ecosystem**
(manhart.io, work.manhart.io, records.manhart.io, chess.manhart.io).

- **Tokens** — color, typography, spacing, sizing, motion and themes as plain
  CSS custom properties. Framework-agnostic.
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

The kit doesn't style `body`. Give the page its base once:

```css
body {
  margin: 0;
  background: var(--surface000);   /* page background — the lowest surface */
  color: var(--text-primary);
  font-family: var(--font-sans);
  line-height: var(--body-line-height);
}
```

Headings (`h1`–`h6`) aren't styled by the kit either; use the `--h*-size` /
`--h*-weight` / `--font-heading` tokens for them.

**Themes** are `data-theme` on `<html>`: `"dark"` (the product default — start
here), `"orange"`, `"metal"`, `"light"`. Don't set it by hand: drop in
`<ThemeToggle />`, or call `applyTheme(name)` (sets the attribute, persists to
localStorage) and list choices from `MANHART_THEMES` — an array of
`{ name, label }`. A picker is a `SegmentedControl` (or `Select`) with
`options={MANHART_THEMES.map((t) => ({ value: t.name, label: t.label }))}`,
`value` starting at `getStoredTheme() ?? DEFAULT_THEME` (`getStoredTheme():
string | null`) and `onChange={(name) => { applyTheme(name); setTheme(name); }}`.
Restore before first paint with this inline script in `<head>` (any
framework; the storage key is `"manhart-theme"`):

```html
<script>document.documentElement.dataset.theme = localStorage.getItem("manhart-theme") || "dark";</script>
```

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
  components with the spacing scale (`--space-1` 4px … `--space-6` 32px),
  colours with the numbered surfaces (`--surface000` page → `--surface500`
  strongest) and `--text-primary` / `--text-secondary`. Every token name is
  real and listed in the token cheat sheet; there is no bare `--surface` or
  `--space` — an unknown `var()` fails silently.
- **Forms:** each text field (`Input`, `Select`, `Textarea`) is a
  `FormGroup` > `Label htmlFor` + field. `Checkbox` / `Switch` use their own
  `label` prop; wrap them in a `FormGroup` only when they need a hint / error.
  A `RadioGroup` goes in a `FormGroup` under `<Label id>` with
  `aria-labelledby`. Hints and errors are `FormGroup`'s `hint` / `error` (shown
  under the field, wired to `aria-describedby`, field turns red; `error`
  replaces `hint` while set). Stack `FormGroup`s directly — each has a 16px
  bottom margin, no wrapper gap needed. For that same rhythm, put a bare
  `Checkbox` / `Switch` row in a `FormGroup` too (no `Label` needed).
- **Sizes:** `Input`, `Select`, `Textarea`, `Checkbox`, `RadioGroup`,
  `Switch`, `Slider`, `Button`, `SegmentedControl` and `Table` / `DataTable` all take
  `size="small" | "medium" | "large"` (default `"medium"`). Use one size
  across a form. `SearchBar` adds `"compact"` for toolbars / filters above a
  table.
- **Required fields:** show it with `<Label required>` (asterisk) and enforce
  it in your own validation. Skip native `required` on inputs.
- **Event vs value:** `Input`, `Textarea`, `Checkbox`, `Switch` `onChange` get
  a native event; `Select`, `RadioGroup`, `SegmentedControl` `onChange` get the
  value string; `Slider` `onChange` gets the value **number**.
- **Validation:** put `noValidate` on the `<form>` and set `FormGroup` `error`
  from your own checks — otherwise native `type="email"` popups block submit
  before your errors render. `Checkbox` and `RadioGroup` inside a `FormGroup`
  pick up `error` too.
- **Form-level result** ("Saved", "Couldn't save"): `<Alert tone="success" |
  "error">` at the top of the form, rendered conditionally. It has no outer
  margin — give it `style={{ marginBottom: "var(--space-4)" }}` (it takes
  `className` / `style`). Validation-failure copy: "Fix the highlighted
  fields, then save again." Custom status styling uses `--success` /
  `--warning` / `--red100`.
- **Status chips** (Shipped / Pending / Failed): `<Pill tone="success" |
  "warning" | "error">`, never a hand-coloured span.
- **Motion:** transitions use `--duration-fast` (180ms, state changes) /
  `--duration-medium` (300ms, enter / exit) / `--duration-slow` (400ms) and
  `--ease-standard` / `--ease-out` (entering) / `--ease-in` (leaving) /
  `--ease-in-out` (moving) / `--ease-spring` (light overshoot). Never hard-code a duration; the tokens drop to 0
  under `prefers-reduced-motion`. Framer Motion is optional and not a kit
  dependency: if the app uses it, pass `motionTokens.enter` / `.exit` /
  `.state` / `.move` / `.spring` (from "manhart-ui") as `transition`, inside
  `<MotionConfig reducedMotion="user">`.
- **Long-form content** (Markdown, case studies, release notes): wrap it in
  `<Prose>` (or `class="mui-prose"`) so plain `ul` / `ol` / `blockquote` / `hr`
  get the kit's styles. Bullets default to `disc` (`--list-marker`); pick
  another per block with `marker="circle" | "square" | "dash" | "none"`. Don't
  hand-style list bullets or indents.
- **Tabular data:** `DataTable` with typed `columns` + `rows` — never a
  hand-written `<table>`. It's framed, themed and has hover / selected /
  empty states built in; `onRowClick` gets the row object.
- **Labelling a `RadioGroup`:** `<Label id="plan-label">` + `<RadioGroup
  aria-labelledby="plan-label">` (a `<label>` can't point at a group).
- Controlled components need `"use client"` in Next.js RSC.

## Components

| Area | Components |
|---|---|
| Forms | `FormGroup`, `Label`, `Input`, `Textarea`, `Select`, `Checkbox`, `Radio` / `RadioGroup`, `Switch`, `Slider`, `SegmentedControl`, `SearchBar` |
| Actions | `Button`, `Dropdown`, `CopyField` / `CopyButton`, `TextLink` |
| Layout | `AppBar`, `Sidebar`, `ContentLayout`, `Card`, `List` / `ListRow`, `TableOfContents`, `Tabs` |
| Data | `Timeline` / `TimelineItem`, `DataTable`, `Table` / `TableHead` / `TableBody` / `TableRow` / `TableHeaderCell` / `TableCell` |
| Typography | `Prose` (long-form `ul` / `ol` / `blockquote` / `hr`) |
| Feedback | `Alert`, `Pill`, `Progress`, `Skeleton`, `Modal` |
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
