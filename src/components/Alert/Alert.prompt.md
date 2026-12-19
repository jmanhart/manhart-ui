<!-- GENERATED from Alert.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Alert` component from manhart-ui (already installed in this project).

An inline status message: "Settings saved.", "Couldn't save.", a heads-up. The tone colours the icon, border and a faint tint; body text stays `--text-primary` so it reads on every theme. Errors are announced to screen readers immediately, info / success politely.

Import:
```tsx
import { Alert } from "manhart-ui";
```

Props:

Extends `HTMLAttributes<HTMLDivElement>` (minus `title`): `id`, `className`,
`aria-*`… pass through.

| Prop | Type | Default | Description |
|---|---|---|---|
| `tone` | `"info" \| "success" \| "warning" \| "error"` | `"info"` | Colour, icon (ⓘ / ✓ / ⚠ / ×) and ARIA role. |
| `title` | `ReactNode` | — | Optional bold first line. |
| `children` | `ReactNode` | — | The message. |

Example:
```tsx
import { Alert } from "manhart-ui";

{status === "saved" && <Alert tone="success">Settings saved.</Alert>}
{status === "error" && (
  <Alert tone="error" title="Couldn't save">
    Check your connection and try again.
  </Alert>
)}
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- Field-level errors go in `<FormGroup error>`; use Alert only for the form-level result.
- Render it conditionally (`{saved && <Alert …>}`) so screen readers announce it; don't toggle visibility with CSS.
- No `onClose` / dismiss prop — remove it from your state instead.
- Use `--success` (not a raw green) for any custom success styling, so it stays readable in every theme.
