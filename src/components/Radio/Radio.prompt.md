<!-- GENERATED from Radio.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Radio` component from manhart-ui (already installed in this project).

One choice from a small, always-visible set. `RadioGroup` owns the `name`, the selected value and the `size`, and hands them to each `Radio` child. Selected dots fill with the accent and show the `Switch`'s inset knob.

Import:
```tsx
import { Radio, RadioGroup } from "manhart-ui";
```

Props:

`RadioGroupProps`:

| Prop | Type | Default | Description |
|---|---|---|---|
| `name` | `string` | — | Shared input name (required). |
| `value` | `string` | — | Controlled selected value. |
| `defaultValue` | `string` | — | Uncontrolled initial value. |
| `onChange` | `(value: string) => void` | — | Fires with the picked value. |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Dot 16 / 22 / 28px for every child. |
| `invalid` | `boolean` | `false` | `aria-invalid` + red dots; automatic inside a `FormGroup` with `error`. |
| …div attributes | | | `aria-label`, `aria-labelledby`, `id`, `className`… go on the group. |

`RadioProps` (extends input attributes minus `type` / native `size`):

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `string` | — | This option's value. |
| `label` | `ReactNode` | — | Text beside the dot. |
| `size` | `"small" \| "medium" \| "large"` | group's | Overrides the group size. |

Example:
```tsx
import { FormGroup, Label, Radio, RadioGroup } from "manhart-ui";

<FormGroup>
  <Label id="plan-label">Plan</Label>
  <RadioGroup name="plan" aria-labelledby="plan-label" value={plan} onChange={setPlan}>
    <Radio value="free" label="Free" />
    <Radio value="pro" label="Pro" />
    <Radio value="team" label="Team" />
  </RadioGroup>
</FormGroup>
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- `RadioGroup.onChange` gets the value string (`onChange={setPlan}`); a standalone `Radio`'s `onChange` is a native event.
- Give every `Radio` in a group a `value`; don't pass `name` or `checked` to them.
- Label the group with `aria-labelledby` pointing at a `Label`'s `id`, not `Label htmlFor`.
