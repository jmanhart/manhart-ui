---
name: Toast
category: Feedback
status: stable
since: 0.53.0
import: 'import { Toaster, toast } from "manhart-ui";'
exports: [Toaster, toast, ToasterProps, ToastOptions, ToastTone, ToastPosition, ToastAction, ToastLink, ToastDismissReason]
related: [Alert, Modal, Button, TextLink]
---

# Toast

> Short-lived notifications that rise from the bottom of the screen: "Saved",
> "Link copied", "Upload failed — Retry", "Deleted 3 items — Undo". Mount one
> `<Toaster />`, then call `toast()` from anywhere — an event handler, an effect,
> code outside React. Each toast is an optional icon, a message (plus an
> optional description), an optional link or button, and a ✕.

## When to use

- Confirming something the user just did, when the result isn't otherwise visible.
- Background results: an upload finished, a save failed.
- Undo for destructive actions: delete now, offer Undo, commit when the toast times out.

## When not to use

- Errors tied to a field or a form → **`Alert`** or the field's error text.
- Anything the user must read or decide before moving on → **`Modal`**.
- Persistent page state ("You're offline") → an inline **`Alert`**.

## Import

```tsx
import { Toaster, toast } from "manhart-ui";
```

## Props — `ToasterProps`

Mount once, near the app root.

| Prop | Type | Default | Description |
|---|---|---|---|
| `position` | `"bottom-left" \| "bottom-center" \| "bottom-right"` (`ToastPosition`) | `"bottom-right"` | Where toasts stack, from the bottom of the screen. A toast's own `position` overrides it. |
| `max` | `number` | `3` | Most toasts visible per position; the rest wait their turn (first in, first shown). |
| `label` | `string` | `"Notifications"` | Accessible name of the notification region. |
| `className` | `string` | — | Added to the region. |

## API — `toast`

| Call | Returns | Description |
|---|---|---|
| `toast(message, options?)` | `id` | A neutral toast (no icon unless you pass one). |
| `toast.info / success / warning / error(message, options?)` | `id` | The same, with that tone's icon and colour. |
| `toast.loading(message, options?)` | `id` | A spinner; never times out. Finish it with `toast.update`. |
| `toast.update(id, { message?, ...options })` | — | Change a live toast in place (e.g. loading → success). Its timer restarts. |
| `toast.dismiss(id?)` | — | Close one toast, or all of them. |

`message` is a `ReactNode`. Passing an existing `id` in the options replaces that toast instead of adding one.

## Options — `ToastOptions`

| Option | Type | Default | Description |
|---|---|---|---|
| `tone` | `"neutral" \| "info" \| "success" \| "warning" \| "error" \| "loading"` (`ToastTone`) | `"neutral"` | Icon, colour, and how it's announced. |
| `description` | `ReactNode` | — | Quieter second line. |
| `icon` | `ReactNode \| false` | tone's glyph | Replace the icon (any kit icon) or hide it with `false`. |
| `action` | `{ label, onClick, dismiss? }` (`ToastAction`) | — | A small secondary `Button`. Closes the toast after `onClick` unless `dismiss: false`. |
| `link` | `{ label, href, target?, rel? }` (`ToastLink`) | — | A `TextLink`. `target="_blank"` adds `rel="noopener noreferrer"`. |
| `duration` | `number` (ms) | `5000`; `8000` with an `action`; never for `loading` | `Infinity` keeps it until closed. |
| `countdown` | `boolean` | `true` when there's an `action` | A thin bar along the bottom showing the time left. |
| `dismissible` | `boolean` | `true` | Show the ✕. |
| `position` | `ToastPosition` | the Toaster's | Send this toast to another corner. |
| `onDismiss` | `(reason: "timeout" \| "close" \| "action" \| "dismiss") => void` | — | Called once, as the toast starts to close. |
| `id` | `string` | generated | Reuse to replace a toast. |

## Behavior

- **Order:** newest at the bottom, nearest the screen edge. Beyond `max`, toasts queue and appear as earlier ones close.
- **Timers pause** while the pointer is over a stack, while focus is inside it, and while the browser tab is hidden.
- **Undo:** give the toast an `action` and commit the destructive work in `onDismiss` when `reason === "timeout"` (or `"close"`); `"action"` means the user undid it.
- **Phones (≤640px):** every toast joins one full-width stack at the bottom (positions merge, so they never overlap), above the iOS home indicator.
- **Layering:** above `Modal`, so feedback from inside a dialog stays visible.
- Renders nothing on the server; the region portals to `document.body` after hydration.

## Accessibility

- One `Notifications` landmark with a polite live list per position, mounted before any toast arrives so the first one is announced.
- `error` and `warning` toasts are `role="alert"` (announced immediately); the rest `role="status"`.
- Toasts never take focus. **Alt+T** moves focus to the newest toast; Tab then reaches its link, button and ✕.
- The ✕ is labelled "Dismiss notification". Icons are `aria-hidden`.
- Reduced motion: enter / exit animations drop to 0ms via the motion tokens; the spinner slows; the timer's length is unchanged.

## Theming

`--toast-bg` (page white in light, `--surface200` in dark / orange / metal),
`--divider` (border), `--shadow-300`, `--radius-md`, `--text-primary`
(message), `--text-secondary` (description), `--text-tertiary` (✕, neutral
countdown), tone colours `--link` (info) / `--success` / `--warning` /
`--red100` (error), `--p-size` (text at 0.875×), `--space-1/2/3/4/5`,
`--duration-*`, `--ease-spring`, `--ease-in`.

Tunable on `.mui-toaster__list`: `--mui-toast-inset` (distance from the
screen edges), `--mui-toast-width` (max width, default 22.5rem).

## Composition

- Undo: `toast("Deleted 3 items", { action: { label: "Undo", onClick: restore }, onDismiss: (r) => r !== "action" && commit() })`.
- Async work: `const id = toast.loading("Saving…")`, then `toast.update(id, { tone: "success", message: "Saved" })` or `{ tone: "error", message: "Couldn't save", action: { label: "Retry", onClick: save } }`.
- Copy feedback: `toast.success("Link copied", { duration: 2500 })`.

## Gotchas

- Mount **one** `<Toaster />`; two would render every toast twice.
- `toast()` before the Toaster mounts is kept and shown once it does.
- Module state + portal → the Toaster is a client component (**`"use client"`** in Next.js RSC). `toast()` itself can be imported anywhere.

## Example

```tsx
import { Toaster, toast, Button } from "manhart-ui";

// Your data actions.
declare function restoreItems(): void;
declare function deleteItems(): void;

export function App() {
  return (
    <>
      <Button
        onClick={() =>
          toast("Deleted 3 items", {
            action: { label: "Undo", onClick: restoreItems },
            onDismiss: (reason) => reason !== "action" && deleteItems(),
          })
        }
      >
        Delete
      </Button>
      <Toaster position="bottom-right" />
    </>
  );
}
```
