---
name: Switch
category: Forms
status: stable
since: 0.1.0
import: 'import { Switch } from "manhart-ui";'
exports: [Switch, SwitchSize]
related: [Checkbox, ThemeToggle]
---

# Switch

> An on/off toggle with its own label. A chunky rounded-rect track holds an
> inset knob that shows × when off and ✓ when on; on, the track fills with the
> accent. Built on a native checkbox with `role="switch"`.

## When to use

- A setting that takes effect immediately (notifications, dark mode,
  auto-save).

## When not to use

- A choice that's only applied when a form is submitted → **`Checkbox`**.
- More than two states → **`RadioGroup`** / **`SegmentedControl`**.

## Import

```tsx
import { Switch } from "manhart-ui";
```

## Props — `SwitchProps`

Extends `InputHTMLAttributes<HTMLInputElement>` (minus `type` and native
`size`): `checked`, `defaultChecked`, `onChange`, `disabled`, `name`…

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `ReactNode` | — | Text beside the toggle (whole row clickable). |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Knob 16 / 22 / 28px; track 40×24 / 52×30 / 64×36. |

## Behavior

- `onChange` is a native change event — read `e.target.checked`.
- Knob slides 0.18s; glyph and colours cross-fade.

## Accessibility

- `role="switch"` on a real checkbox: Space toggles, announced as on/off.
- Always give it a `label` (or `aria-label`).

## Theming

Track `--knob-track` (falls back to `--surface200`) + `--divider`, on `--link`;
knob `--knob-surface` (falls back to `--surface000`), `--divider` border,
`--knob-shadow` (falls back to `--shadow-100`); glyph `--text-secondary` off,
`--link` on (orange: `--inverse`). Track `--radius-md`, knob `--radius-sm`.
Dark and metal set the `--knob-*` tokens so the knob is lighter than its track
and stands out; light and orange use the fallbacks. Slider shares these tokens.

## Composition

- Settings lists: one `Switch` per row, same `size`.
- Knob size equals the `Checkbox` box at the same `size`.

## Gotchas

- `onChange` is an event: `onChange={(e) => setOn(e.target.checked)}`.
- Use `label`, not a separate `Label`, for the toggle's text.

## Example

```tsx
import { Switch } from "manhart-ui";

<Switch
  label="Email me product updates"
  checked={notify}
  onChange={(e) => setNotify(e.target.checked)}
/>
```
