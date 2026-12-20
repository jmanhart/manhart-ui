<!-- GENERATED from Slider.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Slider` component from manhart-ui (already installed in this project).

Pick a number in a range by dragging a knob, clicking the track or using the keyboard. The knob is the Switch knob (same size, border, radius, shadow) with a ||| grip; the track and fill use the Switch's off / on colours, so it follows every theme. Each knob is a `<button role="slider">`.

Import:
```tsx
import { Slider } from "manhart-ui";
```

Props:

Other `ButtonHTMLAttributes` (`id`, `aria-label`, `aria-labelledby`,
`aria-valuetext`, `onBlur`, `onFocus`…) land on the knob, the focusable
`role="slider"` element. `className` / `style` go on the outer wrapper.

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `number` | — | Controlled value. Pair with `onChange`. |
| `defaultValue` | `number` | `min` | Uncontrolled starting value. |
| `onChange` | `(value: number) => void` | — | New value on drag, track click and keys. **A number, not an event.** |
| `min` | `number` | `0` | Lowest value. |
| `max` | `number` | `100` | Highest value. |
| `step` | `number` | `1` | Increment the value snaps to. Decimals work (`0.05`). |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Knob 16 / 22 / 28px — same as Switch knob and Checkbox box. |
| `name` | `string` | — | Submits the value in a native form (hidden input). |
| `invalid` | `boolean` | `false` | Red track border + fill, `aria-invalid`. Also set by a `FormGroup` `error`. |
| `disabled` | `boolean` | `false` | Dims to 50% and ignores pointer + keys. |

Example:
```tsx
"use client";
import { useState } from "react";
import { FormGroup, Label, Slider } from "manhart-ui";

function VolumeField() {
  const [volume, setVolume] = useState(40);
  return (
    <FormGroup>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <Label htmlFor="volume">Volume</Label>
        <span>{volume}%</span>
      </div>
      <Slider id="volume" value={volume} onChange={setVolume} aria-valuetext={`${volume}%`} />
    </FormGroup>
  );
}
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- `onChange` gets a **number**: `onChange={setVolume}`, not `onChange={(e) => setVolume(e.target.value)}`.
- Controlled without `onChange` = frozen knob.
- Interactive → **`"use client"`** in Next.js RSC.
- `status: beta`: single value only for now. Multiple knobs (ranges), marked stops and an axis are planned; the single-value API above won't change.
