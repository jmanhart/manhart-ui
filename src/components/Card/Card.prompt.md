<!-- GENERATED from Card.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Card` component from manhart-ui (already installed in this project).

The shared surface primitive — a plain, token-driven container with a background, border, radius and padding. Renders as a `<div>` by default, or an `<a>` when `href` is set. Intentionally generic: titles, tags, imagery and stats compose inside via `children`.

Import:
```tsx
import { Card } from "manhart-ui";
```

Props:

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

Example:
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

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- Interactive (`onClick`) → **`"use client"`** in Next.js RSC.
- A `<div>` card with `onClick` is **not accessible** — no focus, no keyboard, no role. Use `href`, or add `role`/`tabIndex`/key handling.
- `target` / `rel` / `download` are only forwarded on anchor cards; they're dropped on a `<div>` card.
- `variant="default"` is ignored when `href` is set — a link card is always interactive.
- Padding is fixed at `--space-5`. For edge-to-edge media, offset it in your child layout (e.g. negative margins) rather than fighting the class.
- Card does not clip (`overflow` is visible), so a `Select` / `Dropdown` menu opened inside it overflows the card correctly. Don't add `overflow: hidden` to a card that contains one.
