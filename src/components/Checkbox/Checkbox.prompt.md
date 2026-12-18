<!-- GENERATED from Checkbox.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Checkbox` component from manhart-ui (already installed in this project).

A boolean (or mixed) choice with its own label. A visually hidden native `<input type="checkbox">` drives a token-styled box: filled with the accent and a tick when checked. Box size matches the `Switch` knob, so the two line up.

Import:
```tsx
import { Checkbox } from "manhart-ui";
```

Example:
```tsx
import { Checkbox, FormGroup } from "manhart-ui";

<FormGroup error={submitted && !terms ? "You must accept the terms." : undefined}>
  <Checkbox
    label="I agree to the terms"
    checked={terms}
    onChange={(e) => setTerms(e.target.checked)}
  />
</FormGroup>
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- Use the `label` prop for its text, not a `Label`.
- To show a "must accept" error, wrap it in `<FormGroup error="…">` — the box turns red and the message is wired to it. With your own validation, put `noValidate` on the form instead of relying on native `required`.
- `onChange` is an event: `onChange={(e) => setTerms(e.target.checked)}`.
- `indeterminate` is visual; it doesn't change `checked`.
