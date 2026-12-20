<!-- GENERATED from Drawer.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Drawer` component from manhart-ui (already installed in this project).

A panel that slides in from an edge of the screen: navigation, a record's details, settings, a cart. Modal by default (backdrop, focus kept inside, page scroll locked); `modal={false}` slides over the page and leaves it usable. Escape, ✕, a backdrop press and, on touch, a swipe toward the edge close it. Controlled: you own `open` and set it false in `onClose`.

Import:
```tsx
import { Drawer } from "manhart-ui";
```

Props:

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

Example:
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

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- It's controlled: if `onClose` doesn't set `open` to false, ✕ / Escape / swipe do nothing visible (a swipe snaps the panel off screen, then back on the next open).
- Close it yourself on route changes in an SPA; it doesn't watch the URL.
- Uses state, effects and a portal → **`"use client"`** in Next.js RSC.
- No nested-drawer stacking yet; open one at a time.
