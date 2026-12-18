<!-- GENERATED from Button.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Button` component from manhart-ui (already installed in this project).

The shared action primitive. Three visual weights (primary / secondary / tertiary), three sizes, optional leading/trailing icons, and a built-in loading spinner. Every value is a manhart-ui token, so it adapts to every theme the host app loads.

Import:
```tsx
import { Button } from "manhart-ui";
```

Props:

Extends `ButtonHTMLAttributes<HTMLButtonElement>`, so `onClick`, `type`,
`aria-*`, `form`, and every native button attribute pass straight through.

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `"primary" \| "secondary" \| "tertiary" \| "accent"` | `"primary"` | Visual weight. |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Visual size. |
| `iconLeft` | `ReactNode` | — | Node rendered before the label. |
| `iconRight` | `ReactNode` | — | Node rendered after the label. |
| `loading` | `boolean` | `false` | Hide the label, show a spinner, and disable the button. |
| `disabled` | `boolean` | `false` | Native disabled state (also set implicitly by `loading`). |
| `children` | `ReactNode` | — | The label. Optional — an icon-only button is valid. |
| `className` | `string` | `""` | Extra class on the root for parent overrides. |

Example:
```tsx
import { Button } from "manhart-ui";

function SaveBar({ onSave, saving }: { onSave: () => void; saving: boolean }) {
  return (
    <div style={{ display: "flex", gap: "0.75rem" }}>
      <Button variant="tertiary">Cancel</Button>
      <Button variant="primary" loading={saving} onClick={onSave}>
        Save changes
      </Button>
    </div>
  );
}
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- No default `type`: inside a `<form>` a Button submits. Pass `type="button"` for non-submit actions and `type="submit"` explicitly on the submit.
- Interactive → **`"use client"`** in Next.js RSC.
- **`loading` disables the button** — don't rely on `onClick` firing while loading.
- **Icon-only buttons need an `aria-label`** — there's no text to name them.
- It's always a `<button>`. To navigate, use **`TextLink`**, not a Button with an onClick router push.
- `loading` sets `color: transparent`, so a colored icon inside a loading button still hides — the spinner is the only visible content.
