---
name: Input
category: Forms
status: stable
since: 0.1.0
import: 'import { Input } from "manhart-ui";'
exports: [Input, InputSize]
related: [Textarea, Select, Label, FormGroup]
---

# Input

> The shared text-field primitive — a single-line `<input>` with a token-driven
> border, background and focus treatment ported from manhart.io's form fields.
> A thin wrapper over the native element: every `<input>` attribute passes
> through, plus `size` and an `invalid` flag. Put it in a `FormGroup` with a
> `Label`; the group renders the hint / error below it.

## When to use

- Any single-line text entry — name, email, URL, number, password, date.
- As the field inside a labelled form row — pair with **`Label`** and wrap in
  **`FormGroup`**.
- When you want the ecosystem's field look (border, hover, focus, error) with
  zero styling work.

## When not to use

- Multi-line text → use **`Textarea`**.
- A search field with typeahead / suggestions → use **`SearchBar`**.
- Picking from a fixed set of options → use **`Select`** or **`Dropdown`**.
- A checkbox, radio or toggle → use **`Checkbox`**, **`Radio`** or **`Switch`**.

## Import

```tsx
import { Input } from "manhart-ui";
```

## Props — `InputProps`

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

## Behavior

- **Uncontrolled or controlled** — it's a native `<input>`. Pass `value` +
  `onChange` (a normal React change event) to control it, or `defaultValue`.
- **Full width:** the field is `width: 100%` — size it via its container.
- **Inside a `FormGroup`** it picks up the group's state: `error` makes it
  invalid, and the hint / error message id is merged into its
  `aria-describedby`.
- **State styling** is pure CSS:
  - *Filled* — a field with content (`:not(:placeholder-shown)`) darkens its
    border to `--surface300`.
  - *Hover* — same darker border (when not disabled).
  - *Focus* — border goes to `--text-primary` with a soft shadow; no outline ring.
  - *Disabled* — dimmed surface, `not-allowed` cursor, reduced opacity.
  - *Invalid* — red border + faint red tint; wins over filled / hover.

## Accessibility

- Invalid sets `aria-invalid` (omitted, not `"false"`, when valid).
- **Associate a label:** `Label htmlFor` → input `id`, or an `aria-label`. The
  component does not render its own label.
- Use `FormGroup`'s `hint` / `error` for help and error text — it wires
  `aria-describedby` for you. Don't hand-roll an error `<p>`.
- Focus is always visible (border + shadow), so the removed native outline
  doesn't cost keyboard users.

## Theming

Token-driven — adapts across light/dark/orange/metal.

| Part | Token |
|---|---|
| Padding | `--space-2`/`--space-3` (small), `--space-3`/`--space-4` (medium), `--space-4`/`--space-5` (large) |
| Border (`--border-width-thick`, 2px) | `--divider` |
| Radius | `--radius-md` |
| Background | `--surface000` |
| Text | `--text-primary` |
| Placeholder | `--text-secondary` (0.7 opacity) |
| Filled / hover border | `--surface300` |
| Focus border | `--text-primary` + soft shadow |
| Disabled surface | `--surface100`, text `--text-secondary` |
| Invalid border | `--red100` + faint red tint |

Change the look via tokens, never by overriding `.mui-*` classes.

## Composition

- **A labelled row:** `<FormGroup>` stacks **`Label`** + `Input` + the hint /
  error message with consistent spacing. This is the standard pattern.
- **`Textarea`** and **`Select`** share the border, focus, invalid and size
  scale, so mixed fields sit together without drift — use the same `size` on
  every field in a form.

## Gotchas

- Controlled inputs (`value` + `onChange`) → **`"use client"`** in Next.js RSC.
- Show errors with **`<FormGroup error="…">`**, not your own `<p>` — the group places it under the field, turns the field red, and wires `aria-describedby`.
- **`invalid` / `error` are visual + ARIA only** — they don't block submission or validate. Drive them from your own validation state.
- `size` is the visual size (`"small" | "medium" | "large"`), not the native character-width attribute.
- Use the same `size` on every field in a form; mixing sizes in one form looks broken.
- *Filled* styling keys off `:placeholder-shown`, so the "has content" border only shows when a `placeholder` is present.

## Example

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
