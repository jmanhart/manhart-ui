---
name: Slider
category: Forms
status: beta
since: 0.44.0
import: 'import { Slider } from "manhart-ui";'
exports: [Slider, SliderProps, SliderSize]
related: [Switch, FormGroup, Label, Input]
---

# Slider

> Pick a number in a range by dragging a knob, clicking the track or using the
> keyboard. The knob is the Switch knob (same size, border, radius, shadow)
> with a ||| grip; the track and fill use the Switch's off / on colours, so it
> follows every theme. Each knob is a `<button role="slider">`.

## When to use

- A value where the rough position matters more than the exact number:
  volume, opacity, quality, a budget cap.
- A bounded range with a sensible step (0–100, 0–1 in 0.05s, $0–$1000 in 50s).

## When not to use

- An exact number someone will type (a price, a quantity) → **`Input`**
  `type="number"`.
- On / off → **`Switch`**. One of a few named options → **`SegmentedControl`**
  or **`RadioGroup`**.

## Import

```tsx
import { Slider } from "manhart-ui";
```

## Props — `SliderProps`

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

## Behavior

- **Pointer:** press anywhere on the control (full knob height, not just the
  thin bar) to jump there and keep dragging; the pointer is captured, so the
  drag continues outside the track. Values clamp to `min` / `max`.
- **Keyboard** (knob focused): ← / ↓ one `step` down, → / ↑ one up,
  Page Down / Page Up a tenth of the range, Home / End to `min` / `max`.
- Every change is snapped to `step` and clamped, then sent to `onChange` only
  if it differs from the current value.
- The fill runs from the start to the knob's centre. The knob travels half a
  knob in from each end, so it never overhangs the track.
- Full width of its container (min 8rem). Put it in a sized wrapper to limit it.

## Accessibility

- The knob is a `<button role="slider">` with `aria-valuemin` / `max` / `now`
  and `aria-orientation="horizontal"`, so `<Label htmlFor={id}>` names it.
  Without a visible label pass `aria-label`.
- When the raw number isn't meaningful, pass `aria-valuetext` (`"65%"`,
  `"$300"`).
- Inside a `FormGroup`, its hint / error is linked via `aria-describedby` and
  an error sets `aria-invalid`.
- Focus ring: 2px `--link` outline on the knob; the grip turns `--link` while
  focused or dragged.

## Theming

| Part | Token |
|---|---|
| Track | `--knob-track` (falls back to `--surface200`), border `--divider` (`--border-width`), `--radius-sm` |
| Fill | `--link` (error: `--red100`) |
| Knob | `--knob-surface` (falls back to `--surface000`), border `--divider` (hover `--knob-border-hover`, else `--surface400`), `--radius-sm`, `--knob-shadow` (else `--shadow-100`) |
| Grip | `--text-secondary`; focused / dragging `--link` (orange theme: `--inverse`) |
| Focus ring | `--link` |

Dark and metal set the `--knob-*` tokens so the knob is lighter than its track
and casts a deeper shadow (it stands out on a dark page); light and orange use
the fallbacks. Switch shares the same tokens.

Change the look by changing tokens — never by overriding `.mui-*` classes.

## Composition

- Label + value readout: put the `Label` and the formatted value in a row above
  the Slider; the Slider doesn't render its own number.
- Works inside `Modal` bodies and `Card`s; it has no popup to clip.

## Gotchas

- `onChange` gets a **number**: `onChange={setVolume}`, not
  `onChange={(e) => setVolume(e.target.value)}`.
- Controlled without `onChange` = frozen knob.
- Interactive → **`"use client"`** in Next.js RSC.
- `status: beta`: single value only for now. Multiple knobs (ranges), marked
  stops and an axis are planned; the single-value API above won't change.

## Example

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
