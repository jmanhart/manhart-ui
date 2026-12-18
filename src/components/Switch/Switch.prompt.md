<!-- GENERATED from Switch.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Switch` component from manhart-ui (already installed in this project).

An on/off toggle with its own label. A chunky rounded-rect track holds an inset knob that shows × when off and ✓ when on; on, the track fills with the accent. Built on a native checkbox with `role="switch"`.

Import:
```tsx
import { Switch } from "manhart-ui";
```

Props:

Extends `InputHTMLAttributes<HTMLInputElement>` (minus `type` and native
`size`): `checked`, `defaultChecked`, `onChange`, `disabled`, `name`…

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `ReactNode` | — | Text beside the toggle (whole row clickable). |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Knob 16 / 22 / 28px; track 40×24 / 52×30 / 64×36. |

Example:
```tsx
import { Switch } from "manhart-ui";

<Switch
  label="Email me product updates"
  checked={notify}
  onChange={(e) => setNotify(e.target.checked)}
/>
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- `onChange` is an event: `onChange={(e) => setOn(e.target.checked)}`.
- Use `label`, not a separate `Label`, for the toggle's text.
