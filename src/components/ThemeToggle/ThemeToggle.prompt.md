<!-- GENERATED from ThemeToggle.md — do not edit. Run `pnpm build:prompts`. -->

Use the `ThemeToggle` component from manhart-ui (already installed in this project).

A button that cycles the document through themes by setting `data-theme` on `<html>` and persisting the choice to `localStorage`. Ships with the theme helpers (`applyTheme`, `getStoredTheme`, constants) so apps can apply the stored theme before hydration and avoid a flash.

Import:
```tsx
import { ThemeToggle } from "manhart-ui";
```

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
- No `onClick`/`value` props: you can't control the theme from outside; use `applyTheme` for custom UIs.
- `onThemeChange` receives the theme name string, not an event.
- If you change `storageKey`/`defaultTheme`, pass the same values to `getStoredTheme`/your head script.
- `getStoredTheme` may return a stale/unknown name; validate it if your `themes` differ.
- In Next.js RSC, render it from a `"use client"` boundary.
