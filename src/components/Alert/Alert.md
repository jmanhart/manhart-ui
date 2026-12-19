---
name: Alert
category: Feedback
status: stable
since: 0.39.0
import: 'import { Alert } from "manhart-ui";'
exports: [Alert, AlertProps, AlertTone]
related: [FormGroup, Badge, Modal]
---

# Alert

> An inline status message: "Settings saved.", "Couldn't save.", a heads-up.
> The tone colours the icon, border and a faint tint; body text stays
> `--text-primary` so it reads on every theme. Errors are announced to screen
> readers immediately, info / success politely.

## When to use

- The result of a form submit or action ("Saved", "Failed — try again").
- A persistent notice above a section ("Changes apply to every device").

## When not to use

- A single field's validation message → `FormGroup` `error`.
- A small status label inside a row → **`Badge`**.
- Something that must interrupt and be acknowledged → **`Modal`**.

## Import

```tsx
import { Alert } from "manhart-ui";
```

## Props — `AlertProps`

Extends `HTMLAttributes<HTMLDivElement>` (minus `title`): `id`, `className`,
`aria-*`… pass through.

| Prop | Type | Default | Description |
|---|---|---|---|
| `tone` | `"info" \| "success" \| "warning" \| "error"` | `"info"` | Colour, icon (ⓘ / ✓ / ⚠ / ×) and ARIA role. |
| `title` | `ReactNode` | — | Optional bold first line. |
| `children` | `ReactNode` | — | The message. |

## Behavior

- Static: no dismiss button, no auto-hide. Render it conditionally from your
  state and remove it when it no longer applies.
- Full width of its container; icon aligned to the first line of text.

## Accessibility

- `tone="error"` → `role="alert"` (interrupts). `info` / `success` /
  `warning` → `role="status"` (polite).
- Live regions announce **changes**: mount the Alert (or change its text) when
  the event happens — don't render it hidden then reveal it with CSS.

## Theming

Tone colour: info `--link`, success `--success`, warning `--warning`, error
`--red100`. Border =
tone at 45%, background = tone at 10% over `--surface000`, text
`--text-primary`, `--radius-md`.

## Composition

```tsx
<form noValidate onSubmit={…}>
  {status === "saved" && <Alert tone="success">Settings saved.</Alert>}
  {status === "failed" && <Alert tone="error" title="Couldn't save">Try again.</Alert>}
  …FormGroups…
</form>
```

## Gotchas

- Field-level errors go in `<FormGroup error>`; use Alert only for the form-level result.
- Render it conditionally (`{saved && <Alert …>}`) so screen readers announce it; don't toggle visibility with CSS.
- No `onClose` / dismiss prop — remove it from your state instead.
- Use `--success` (not a raw green) for any custom success styling, so it stays readable in every theme.

## Example

```tsx
import { Alert } from "manhart-ui";

{status === "saved" && <Alert tone="success">Settings saved.</Alert>}
{status === "error" && (
  <Alert tone="error" title="Couldn't save">
    Check your connection and try again.
  </Alert>
)}
```
