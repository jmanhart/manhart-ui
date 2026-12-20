---
name: Drawer
category: Overlay
status: stable
since: 0.57.0
import: 'import { Drawer } from "manhart-ui";'
exports: [Drawer, DrawerProps, DrawerSide, DrawerSize]
related: [Modal, Popover, Sidebar]
---

# Drawer

> A panel that slides in from an edge of the screen: navigation, a record's
> details, settings, a cart. Modal by default (backdrop, focus kept inside,
> page scroll locked); `modal={false}` slides over the page and leaves it
> usable. Escape, ✕, a backdrop press and, on touch, a swipe toward the edge
> close it. Controlled: you own `open` and set it false in `onClose`.

## When to use

- Mobile navigation: a `Sidebar`'s groups in a left Drawer behind a menu button.
- Details or editing for one row of a list, keeping the list in view (`side="right"`).
- Settings, filters or a cart that need more room than a `Popover`.
- A bottom sheet of actions on phones (`side="bottom"`).

## When not to use

- A short decision or confirmation → `Modal`.
- A small panel tied to one button → `Popover`.
- Permanent navigation on wide screens → `Sidebar` in the layout.

## Import

```tsx
import { Drawer } from "manhart-ui";
```

## Props — `DrawerProps`

Also accepts any `HTMLAttributes<HTMLDivElement>` (e.g. `aria-label`, `id`), spread on the panel.

| Prop | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | — | **Required.** Whether it's open. Closing plays the exit slide before unmounting. |
| `onClose` | `() => void` | — | **Required.** Called by ✕, Escape, a backdrop press or a swipe. Set `open` to false here. |
| `side` | `"left" \| "right" \| "top" \| "bottom"` (`DrawerSide`) | `"right"` | The edge it slides in from. |
| `size` | `"sm" \| "md" \| "lg"` (`DrawerSize`) | `"md"` | Left / right width: `--drawer-sm` / `--drawer-md` / `--drawer-lg` (260 / 448 / 640px). Top / bottom height: 16 / 24 / 36rem. Always leaves a 3rem strip of page showing. |
| `title` | `ReactNode` | — | Adds a header with this heading and a ✕, and labels the dialog. Without it, pass `aria-label`. |
| `footer` | `ReactNode` | — | Action row pinned under the body, right-aligned, ruled off. |
| `modal` | `boolean` | `true` | `false`: no backdrop, no focus trap, no scroll lock; Escape closes only while focus is inside. |
| `closeOnBackdrop` | `boolean` | `true` | Close on a backdrop press (modal only). |
| `closeOnEscape` | `boolean` | `true` | Close on Escape. |
| `swipe` | `boolean` | `true` | Touch: swipe toward the edge to close. Top / bottom drawers show a grab handle. |
| `className` | `string` | — | Added to the panel. |
| `children` | `ReactNode` | — | The body. Scrolls; header and footer stay put. |

## Behavior

- **Enter / exit:** slides from its edge (`--duration-medium`, `--ease-out` in, `--ease-in` out); the backdrop fades. Stays mounted until the exit slide ends.
- **Focus:** on open, moves to `[data-autofocus]`, else the first control in the body or footer, else the panel. On close it returns to whatever had focus when it opened.
- **Modal:** Tab and Shift+Tab cycle inside; page scroll is locked; Escape anywhere closes it; a backdrop press closes it.
- **Non-modal (`modal={false}`):** no backdrop, page stays scrollable and clickable, Tab moves freely; Escape closes it while focus is inside.
- **Swipe (touch):** left / right drawers follow a sideways drag anywhere on the panel (vertical drags still scroll the body). Top / bottom drawers drag from the grab handle or header. Releasing past 30% of the drawer's size, or a quick flick, closes it; otherwise it snaps back.
- A `Popover` or `Select` inside works; Escape in an open Popover closes only the Popover.
- Renders nothing on the server; portals to `document.body`.

## Accessibility

- Panel: `role="dialog"`, `aria-modal="true"` when modal, labelled by `title` or `aria-label`. Always give it one.
- The ✕ is a real button named "Close". Swiping is never the only way to close.
- The trigger should carry `aria-expanded` and `aria-controls` pointing at the drawer's `id`.
- Reduced motion: slides and fades drop to 0ms via the motion tokens.

## Theming

`--popover-bg` (panel: page white in light, raised in dark / orange / metal),
`--divider` (edge border, header and footer rules, grab handle),
`--shadow-300` (modal) / `--shadow-200` (non-modal), `--radius-lg` (top /
bottom corners), `--radius-sm` (✕), `--text-primary` / `--text-secondary`,
`--surface200` (✕ hover), `--link` (focus ring), `--space-1…5`,
`--duration-fast` / `--duration-medium`, `--ease-in` / `--ease-out` / `--ease-standard`.

Tunable on `.mui-drawer`: `--mui-drawer-size` (overrides the `size` preset).

## Composition

- Mobile nav: `<Drawer side="left" size="sm" aria-label="Navigation">` around the same `SidebarGroup`s the desktop `Sidebar` shows; close it on route change.
- Record details: `side="right"` with `title` = the record name and a `footer` of Cancel + Save.
- Phone actions: `side="bottom" size="sm"` with a `List` of actions.

## Gotchas

- It's controlled: if `onClose` doesn't set `open` to false, ✕ / Escape / swipe do nothing visible (a swipe snaps the panel off screen, then back on the next open).
- Close it yourself on route changes in an SPA; it doesn't watch the URL.
- Uses state, effects and a portal → **`"use client"`** in Next.js RSC.
- No nested-drawer stacking yet; open one at a time.

## Example

```tsx
import { Button, Drawer } from "manhart-ui";

const [open, setOpen] = useState(false);

<Button aria-expanded={open} aria-controls="order-drawer" onClick={() => setOpen(true)}>
  View order
</Button>
<Drawer
  id="order-drawer"
  open={open}
  onClose={() => setOpen(false)}
  title="Order #4120"
  footer={
    <>
      <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
      <Button onClick={() => setOpen(false)}>Save</Button>
    </>
  }
>
  …
</Drawer>
```
