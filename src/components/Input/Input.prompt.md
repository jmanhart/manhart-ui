<!-- GENERATED from Input.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Input` component from manhart-ui (already installed in this project).

The shared text-field primitive — a single-line `<input>` with a token-driven border, background and focus treatment ported from manhart.io's form fields. A thin wrapper over the native element: every `<input>` attribute passes through, plus an `invalid` flag for validation state.

Import:
```tsx
import { Input } from "manhart-ui";
```

Example:
```tsx
import { FormGroup, Label, Input } from "manhart-ui";

function EmailField({ value, onChange, error }: EmailFieldProps) {
  return (
    <FormGroup>
      <Label htmlFor="email">Email</Label>
      <Input
        id="email"
        type="email"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        invalid={Boolean(error)}
        aria-describedby={error ? "email-error" : undefined}
        placeholder="you@example.com"
      />
      {error && <p id="email-error" className="field-error">{error}</p>}
    </FormGroup>
  );
}
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- Controlled inputs (`value` + `onChange`) → **`"use client"`** in Next.js RSC.
- **`invalid` is visual + `aria-invalid` only** — it does not block submission or validate anything. Drive it from your own validation state.
- *Filled* styling keys off `:placeholder-shown`, so the "has content" border only shows when a `placeholder` is present. Supply one for the effect.
- Focus uses a shadow, not an `outline` — a custom `box-shadow` in `className` will fight the focus ring.
- It renders a bare `<input>` with no label — pair with **`Label`** / **`FormGroup`** for an accessible field.
