<!-- GENERATED from Modal.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Modal` component from manhart-ui (already installed in this project).

A headless, dependency-free dialog primitive. Renders a scrim-backed panel into a portal on `document.body`, with backdrop-click, Escape, focus and body-scroll handling built in. Every value is a manhart-ui token, so it adapts to every theme. App content composes inside via `children`.

Import:
```tsx
import { Modal } from "manhart-ui";
```

Props:

`ModalProps` also spreads the remaining `HTMLAttributes<HTMLDivElement>` onto the
panel (the `role="dialog"` element), so `id`, `data-*`, `style`, etc. pass through.

| Prop | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | — | Controls visibility. When `false`, the component renders `null`. |
| `onClose` | `() => void` | — | Called on backdrop click, Escape, and the header close button. You own `open`. |
| `title` | `ReactNode` | — | Optional header title. When set, a header row + close button render and the panel is `aria-labelledby` it. |
| `children` | `ReactNode` | — | Panel body content. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Max-width of the panel. |
| `closeOnBackdrop` | `boolean` | `true` | Whether clicking the scrim calls `onClose`. |
| `closeOnEscape` | `boolean` | `true` | Whether pressing Escape calls `onClose`. |
| `footer` | `ReactNode` | — | Action row under the body, right-aligned with `--space-2` gaps (e.g. Cancel + Confirm `Button`s). |
| `className` | `string` | — | Extra class on the panel for parent overrides. |

Example:
```tsx
"use client";
import { useState } from "react";
import { Modal, Button } from "manhart-ui";

function DeleteDialog() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Delete…</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Delete project?"
        size="sm"
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={() => setOpen(false)}>Delete</Button>
          </>
        }
      >
        <p>This can't be undone.</p>
      </Modal>
    </>
  );
}
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- Interactive + portal → **`"use client"`** in Next.js RSC.
- **Controlled, not self-closing:** forgetting to flip `open` to `false` in `onClose` leaves it stuck open.
- Put action buttons in **`footer`**, not at the end of `children`, so spacing and alignment match every other dialog — and so they stay visible when a long body scrolls.
- **Forms:** the footer sits outside your `<form>`, so give the form an `id` and the submit button `type="submit" form="that-id"`. Enter in a field still submits. Don't wrap the whole Modal in the `<form>`: the portal moves it out.
- `children` render inside a `.mui-modal__body` wrapper (the scroll container). A `Select` inside it opens its menu upward when there's no room below.
- A **title-less** modal has no accessible name; add `aria-label` via `...rest`.
- The close button only exists **when `title` is set** — for a title-less modal, provide your own close affordance (backdrop/Escape still work).
- The scrim is a hardcoded `rgba(0,0,0,0.6)` and does not retheme.
