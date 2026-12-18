---
name: Checkbox
category: Forms
status: stable
since: 0.1.0
import: 'import { Checkbox } from "manhart-ui";'
exports: [Checkbox, CheckboxSize]
related: [Switch, Radio, FormGroup]
---

# Checkbox

> A boolean (or mixed) choice with its own label. A visually hidden native
> `<input type="checkbox">` drives a token-styled box: filled with the accent
> and a tick when checked. Box size matches the `Switch` knob, so the two
> line up.

## When to use

- Agreeing / opting in as part of a form you submit ("I agree to the terms").
- Multi-select lists (several independent checkboxes).

## When not to use

- A setting that applies immediately → **`Switch`**.
- One choice from a set → **`RadioGroup`**.

## Import

```tsx
import { Checkbox } from "manhart-ui";
```

## Props — `CheckboxProps`

Extends `InputHTMLAttributes<HTMLInputElement>` (minus `type` and native
`size`): `checked`, `defaultChecked`, `onChange`, `disabled`, `required`,
`name`, `value`… pass to the input.

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `ReactNode` | — | Text beside the box (the whole row is clickable). |
| `indeterminate` | `boolean` | `false` | Mixed state — shows a dash. |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Box 16 / 22 / 28px. |
| `invalid` | `boolean` | `false` | Red box + `aria-invalid`; automatic inside a `FormGroup` with `error`. |

## Behavior

- Native checkbox semantics: `onChange` is a normal change event —
  read `e.target.checked`.
- Off: `--surface200` well with a `--divider` border. On / mixed: `--link`
  fill with a tick / dash.

## Accessibility

- Real `<input type="checkbox">` inside a `<label>` — keyboard, form submit,
  `required` validation all native.
- Focus ring on the box for keyboard focus.

## Theming

Box `--surface200` + `--divider`; checked `--link`; tick `--surface000`;
radius `--radius-md` (`--radius-sm` at small).

## Composition

- Stack several in a column for a multi-select.
- Use the same `size` as the `Switch` / `Radio` next to it.

## Gotchas

- Use the `label` prop for its text, not a `Label`.
- To show a "must accept" error, wrap it in `<FormGroup error="…">` — the box turns red and the message is wired to it. With your own validation, put `noValidate` on the form instead of relying on native `required`.
- `onChange` is an event: `onChange={(e) => setTerms(e.target.checked)}`.
- `indeterminate` is visual; it doesn't change `checked`.

## Example

```tsx
import { Checkbox, FormGroup } from "manhart-ui";

<FormGroup error={submitted && !terms ? "You must accept the terms." : undefined}>
  <Checkbox
    label="I agree to the terms"
    checked={terms}
    onChange={(e) => setTerms(e.target.checked)}
  />
</FormGroup>
```
