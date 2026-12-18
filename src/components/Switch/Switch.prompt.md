<!-- GENERATED from Switch.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Switch` component from manhart-ui (already installed in this project).

An on/off toggle with its own label. A chunky rounded-rect track holds an inset knob that shows × when off and ✓ when on; on, the track fills with the accent. Built on a native checkbox with `role="switch"`.

Import:
```tsx
import { Switch } from "manhart-ui";
```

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
