<!-- GENERATED from Radio.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Radio` component from manhart-ui (already installed in this project).

One choice from a small, always-visible set. `RadioGroup` owns the `name`, the selected value and the `size`, and hands them to each `Radio` child. Selected dots fill with the accent and show the `Switch`'s inset knob.

Import:
```tsx
import { Radio, RadioGroup } from "manhart-ui";
```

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
