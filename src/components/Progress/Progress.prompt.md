<!-- GENERATED from Progress.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Progress` component from manhart-ui (already installed in this project).

A slim determinate meter: a pill track with a fill whose width is `value / max` as a percentage. `value` is clamped to `0…max`. No indeterminate mode, no built-in text.

Import:
```tsx
import { Progress } from "manhart-ui";
```

Example:
```tsx
import { Progress } from "manhart-ui";

<div>
  <p>Step {step} of 5</p>
  <Progress value={step} max={5} label="Onboarding progress" />
</div>
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- No `indeterminate` prop; omitting `value` is a type error, not a spinner.
- `value` is in units of `max`, not a percentage unless `max` is 100.
- No visible label; `label` is screen-reader only.
- Size/color via tokens only; don't override `.mui-progress*` classes.
