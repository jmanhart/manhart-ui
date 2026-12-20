---
name: Card
category: Surfaces
status: stable
since: 0.1.0
import: 'import { Card } from "manhart-ui";'
exports: [Card]
related: [Pill, Media, Lightbox]
---

# Card

> The shared surface primitive — a plain, token-driven container with a
> background, border, radius and padding. Renders as a `<div>` by default, or an
> `<a>` when `href` is set. Intentionally generic: titles, tags, imagery and
> stats compose inside via `children`.

## When to use

- Grouping related content on a raised surface (list items, tiles, panels).
- A clickable tile that links somewhere — pass `href` for an anchor card with
  hover elevation for free.
- As the outer shell for app-specific cards (artist, shop, stat) — build the
  content inside, let `Card` own the surface.

## When not to use

- A full-screen or centered dialog → use **`Modal`** / **`Lightbox`**.
- A tiny status pill or count → use **`Pill`**.
- A bare image or video frame with no surface chrome → use **`Media`**.

## Import

```tsx
import { Card } from "manhart-ui";
```

## Props — `CardProps`

`CardProps` extends the native element attributes, so any `HTMLAttributes`
(`onClick`, `style`, `id`, `aria-*`) pass straight through. When `href` is set,
`target` / `rel` / `download` are also accepted.

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `"default" \| "interactive"` | `"default"` | `interactive` adds hover elevation. Implied whenever `href` is set. |
| `href` | `string` | — | When set, the card renders as an `<a>` (and becomes interactive). |
| `children` | `ReactNode` | — | Card content — composed by you. |
| `className` | `string` | — | Extra class on the root for parent overrides. |
| `target` / `rel` / `download` | anchor attrs | — | Forwarded only when `href` is set. |

## Variants

| `variant` | Element | Use |
|---|---|---|
| `default` | `<div>` | A static surface; no hover affordance. |
| `interactive` | `<div>` or `<a>` | Hover elevation (brighter surface + lifted shadow). Auto-applied with `href`. |

## Behavior

- **Element switch:** `href` present → `<a>`; otherwise `<div>`. Anchor cards
  drop default link styling and inherit text colour.
- **Interactive state** is `variant === "interactive" || href != null`. It adds a
  smooth `box-shadow` + `background-color` transition, a brighter surface and a
  lifted shadow on hover.
- **Keyboard:** anchor cards are natively focusable and show a `--link` focus
  ring (`:focus-visible`). A `<div>` card is not focusable on its own — add
  `role` / `tabIndex` yourself if you wire `onClick` onto a non-link card.

## Accessibility

- Anchor cards (`href`) are real links: focusable, keyboard-activatable, and get
  a visible `:focus-visible` outline in `--link`.
- **Known gap:** a `<div>` card with an `onClick` is **not** keyboard-reachable
  or announced as interactive. Prefer `href` for navigation; for button-like
  cards add `role="button"`, `tabIndex={0}` and key handling yourself.
- Give image-only or icon-only cards an accessible label (`aria-label`).

## Theming

Token-driven — adapts across light/dark/orange/metal.

| Part | Token |
|---|---|
| Padding | `--space-5` |
| Background | `--card-bg` → `--surface200` |
| Border | `--border-width` solid `--divider` |
| Radius | `--radius-md` |
| Text | `--text-primary` |
| Resting shadow | `--card-shadow` |
| Hover background | `--card-bg-hover` → `--surface300` |
| Hover shadow | `--card-shadow-hover` |
| Focus outline (anchor) | `--link` |

The `--card-bg` / `--card-bg-hover` overrides let you retint a single card
without touching tokens. Otherwise change the look via tokens, never by
overriding `.mui-*` classes.

## Composition

- **Content lives in `children`.** `Card` ships only the surface — titles, tags,
  media and stats are yours to lay out inside.
- **`Media`** drops in cleanly as a card's image/video region; **`Pill`** suits
  corner labels and counts.
- One component covers both shapes: a static panel (`<div>`) and a navigational
  tile (`href` → `<a>`).

## Gotchas

- Interactive (`onClick`) → **`"use client"`** in Next.js RSC.
- A `<div>` card with `onClick` is **not accessible** — no focus, no keyboard,
  no role. Use `href`, or add `role`/`tabIndex`/key handling.
- `target` / `rel` / `download` are only forwarded on anchor cards; they're
  dropped on a `<div>` card.
- `variant="default"` is ignored when `href` is set — a link card is always
  interactive.
- Padding is fixed at `--space-5`. For edge-to-edge media, offset it in your
  child layout (e.g. negative margins) rather than fighting the class.
- Card does not clip (`overflow` is visible), so a `Select` / `Dropdown` menu
  opened inside it overflows the card correctly. Don't add `overflow: hidden`
  to a card that contains one.

## Example

```tsx
import { Card, Pill } from "manhart-ui";

interface Artist { id: string; name: string; avatar: string; city: string }

// Static panel.
function StatPanel() {
  return (
    <Card>
      <h3>Monthly visitors</h3>
      <p className="stat">12,480</p>
    </Card>
  );
}

// Navigational tile — anchor card with hover elevation.
function ArtistCard({ artist }: { artist: Artist }) {
  return (
    <Card href={`/artist/${artist.id}`}>
      <img src={artist.avatar} alt="" />
      <h3>{artist.name}</h3>
      <Pill>{artist.city}</Pill>
    </Card>
  );
}
```
