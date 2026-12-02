---
name: Input
category: Forms
status: stable
since: 0.1.0
import: 'import { Input } from "manhart-ui";'
exports: [Input]
related: [Textarea, Label, FormGroup]
---

# Input

> The shared text-field primitive — a single-line `<input>` with a token-driven
> border, background and focus treatment ported from manhart.io's form fields.
> A thin wrapper over the native element: every `<input>` attribute passes
> through, plus an `invalid` flag for validation state.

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

`InputProps` extends `InputHTMLAttributes<HTMLInputElement>`, so every native
input prop (`value`, `onChange`, `placeholder`, `disabled`, `readOnly`,
`required`, `name`, `type`, `min`, `max`, `pattern`, `ref`…) passes straight
through. The only addition:

| Prop | Type | Default | Description |
|---|---|---|---|
| `invalid` | `boolean` | `false` | Visual validation state — red border + faint red tint. Also sets `aria-invalid`. |
| `type` | `string` | `"text"` | Native input type. Defaulted to `"text"`. |
| `className` | `string` | — | Extra class on the input for parent overrides. |

## Behavior

- **Uncontrolled or controlled** — it's a native `<input>`. Pass `value` +
  `onChange` to control it, or `defaultValue` to leave it uncontrolled.
- **Full width:** the field is `width: 100%` — size it via its container.
- **State styling** is pure CSS:
  - *Filled* — a field with content (`:not(:placeholder-shown)`) darkens its
    border to `--surface300`.
  - *Hover* — same darker border (when not disabled).
  - *Focus* — border goes to `--text-primary` with a soft shadow; no outline ring.
  - *Disabled* — dimmed surface, `not-allowed` cursor, reduced opacity.
  - *Invalid* — red border + faint red tint, independent of focus.

## Accessibility

- `invalid` sets `aria-invalid` on the element (and only then — it's omitted when
  `false`, not written as `"false"`).
- **Associate a label yourself:** wrap with **`Label`** (clickable `htmlFor`) or
  give the input an `aria-label`. The component does not render its own label.
- Error *text* isn't rendered here — add it in your layout and point the input at
  it with `aria-describedby`.
- Focus is always visible (border + shadow), so the removed native outline
  doesn't cost keyboard users.

## Theming

Token-driven — adapts across light/dark/orange/metal.

| Part | Token |
|---|---|
| Padding | `--space-3` / `--space-4` |
| Border (2px) | `--divider` |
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

- **A labelled row:** `<FormGroup>` stacks **`Label`** + `Input` (+ optional help
  / error text) with consistent spacing. This is the standard pattern.
- **`Label`** provides the `htmlFor` association and click target.
- **`Textarea`** is the multi-line sibling — same border / focus / invalid
  styling, so Input and Textarea sit together in a form without drift.
- Everything beyond the field itself (labels, errors, hints) lives in those
  surrounding parts, keeping `Input` a thin, reusable primitive.

## Gotchas

- Controlled inputs (`value` + `onChange`) → **`"use client"`** in Next.js RSC.
- **`invalid` is visual + `aria-invalid` only** — it does not block submission or
  validate anything. Drive it from your own validation state.
- *Filled* styling keys off `:placeholder-shown`, so the "has content" border
  only shows when a `placeholder` is present. Supply one for the effect.
- Focus uses a shadow, not an `outline` — a custom `box-shadow` in `className`
  will fight the focus ring.
- It renders a bare `<input>` with no label — pair with **`Label`** /
  **`FormGroup`** for an accessible field.

## Example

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
