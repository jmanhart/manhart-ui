---
name: Radio
category: Forms
status: stable
since: 0.1.0
import: 'import { Radio, RadioGroup } from "manhart-ui";'
exports: [Radio, RadioGroup, RadioSize]
related: [Select, SegmentedControl, Checkbox, FormGroup]
---

# Radio

> One choice from a small, always-visible set. `RadioGroup` owns the `name`,
> the selected value and the `size`, and hands them to each `Radio` child.
> Selected dots fill with the accent and show the `Switch`'s inset knob.

## When to use

- 2–5 mutually exclusive options the user should see at once (plan, shipping).

## When not to use

- Many options → **`Select`**.
- A compact view / filter toggle → **`SegmentedControl`**.
- Independent yes/no choices → **`Checkbox`**.

## Import

```tsx
import { Radio, RadioGroup } from "manhart-ui";
```

## Props

`RadioGroupProps`:

| Prop | Type | Default | Description |
|---|---|---|---|
| `name` | `string` | — | Shared input name (required). |
| `value` | `string` | — | Controlled selected value. |
| `defaultValue` | `string` | — | Uncontrolled initial value. |
| `onChange` | `(value: string) => void` | — | Fires with the picked value. |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Dot 16 / 22 / 28px for every child. |

`RadioProps` (extends input attributes minus `type` / native `size`):

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `string` | — | This option's value. |
| `label` | `ReactNode` | — | Text beside the dot. |
| `size` | `"small" \| "medium" \| "large"` | group's | Overrides the group size. |

## Behavior

- Inside a `RadioGroup`, a `Radio`'s `name`, `checked` and `onChange` are
  wired for you; don't set them.
- Group lays children out in a column with 8px gaps.
- Standalone `Radio` behaves as a plain native radio.

## Accessibility

- Native radios in a `role="radiogroup"`: arrow keys move the selection.
- Label the group: put a `Label` above it inside a `FormGroup`, or pass
  `aria-label` / `aria-labelledby` on the `RadioGroup`'s wrapper.

## Theming

Dot `--surface200` + `--divider`; selected `--link` fill with a
`--surface000` knob (`--divider` border, `--shadow-100`).

## Composition

```tsx
<FormGroup>
  <Label>Plan</Label>
  <RadioGroup name="plan" value={plan} onChange={setPlan}>…</RadioGroup>
</FormGroup>
```

## Gotchas

- `RadioGroup.onChange` gets the value string (`onChange={setPlan}`); a standalone `Radio`'s `onChange` is a native event.
- Give every `Radio` in a group a `value`; don't pass `name` or `checked` to them.
- `RadioGroup` doesn't accept `aria-*` props directly; label it with a `Label` in a `FormGroup`.

## Example

```tsx
import { FormGroup, Label, Radio, RadioGroup } from "manhart-ui";

<FormGroup>
  <Label>Plan</Label>
  <RadioGroup name="plan" value={plan} onChange={setPlan}>
    <Radio value="free" label="Free" />
    <Radio value="pro" label="Pro" />
    <Radio value="team" label="Team" />
  </RadioGroup>
</FormGroup>
```
