---
name: TextLink
category: Navigation
status: stable
since: 0.12.0
import: 'import { TextLink } from "manhart-ui";'
exports: [TextLink]
related: [Button, AppBar, Tabs]
---

# TextLink

> The shared inline link primitive, matching manhart.io's `.internal-link`: a
> tertiary-coloured link with an animated underline that thickens and darkens on
> hover/active while the text shifts tertiary → primary. It's a plain `<a>`, so
> every native anchor attribute passes straight through.

## When to use

- Inline links in body copy, captions, and footers.
- Lightweight nav links (app-bar / main-page) where you want the house underline
  animation without a button's weight.
- A "current" link that should read as selected — set `active`.

## When not to use

- A primary action or form submit → use **`Button`**.
- A full navigation bar with layout + branding → use **`AppBar`**.
- Switching between on-page panels → use **`Tabs`**.

## Import

```tsx
import { TextLink } from "manhart-ui";
```

## Props — `TextLinkProps`

Extends `AnchorHTMLAttributes<HTMLAnchorElement>` — `href`, `target`, `rel`,
`onClick`, `aria-*`, etc. all pass through to the underlying `<a>`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `active` | `boolean` | `false` | Marks the current/selected link — applies the hover treatment and sets `aria-current="page"`. |
| `size` | `"small" \| "medium" \| "large"` | — | Type-scale size. Omit to inherit the surrounding font-size. |
| `arrow` | `boolean` | `false` | Add a trailing arrow glyph that slides on hover. |
| `arrowDirection` | `"right" \| "up-right"` | `"right"` | Which arrow — `→` (same page) or `↗` (external / new context). |
| `className` | `string` | — | Extra class on the anchor for parent overrides. |
| `children` | `ReactNode` | — | Link text. |

## Sizes

| `size` | Font token | Use |
|---|---|---|
| *(omitted)* | inherits | inline in prose — matches surrounding text |
| `small` | `--h5-size` | fine print, dense nav |
| `medium` | `--h4-size` | ≈ the manhart.io app-bar nav |
| `large` | `--h3-size` | ≈ its main-page nav |

The underline is em-based, so its thickness scales with the font-size
automatically.

## Behavior

- Renders a single `<a>`; `active`, `size`, and `arrow*` compose into
  `mui-text-link*` classes, everything else spreads onto the anchor.
- **Underline** is a `::after` bar anchored to the bottom that grows upward on
  hover/active (2px → 0.2em) while its colour goes `--divider` → `--text-secondary`.
- **Text colour** eases `--text-tertiary` → `--text-primary` on hover/active.
- **Arrow** (when `arrow`) slides on hover: `right` nudges right, `up-right`
  nudges up-and-right.
- **`active` mirrors the hover state permanently** — darker underline, primary
  text — to signal the current link.
- Respects `prefers-reduced-motion`: underline + arrow transitions are disabled.

## Accessibility

- A real `<a>` — keyboard focus, activation, and context menu come for free
  (give it an `href`).
- `active` sets `aria-current="page"` so assistive tech announces the current link.
- Focus ring: a 2px `--link` outline (offset 2px, `--radius-sm`) on `:focus-visible`.
- The trailing arrow is decorative (`aria-hidden`) — it adds no announced text,
  so convey "opens elsewhere" in the link text or `aria-label` if it matters.

## Theming

Token-driven — adapts across light / dark / orange / metal. Key tokens:

| Part | Token |
|---|---|
| Rest text | `--text-tertiary` (hover/active → `--text-primary`) |
| Underline bar (rest) | `--divider` |
| Underline bar (hover/active) | `--text-secondary` |
| Size fonts | `--h5-size` / `--h4-size` / `--h3-size` |
| Arrow slide distance | `--space-1` |
| Focus outline | `--link` (radius `--radius-sm`) |

Tunable per instance via custom props on the element:
`--mui-text-link-underline` (rest thickness, `2px`),
`--mui-text-link-underline-active` (hover/active thickness, `0.2em`),
`--mui-text-link-bottom` (baseline offset, `0.04em`).

## Composition

- **Just an anchor.** No subcomponents — `href`/`target`/`rel`/`onClick` and
  every other anchor attribute pass through, so it drops into routers and plain
  markup alike.
- **Router links:** spread it onto your framework's link (`<Link asChild>` /
  `legacyBehavior`) or wrap it — it only needs the `<a>` props.
- **Nav rows:** combine `size="medium"` + `active` to reproduce the manhart.io
  app-bar nav; `size="large"` for the main-page nav.

## Gotchas

- Has an `onClick`/interactive surface → **`"use client"`** in Next.js RSC if you
  attach handlers.
- **No `href` → not keyboard-focusable.** For a button-like action, prefer
  **`Button`**; use `TextLink` for real navigation.
- Omitting `size` inherits the parent font-size **on purpose** — set it only when
  you want to break from the surrounding scale.
- The arrow is `aria-hidden`; `arrowDirection="up-right"` is a visual hint, not an
  accessible "opens in new tab" announcement. Add `rel="noopener"` + context
  yourself for external links.
- `active` is cosmetic + `aria-current`; it does not stop navigation or change
  `href`.

## Example

```tsx
import { TextLink } from "manhart-ui";

function Nav({ pathname }: { pathname: string }) {
  return (
    <nav>
      <TextLink size="medium" href="/" active={pathname === "/"}>
        Home
      </TextLink>
      <TextLink size="medium" href="/work" active={pathname === "/work"}>
        Work
      </TextLink>
      <TextLink size="medium" href="https://github.com/manhart" target="_blank"
        rel="noopener" arrow arrowDirection="up-right">
        GitHub
      </TextLink>
    </nav>
  );
}
```
