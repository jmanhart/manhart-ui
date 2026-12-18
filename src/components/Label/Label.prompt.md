<!-- GENERATED from Label.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Label` component from manhart-ui (already installed in this project).

The form-field title — a native `<label>` in the secondary text colour, with an optional required asterisk. Goes first inside a `FormGroup`, above the field.

Import:
```tsx
import { Label } from "manhart-ui";
```

Props:

Extends `LabelHTMLAttributes<HTMLLabelElement>` (`htmlFor`, `id`, …).

| Prop | Type | Default | Description |
|---|---|---|---|
| `required` | `boolean` | `false` | Appends a red ` *`. Visual only. |

Example:
```tsx
import { FormGroup, Label, Input } from "manhart-ui";

<FormGroup>
  <Label htmlFor="name" required>Name</Label>
  <Input id="name" />
</FormGroup>
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- Always pair `htmlFor` with the field's `id`, or the field has no accessible name.
- `required` only draws the asterisk; validate the field yourself and show the message with `<FormGroup error>` (no native `required` on inputs).
