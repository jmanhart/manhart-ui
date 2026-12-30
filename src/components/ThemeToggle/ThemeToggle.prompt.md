<!-- GENERATED from ThemeToggle.md — do not edit. Run `pnpm build:prompts`. -->

Use the `ThemeToggle` component from manhart-ui (already installed in this project).

A button that cycles the document through themes by setting `data-theme` on `<html>` and persisting the choice to `localStorage`. Ships with the theme helpers (`applyTheme`, `getStoredTheme`, constants) so apps can apply the stored theme before hydration and avoid a flash.

Import:
```tsx
import { ThemeToggle } from "manhart-ui";
```

Props:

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

Example:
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

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- Without the inline `<head>` theme script (README quick start), pages first paint in light (`:root`) then jump to the stored theme — a flash.
- `DEFAULT_THEME` is `"dark"` but CSS with no `data-theme` is light; don't assume they agree.
- No `onClick`/`value` props: set the theme from outside with `applyTheme`; every toggle on the page follows.
- `onThemeChange` receives the theme name string, not an event.
- If you change `storageKey`/`defaultTheme`, pass the same values to `getStoredTheme`/your head script.
- `getStoredTheme` may return a stale/unknown name; validate it if your `themes` differ.
- In Next.js RSC, render it from a `"use client"` boundary.
