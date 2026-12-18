---
name: Textarea
category: Forms
status: stable
since: 0.1.0
import: 'import { Textarea } from "manhart-ui";'
exports: [Textarea, TextareaSize]
related: [Input, Label, FormGroup]
---

# Textarea

> The multi-line sibling of `Input` — a native `<textarea>` with the same
> border, focus, invalid and size treatment, so the two sit together in a form
> without drift. Every `<textarea>` attribute passes through.

## When to use

- Free-form multi-line text — bio, message, notes, description.

## When not to use

- One line of text → **`Input`**.
- Rich text / markdown editing → this is a plain textarea; bring an editor.

## Import

```tsx
import { Textarea } from "manhart-ui";
```

## Props — `TextareaProps`

Extends `TextareaHTMLAttributes<HTMLTextAreaElement>` — `value`, `onChange`,
`placeholder`, `maxLength`, `name`, `ref`… pass through.

| Prop | Type | Default | Description |
|---|---|---|---|
| `rows` | `number` | `3` | Visible text rows (initial height). |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Padding + type matching `Input` at the same size. |
| `invalid` | `boolean` | `false` | Red border + tint; sets `aria-invalid`. Automatic inside a `FormGroup` with `error`. |

## Behavior

- Native element: controlled (`value` + `onChange` event) or uncontrolled.
- `width: 100%`; resizable vertically only.
- Inside a `FormGroup` it picks up `error` (invalid) and the message's
  `aria-describedby`, exactly like `Input`.

## Accessibility

- Pair with `Label htmlFor` → `id`. Use `FormGroup` `hint` / `error` for help
  and error text.

## Theming

Identical tokens to `Input` (2px `--divider` border, `--radius-md`,
`--surface000`, `--text-primary` focus border, `--red100` invalid).

## Composition

- `FormGroup` > `Label` + `Textarea`, with `hint` for a character limit or
  guidance.

## Gotchas

- Height comes from `rows` (plus user resize), not `size` — `size` only sets padding and type.
- Show errors with `<FormGroup error="…">`, not a hand-rolled message.
- Controlled usage → `"use client"` in Next.js RSC.

## Example

```tsx
import { FormGroup, Label, Textarea } from "manhart-ui";

<FormGroup hint="A sentence or two.">
  <Label htmlFor="bio">Bio</Label>
  <Textarea id="bio" rows={4} value={bio} onChange={(e) => setBio(e.target.value)} />
</FormGroup>
```
