---
name: ThemeToggle
category: Navigation
status: stable
since: 0.7.0
import: 'import { ThemeToggle } from "manhart-ui";'
exports: [ThemeToggle, ThemeToggleProps, applyTheme, getStoredTheme, MANHART_THEMES, DEFAULT_THEME, THEME_STORAGE_KEY, MANHART_THEME_ICONS, ThemeOption, ApplyThemeOptions]
related: [Button, IconButton]
---

# ThemeToggle

> A button that cycles the document through themes by setting `data-theme`
> on `<html>` and persisting the choice to `localStorage`. Ships with the
> theme helpers (`applyTheme`, `getStoredTheme`, constants) so apps can apply
> the stored theme before hydration and avoid a flash.

## When to use

- The one site-wide theme switch in a header / nav.
- `applyTheme` / `getStoredTheme`: an inline `<head>` script or custom theme UI.

## When not to use

- Picking a theme from a visible list → build it with **`SegmentedControl`** /
  **`Select`** and call `applyTheme` in `onChange`.
- Scoping a theme to part of the page → not supported; it always targets `<html>`.

## Import

```tsx
import {
  ThemeToggle,
  applyTheme,
  getStoredTheme,
  DEFAULT_THEME,
  MANHART_THEME_ICONS,
} from "manhart-ui";
```

## Props — `ThemeToggleProps`

Extends `ButtonHTMLAttributes<HTMLButtonElement>` minus `onClick` and `type`
(always `type="button"`, click always cycles). Rest is spread on the
`<button>` after `aria-label`, so `aria-label` is overridable.

| Prop | Type | Default | Description |
|---|---|---|---|
| `themes` | `ThemeOption[]` | `MANHART_THEMES` | Cycle order. `{ name, label }[]`. |
| `defaultTheme` | `string` | `DEFAULT_THEME` (`"dark"`) | Used when nothing valid is stored; also the SSR/first-render theme. |
| `storageKey` | `string` | `THEME_STORAGE_KEY` (`"manhart-theme"`) | localStorage key. |
| `onThemeChange` | `(theme: string) => void` | — | Receives the new theme **name** (not an event) after each click. |
| `renderLabel` | `(theme: ThemeOption) => ReactNode` | — | Custom content for the active theme; wins over `icons`. |
| `icons` | `Record<string, ReactNode>` | — | Theme name → glyph; shows the active icon instead of the label. Pass `MANHART_THEME_ICONS` for the default set. |
| `glitch` | `boolean \| "full" \| "lite" \| (next, current) => …` | `false` | Breaks the whole page up into the next theme on each switch (`glitchPage`). `true` is `"full"`; `"lite"` is one quick tear. A function gets the theme names and picks per switch. |
| `className` | `string` | `""` | Appended to `mui-theme-toggle`. |

## Theme helpers (`theme.ts`)

| Export | Value / signature | Notes |
|---|---|---|
| `MANHART_THEMES` | `[dark, orange, metal, light]` (`{ name, label }`) | Default cycle order. |
| `DEFAULT_THEME` | `"dark"` | **Product** default. The CSS `:root` default is `light`. |
| `THEME_STORAGE_KEY` | `"manhart-theme"` | |
| `MANHART_THEME_ICONS` | `{ light: SunIcon, dark: MoonIcon, metal: MetalIcon, orange: OrangeIcon }` (18px) | Opt-in; not bundled unless imported. |
| `applyTheme(name, options?)` | `(string, ApplyThemeOptions) => string` | Sets `data-theme={name}` on `<html>`; returns `name`. No-op on the server. |
| `getStoredTheme(storageKey?)` | `(string = "manhart-theme") => string \| null` | `null` when unset or storage unavailable. Not validated against any theme list. |
| `ApplyThemeOptions` | `{ storageKey?; persist? = true; transition? = true; glitch? = false }` | `persist` writes localStorage (errors swallowed). `transition` adds `theme-transitioning` to `<html>` for one frame so colors snap instead of animating. `glitch` (`true`, `"full"` or `"lite"`) breaks the page up into the new theme, in place of any `--theme-exit-duration` exit; the swap then happens in the next frame, not before `applyTheme` returns. |

## Behavior

- First render uses `defaultTheme` (stable SSR markup). On mount it reads
  storage; if the stored name is in `themes` it uses it, else `defaultTheme`,
  and calls `applyTheme(..., { persist: false })` — first-time visitors get
  nothing written until they click.
- Click → next theme in `themes` (wraps), `applyTheme` with persistence,
  then `onThemeChange(name)`.
- Follows `data-theme` changes made anywhere else (another toggle,
  `applyTheme` from your own UI), so the glyph and the next step in the cycle
  stay right. Names not in `themes` are ignored.
- Content: `renderLabel(active)` → else `icons[active.name]` if present →
  else `active.label`.
- Themes are CSS: tokens define `:root` (light) plus `[data-theme=dark]`,
  `[data-theme=orange]`, `[data-theme=metal]`. There is no
  `[data-theme=light]` rule — `applyTheme("light")` writes
  `data-theme="light"`, which matches nothing and falls through to `:root`.
- `html.theme-transitioning` (disables transitions) is defined in `tokens.css`.

## Accessibility

- `aria-label="Theme: <Label>. Activate to switch theme."` — names the
  current theme; required when showing icons only.
- Native `<button>`: Enter/Space cycle; `:focus-visible` outline.

## Theming

`--surface100` bg (hover `--surface200`), `--border-width` `--divider` border
(hover `--text-secondary`), `--radius-md`, `--text-primary`, padding
`--space-2` / `--space-3`, gap `--space-2`, focus outline `--link`.

## Composition

- No-flash: run before hydration (inline `<head>` script or earliest client
  entry) `applyTheme(getStoredTheme() ?? DEFAULT_THEME)`, then render
  `<ThemeToggle />` anywhere. Use `{ persist: false }` there if you don't
  want the default written for first-time visitors.
- Custom `themes` must have matching `[data-theme=<name>]` token CSS.

## Gotchas

- Without the inline `<head>` theme script (README quick start), pages first paint in light (`:root`) then jump to the stored theme — a flash.
- `DEFAULT_THEME` is `"dark"` but CSS with no `data-theme` is light; don't assume they agree.
- No `onClick`/`value` props: set the theme from outside with `applyTheme`; every toggle on the page follows.
- `onThemeChange` receives the theme name string, not an event.
- If you change `storageKey`/`defaultTheme`, pass the same values to `getStoredTheme`/your head script.
- `getStoredTheme` may return a stale/unknown name; validate it if your `themes` differ.
- In Next.js RSC, render it from a `"use client"` boundary.

## Example

```tsx
"use client";
import { ThemeToggle, MANHART_THEME_ICONS } from "manhart-ui";

export function Header() {
  return (
    <header>
      <ThemeToggle
        icons={MANHART_THEME_ICONS}
        onThemeChange={(name) => console.log("theme", name)}
      />
    </header>
  );
}
```
