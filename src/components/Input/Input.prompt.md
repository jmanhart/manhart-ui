<!-- GENERATED from Input.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Input` component from manhart-ui (already installed in this project).

The shared text-field primitive — a single-line `<input>` with a token-driven border, background and focus treatment ported from manhart.io's form fields. A thin wrapper over the native element: every `<input>` attribute passes through, plus `size` and an `invalid` flag. Put it in a `FormGroup` with a `Label`; the group renders the hint / error below it.

Import:
```tsx
import { Input } from "manhart-ui";
```

Props:

`InputProps` extends `InputHTMLAttributes<HTMLInputElement>` (minus the native
numeric `size`), so every native input prop (`value`, `onChange`,
`placeholder`, `disabled`, `readOnly`, `required`, `name`, `type`, `min`,
`max`, `pattern`, `ref`…) passes straight through. Additions:

| Prop | Type | Default | Description |
|---|---|---|---|
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | 40 / 52 / 64px tall (14 / 16 / 18px type). Matches `Select` and `Textarea` at the same size. |
| `invalid` | `boolean` | `false` | Red border + faint red tint; sets `aria-invalid`. Automatic inside a `FormGroup` with `error`. |
| `type` | `string` | `"text"` | Native input type. Defaulted to `"text"`. |
| `className` | `string` | — | Extra class on the input for parent overrides. |

Example:
```tsx
import { FormGroup, Label, Input } from "manhart-ui";

interface EmailFieldProps { value: string; onChange: (value: string) => void; error?: string }

function EmailField({ value, onChange, error }: EmailFieldProps) {
  return (
    <FormGroup hint="We never share it." error={error}>
      <Label htmlFor="email" required>Email</Label>
      <Input
        id="email"
        type="email"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="you@example.com"
      />
    </FormGroup>
  );
}
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- Controlled inputs (`value` + `onChange`) → **`"use client"`** in Next.js RSC.
- Show errors with **`<FormGroup error="…">`**, not your own `<p>` — the group places it under the field, turns the field red, and wires `aria-describedby`.
- **`invalid` / `error` are visual + ARIA only** — they don't block submission or validate. Drive them from your own validation state.
- `size` is the visual size (`"small" | "medium" | "large"`), not the native character-width attribute.
- Use the same `size` on every field in a form; mixing sizes in one form looks broken.
- *Filled* styling keys off `:placeholder-shown`, so the "has content" border only shows when a `placeholder` is present.
