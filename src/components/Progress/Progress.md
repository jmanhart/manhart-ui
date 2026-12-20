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

> A slim meter: a pill track with a fill whose width is `value / max` as a
> percentage. `value` is clamped to `0…max`. Omit `value` for an
> indeterminate bar — a segment sweeps the track. No built-in text.

## When to use

- Known completion amount: upload %, onboarding step 3 of 5, quota used.
- Work of unknown length with no layout to reserve (e.g. "Connecting…") → omit `value`.

## When not to use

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
| `value` | `number` | — | Current amount, clamped to `[0, max]`. Omit (or `undefined`) for indeterminate. |
| `max` | `number` | `100` | Upper bound. `max <= 0` renders an empty fill. Ignored when indeterminate. |
| `label` | `string` | — | Becomes `aria-label`. |
| `className` | `string` | `""` | Appended to `mui-progress`. |

## Behavior

- Fill width = `clamp(value, 0, max) / max * 100%`; width animates over 0.3s.
- Indeterminate (no `value`): adds `mui-progress--indeterminate`; a 40%-wide segment sweeps left → right every 1.5s, looping. Under `prefers-reduced-motion: reduce` it stays centred and pulses its opacity instead.
- Switching between indeterminate and a `value` is just a prop change (e.g. start indeterminate, then report bytes).
- Track is full width of its container, `--space-2` tall.
- Purely presentational: no callbacks, no state.

## Accessibility

- `role="progressbar"` with `aria-valuemin={0}`, `aria-valuemax={max}`,
  `aria-valuenow={clamped value}`.
- Indeterminate: no `aria-value*` attributes, which is how ARIA marks a
  progressbar as indeterminate.
- Always pass `label` (or `aria-labelledby`); otherwise the bar is unnamed.

## Theming

Track `--surface200`, fill `--link`, height `--space-2`, `--radius-pill`.
Indeterminate loop `--duration-shimmer` / `--ease-in-out`; reduced-motion pulse
`--duration-spin`. Keyframes `mui-progress-sweep`, `mui-progress-pulse`.

## Composition

- Pair with visible text (e.g. "3 of 5") placed next to it yourself.

## Gotchas

- There's no `indeterminate` prop — omit `value`. `value={0}` is a determinate, empty bar.
- `value` is in units of `max`, not a percentage unless `max` is 100.
- No visible label; `label` is screen-reader only.
- Size/color via tokens only; don't override `.mui-progress*` classes.

## Example

```tsx
import { Progress } from "manhart-ui";

<>
  <div>
    <p>Step {step} of 5</p>
    <Progress value={step} max={5} label="Onboarding progress" />
  </div>

  {/* Unknown duration: omit value. */}
  <Progress label="Connecting" />
</>
```
