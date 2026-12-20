---
name: AppBar
category: Navigation
status: stable
since: 0.8.0
import: 'import { AppBar } from "manhart-ui";'
exports: [AppBar, AppBarProps, AppBarLink]
related: [ThemeToggle, ContentLayout, Sidebar, TextLink]
---

# AppBar

> The sticky site header. Three zones — `brand` (left), `links` (inline nav),
> `actions` (right) — plus a hamburger that opens a full-screen overlay menu
> at ≤768px. Links are passed as data (`links={[{ label, href }]}`), not
> children. The overlay locks body scroll, traps focus, and closes on Escape,
> backdrop click, or link click.

## When to use

- The top-level header of a site or app: logo, primary nav, a theme toggle.

## When not to use

- Section navigation within a page → **`Tabs`** or **`TableOfContents`**.
- A vertical app navigation rail → **`Sidebar`**.
- An action menu → **`Dropdown`**.

## Import

```tsx
import { AppBar } from "manhart-ui";
```

## Props — `AppBarProps`

Extends `HTMLAttributes<HTMLElement>` (`id`, `className`, `style`, `aria-*`, …);
spread onto the root `<header>`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `brand` | `ReactNode` | — | Logo / wordmark, left side. Not rendered when `null`/`undefined`. |
| `links` | `AppBarLink[]` | `[]` | `{ label: ReactNode; href: string; active?: boolean; external?: boolean }[]`. Rendered in the desktop row and the mobile overlay. |
| `actions` | `ReactNode` | — | Trailing content (e.g. `ThemeToggle`). Also rendered at the bottom of the mobile overlay. |

`AppBarLink`: `active` sets `aria-current="page"` (highlighted); `external`
adds `target="_blank" rel="noopener noreferrer"`.

## Behavior

- Root is `<header>`, `position: sticky; top: 0; z-index: 50`.
- Desktop: brand, then a `<nav>` row of links (pushed left, `margin-right: auto`), then actions.
- ≤768px: link row hidden; a hamburger button appears after `actions`.
- Hamburger is rendered only when `links.length > 0`; with no links there is no mobile menu at all.
- Overlay (`position: fixed; inset: 0; z-index: 60`, fades in 0.3s): close button top-right, links large and centered, `actions` at the bottom.
- While open: `document.body.style.overflow = "hidden"` (restored on close), focus moves to the first focusable (the close button), Tab/Shift+Tab cycle inside, Escape closes.
- On close (any way — Escape, close button, backdrop, link click), focus returns to the hamburger.
- Clicking a link or the backdrop (overlay itself, not its children) closes it.
- Open state is internal; there is no controlled `open` prop.

## Accessibility

- Both link groups are `<nav aria-label="Primary">`.
- Hamburger: `aria-label="Open menu"`, `aria-expanded`. Close: `aria-label="Close menu"`.
- Overlay is `role="dialog" aria-modal="true"` with a focus trap.
- Closing returns focus to the hamburger that opened it.

## Theming

`--surface000` background (bar and overlay), `--border-width` `--divider`
bottom border, `--text-primary` text. Links `--text-tertiary`, hover/active
`--text-primary`; focus ring `--link`. Spacing `--space-1/3/4/5`,
burger `--radius-sm`.

## Composition

- `actions={<ThemeToggle />}`.
- Place above `ContentLayout`; if the split sidebar is sticky, set
  `--mui-content-sticky-top` to clear the bar's height.

## Gotchas

- Pass nav as `links={[{ label, href }]}`; AppBar takes no `children` for nav.
- Mark the current page with `active: true`; the bar doesn't read the URL.
- Links are plain `<a href>` — no router `Link` integration; client-side routing needs a click handler upstream or full navigation.
- Without `links`, there is no hamburger, so `actions` are the only thing on mobile.
- `actions` is rendered twice while the overlay is open (bar + overlay); avoid components with unique `id`s or side effects there.
- Link `href`s are used as React keys; keep them unique.
- Uses state/effects → `"use client"` in Next.js RSC.
- Style via tokens; don't override `.mui-app-bar*` classes.

## Example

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
