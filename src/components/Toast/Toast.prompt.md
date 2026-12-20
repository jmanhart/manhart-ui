<!-- GENERATED from Toast.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Toast` component from manhart-ui (already installed in this project).

Short-lived notifications that rise from the bottom of the screen: "Saved", "Link copied", "Upload failed — Retry", "Deleted 3 items — Undo". Mount one `<Toaster />`, then call `toast()` from anywhere — an event handler, an effect, code outside React. Each toast is an optional icon, a message (plus an optional description), an optional link or button, and a ✕.

Import:
```tsx
import { Toaster, toast } from "manhart-ui";
```

Props:

Mount once, near the app root.

| Prop | Type | Default | Description |
|---|---|---|---|
| `position` | `"bottom-left" \| "bottom-center" \| "bottom-right"` (`ToastPosition`) | `"bottom-right"` | Where toasts stack, from the bottom of the screen. A toast's own `position` overrides it. |
| `max` | `number` | `3` | Most toasts visible per position; the rest wait their turn (first in, first shown). |
| `label` | `string` | `"Notifications"` | Accessible name of the notification region. |
| `className` | `string` | — | Added to the region. |

Example:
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

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- Mount **one** `<Toaster />`; two would render every toast twice.
- `toast()` before the Toaster mounts is kept and shown once it does.
- Module state + portal → the Toaster is a client component (**`"use client"`** in Next.js RSC). `toast()` itself can be imported anywhere.
