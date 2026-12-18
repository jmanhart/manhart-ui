---
name: Progress
category: Feedback
status: stable
since: 0.8.0
import: 'import { Progress } from "manhart-ui";'
exports: [Progress, ProgressProps]
related: [Skeleton, Spinner]
---

# Progress

> A slim determinate meter: a pill track with a fill whose width is
> `value / max` as a percentage. `value` is clamped to `0…max`. No
> indeterminate mode, no built-in text.

## When to use

- Known completion amount: upload %, onboarding step 3 of 5, quota used.

## When not to use

- Unknown duration → a spinner or **`Skeleton`**.
- Content placeholders while loading → **`Skeleton`**.

## Import

```tsx
import { Progress } from "manhart-ui";
```

## Props — `ProgressProps`

Extends `HTMLAttributes<HTMLDivElement>`; extra props (`id`, `style`,
`aria-*`, …) go to the outer `role="progressbar"` `<div>` and are spread last,
so they can override the ARIA attributes below.

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `number` | — | Required. Current amount, clamped to `[0, max]`. |
| `max` | `number` | `100` | Upper bound. `max <= 0` renders an empty fill. |
| `label` | `string` | — | Becomes `aria-label`. |
| `className` | `string` | `""` | Appended to `mui-progress`. |

## Behavior

- Fill width = `clamp(value, 0, max) / max * 100%`; width animates over 0.3s.
- Track is full width of its container, `--space-2` tall.
- Purely presentational: no callbacks, no state.

## Accessibility

- `role="progressbar"` with `aria-valuemin={0}`, `aria-valuemax={max}`,
  `aria-valuenow={clamped value}`.
- Always pass `label` (or `aria-labelledby`); otherwise the bar is unnamed.

## Theming

Track `--surface200`, fill `--link`, height `--space-2`, `--radius-pill`.

## Composition

- Pair with visible text (e.g. "3 of 5") placed next to it yourself.

## Gotchas

- No `indeterminate` prop; omitting `value` is a type error, not a spinner.
- `value` is in units of `max`, not a percentage unless `max` is 100.
- No visible label; `label` is screen-reader only.
- Size/color via tokens only; don't override `.mui-progress*` classes.

## Example

```tsx
import { Progress } from "manhart-ui";

<div>
  <p>Step {step} of 5</p>
  <Progress value={step} max={5} label="Onboarding progress" />
</div>
```
