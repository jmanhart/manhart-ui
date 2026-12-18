<!-- GENERATED from AppBar.md — do not edit. Run `pnpm build:prompts`. -->

Use the `AppBar` component from manhart-ui (already installed in this project).

The sticky site header. Three zones — `brand` (left), `links` (inline nav), `actions` (right) — plus a hamburger that opens a full-screen overlay menu at ≤768px. Links are passed as data (`links={[{ label, href }]}`), not children. The overlay locks body scroll, traps focus, and closes on Escape, backdrop click, or link click.

Import:
```tsx
import { AppBar } from "manhart-ui";
```

Props:

Extends `HTMLAttributes<HTMLElement>` (`id`, `className`, `style`, `aria-*`, …);
spread onto the root `<header>`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `brand` | `ReactNode` | — | Logo / wordmark, left side. Not rendered when `null`/`undefined`. |
| `links` | `AppBarLink[]` | `[]` | `{ label: ReactNode; href: string; active?: boolean; external?: boolean }[]`. Rendered in the desktop row and the mobile overlay. |
| `actions` | `ReactNode` | — | Trailing content (e.g. `ThemeToggle`). Also rendered at the bottom of the mobile overlay. |

`AppBarLink`: `active` sets `aria-current="page"` (highlighted); `external`
adds `target="_blank" rel="noopener noreferrer"`.

Example:
```tsx
import { AppBar, ThemeToggle } from "manhart-ui";

<AppBar
  brand={<a href="/">manhart</a>}
  links={[
    { label: "Coding", href: "/coding", active: true },
    { label: "Words", href: "/words" },
    { label: "GitHub", href: "https://github.com/manhart", external: true },
  ]}
  actions={<ThemeToggle />}
/>
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- Pass nav as `links={[{ label, href }]}`; AppBar takes no `children` for nav.
- Mark the current page with `active: true`; the bar doesn't read the URL.
- Links are plain `<a href>` — no router `Link` integration; client-side routing needs a click handler upstream or full navigation.
- Without `links`, there is no hamburger, so `actions` are the only thing on mobile.
- `actions` is rendered twice while the overlay is open (bar + overlay); avoid components with unique `id`s or side effects there.
- Link `href`s are used as React keys; keep them unique.
- Uses state/effects → `"use client"` in Next.js RSC.
- Style via tokens; don't override `.mui-app-bar*` classes.
