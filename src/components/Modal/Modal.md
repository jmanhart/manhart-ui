---
name: Modal
category: Overlay
status: stable
since: 0.1.0
import: 'import { Modal } from "manhart-ui";'
exports: [Modal]
related: [Dropdown, Button, Card]
---

# Modal

> A headless, dependency-free dialog primitive. Renders a scrim-backed panel
> into a portal on `document.body`, with backdrop-click, Escape, focus and
> body-scroll handling built in. Every value is a manhart-ui token, so it adapts
> to every theme. App content composes inside via `children`.

## When to use

- A focused, interruptive task that blocks the page behind it (confirm, edit, form).
- Anything that must trap scroll and sit above the whole app on a scrim.
- A themed `role="dialog"` with sane close behavior you don't want to rebuild.

## When not to use

- A lightweight, non-blocking menu anchored to a control → use **`Dropdown`**.
- Inline content that doesn't need to overlay the page → use a **`Card`**.
- A toast / transient notification → not an overlay dialog; different pattern.

## Import

```tsx
import { Modal } from "manhart-ui";
```

## Props — `ModalProps`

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

## Sizes

| `size` | Max width | Use |
|---|---|---|
| `sm` | 24rem | confirms, short prompts |
| `md` *(default)* | 32rem | general dialogs, small forms |
| `lg` | 48rem | dense forms, detail panes |

The panel is always `max-height: calc(100vh - space-8)`. When the content is
taller, **only the body scrolls**: the `title` header and the `footer` stay
pinned, and a `--divider` rule appears under the header and above the footer
(only while the body actually overflows). Nothing to configure.

## Behavior

- **Controlled only.** `open` is owned by the parent; `onClose` is your single
  close signal. The component never closes itself without calling `onClose`.
- **Portal.** Renders through `createPortal` onto `document.body`, so it escapes
  parent `overflow`/`transform`/`z-index` stacking contexts.
- **Body scroll lock.** While open, `document.body.style.overflow` is set to
  `hidden` and restored to its previous value on close/unmount.
- **Backdrop click.** Clicking the scrim calls `onClose` (when `closeOnBackdrop`).
  Clicks inside the panel `stopPropagation`, so they never reach the backdrop.
- **Escape.** A `window` keydown listener calls `onClose` on Escape (when
  `closeOnEscape`); it's attached only while open.
- **Focus.** On open, focus moves to the first child marked `data-autofocus`
  (or `autoFocus`), else to the panel itself. While open, Tab / Shift+Tab cycle
  through the panel's controls and never reach the page behind. On close (any
  route: ✕, Escape, backdrop, your own button), focus returns to the element
  that was focused when it opened.

## Accessibility

- Panel: `role="dialog"`, `aria-modal="true"`, `tabIndex={-1}` and focused on open.
- With a `title`, the panel is `aria-labelledby` an auto-generated, per-instance
  id; without a title there is no label — pass `aria-label` via `...rest` for a
  title-less dialog.
- Header close button: `aria-label="Close"`; the ✕ icon is `aria-hidden`.
- Focus is trapped while open and restored to the opener on close (see Behavior).
- The panel shows no focus ring when it receives focus: it's a landing spot,
  not a control. Controls inside keep their own rings.

## Theming

Token-driven — adapts across light/dark/orange/metal. The only literal is the
scrim, which has no token yet.

| Part | Token |
|---|---|
| Scrim | `rgba(0,0,0,0.6)` *(literal — no scrim token)* |
| Panel surface / border / radius | `--surface000` / `--divider` (`--border-width`) / `--radius-lg` |
| Panel shadow | `--shadow-200` |
| Panel padding / backdrop padding | `--space-5` / `--space-4` |
| Text | `--text-primary` |
| Focus ring (close button) | `--link` |
| Footer button gap | `--space-2` |
| Header / body / footer padding | `--space-5` (header bottom `--space-4`) |
| Scroll rules (header / footer) | `--divider` (`--border-width`) |
| Close button | `--text-secondary`; hover `--surface200` + `--text-primary` |
| Close icon size | `--icon-md` |

Change the look by changing tokens — never by overriding `.mui-*` classes.

## Composition

- **Single component, slot-driven.** No exported subcomponents: `title` is the
  header, `children` the body, `footer` the action row.
- **Header is opt-in.** It only renders when `title` is set; otherwise the panel is
  pure `children` and you build the whole chrome yourself.
- Pass-through props land on the panel, so you can attach `aria-describedby`,
  `data-*` test hooks, or an `id` directly.

## Gotchas

- Interactive + portal → **`"use client"`** in Next.js RSC.
- **Controlled, not self-closing:** forgetting to flip `open` to `false` in
  `onClose` leaves it stuck open.
- Put action buttons in **`footer`**, not at the end of `children`, so spacing
  and alignment match every other dialog — and so they stay visible when a long
  body scrolls.
- **Forms:** the footer sits outside your `<form>`, so give the form an `id` and
  the submit button `type="submit" form="that-id"`. Enter in a field still
  submits. Don't wrap the whole Modal in the `<form>`: the portal moves it out.
- `children` render inside a `.mui-modal__body` wrapper (the scroll container).
  A `Select` inside it opens its menu upward when there's no room below.
- A **title-less** modal has no accessible name; add `aria-label` via `...rest`.
- The close button only exists **when `title` is set** — for a title-less modal,
  provide your own close affordance (backdrop/Escape still work).
- The scrim is a hardcoded `rgba(0,0,0,0.6)` and does not retheme.

## Example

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
