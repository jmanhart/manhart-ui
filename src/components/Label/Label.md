---
name: Label
category: Forms
status: stable
since: 0.1.0
import: 'import { Label } from "manhart-ui";'
exports: [Label]
related: [FormGroup, Input, Select, Textarea]
---

# Label

> The form-field title — a native `<label>` in the secondary text colour, with
> an optional required asterisk. Goes first inside a `FormGroup`, above the
> field.

## When to use

- The title above any `Input`, `Select` or `Textarea`.

## When not to use

- Beside a `Checkbox`, `Radio` or `Switch` — those take their own `label` prop.

## Import

```tsx
import { Label } from "manhart-ui";
```

## Props — `LabelProps`

Extends `LabelHTMLAttributes<HTMLLabelElement>` (`htmlFor`, `id`, …).

| Prop | Type | Default | Description |
|---|---|---|---|
| `required` | `boolean` | `false` | Appends a red ` *`. Visual only. |

## Behavior

- Inside a `FormGroup` its own margin is dropped; the group puts it 8px above
  the field. Standalone it keeps a 12px vertical margin.
- `htmlFor` makes the label clickable: it focuses an `Input` / `Textarea`, and
  opens a `Select`.

## Accessibility

- Always set `htmlFor` to the field's `id` — that's what names the field.
- `required` is visual; enforce it in your own validation (see FormGroup).

## Theming

`--text-secondary`, 0.875rem / 500 weight; asterisk `--red200`.

## Composition

- `FormGroup` > `Label` + field. One label per field.

## Gotchas

- Always pair `htmlFor` with the field's `id`, or the field has no accessible name.
- `required` only draws the asterisk; validate the field yourself and show the message with `<FormGroup error>` (no native `required` on inputs).

## Example

```tsx
import { FormGroup, Label, Input } from "manhart-ui";

<FormGroup>
  <Label htmlFor="name" required>Name</Label>
  <Input id="name" />
</FormGroup>
```
