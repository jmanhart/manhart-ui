---
name: FormGroup
category: Forms
status: stable
since: 0.1.0
import: 'import { FormGroup } from "manhart-ui";'
exports: [FormGroup]
related: [Label, Input, Select, Textarea]
---

# FormGroup

> The labelled form row. Stacks a `Label`, one field, and an optional hint or
> error message under the field, with fixed spacing. Passing `error` turns the
> field red and wires the message to it via `aria-describedby` — no extra
> props on the field.

## When to use

- Every `Input`, `Select` or `Textarea` in a form. It's the standard row.

## When not to use

- Plain `Checkbox` / `Switch` rows with nothing to report — they carry their
  own `label`; place them directly. Wrap one in a `FormGroup` when it needs a
  `hint` / `error` (e.g. "You must accept the terms").

## Import

```tsx
import { FormGroup } from "manhart-ui";
```

## Props — `FormGroupProps`

Extends `HTMLAttributes<HTMLDivElement>`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `hint` | `ReactNode` | — | Helper text under the field. |
| `error` | `ReactNode` | — | Error text under the field; replaces `hint` and marks the field invalid. |

## Behavior

- Layout: column, label → field 8px, field → message 4px, 16px bottom margin.
- `error` set → the `Input` / `Select` / `Textarea` inside renders invalid
  (red border, `aria-invalid`) without you passing `invalid`.
- The message gets an id that's merged into the field's `aria-describedby`
  (alongside any `aria-describedby` you pass yourself).
- `error={undefined}` / `null` → back to the hint (if any).

## Accessibility

- Screen readers read the hint / error with the field automatically.
- Still give the field a `Label htmlFor` / `id` pair.

## Theming

Hint `--text-secondary`, error `--red100`, 0.8125rem.

## Composition

```tsx
<FormGroup hint="…" error={errors.x}>
  <Label htmlFor="x">…</Label>
  <Input id="x" … />
</FormGroup>
```

One field per group — the hint/error wiring targets the fields inside it.

## Gotchas

- Pass error text via `error`; don't render your own error element and don't also set `invalid` on the field.
- Exactly one field per `FormGroup`; with two, both get marked invalid and described by the same message.
- Keep `error` `undefined` when valid — an empty string still counts as an error.
- Put `noValidate` on the `<form>` when you validate yourself; otherwise the browser's `required` / `type="email"` popups block submit before your `error`s render.
- Works around `Checkbox` and `RadioGroup` too: `error` marks them invalid and describes them.

## Example

```tsx
import { FormGroup, Label, Input } from "manhart-ui";

<FormGroup hint="Letters, numbers and dashes." error={usernameTaken ? "That username is taken." : undefined}>
  <Label htmlFor="username" required>Username</Label>
  <Input id="username" value={username} onChange={(e) => setUsername(e.target.value)} />
</FormGroup>
```
