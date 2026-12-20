<!-- GENERATED from Progress.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Progress` component from manhart-ui (already installed in this project).

A slim meter: a pill track with a fill whose width is `value / max` as a percentage. `value` is clamped to `0…max`. Omit `value` for an indeterminate bar — a segment sweeps the track. No built-in text.

Import:
```tsx
import { Progress } from "manhart-ui";
```

Props:

Extends `HTMLAttributes<HTMLDivElement>`; extra props (`id`, `style`,
`aria-*`, …) go to the outer `role="progressbar"` `<div>` and are spread last,
so they can override the ARIA attributes below.

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `number` | — | Current amount, clamped to `[0, max]`. Omit (or `undefined`) for indeterminate. |
| `max` | `number` | `100` | Upper bound. `max <= 0` renders an empty fill. Ignored when indeterminate. |
| `label` | `string` | — | Becomes `aria-label`. |
| `className` | `string` | `""` | Appended to `mui-progress`. |

Example:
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

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- There's no `indeterminate` prop — omit `value`. `value={0}` is a determinate, empty bar.
- `value` is in units of `max`, not a percentage unless `max` is 100.
- No visible label; `label` is screen-reader only.
- Size/color via tokens only; don't override `.mui-progress*` classes.
