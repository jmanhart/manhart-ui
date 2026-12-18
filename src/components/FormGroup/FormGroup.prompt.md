<!-- GENERATED from FormGroup.md — do not edit. Run `pnpm build:prompts`. -->

Use the `FormGroup` component from manhart-ui (already installed in this project).

The labelled form row. Stacks a `Label`, one field, and an optional hint or error message under the field, with fixed spacing. Passing `error` turns the field red and wires the message to it via `aria-describedby` — no extra props on the field.

Import:
```tsx
import { FormGroup } from "manhart-ui";
```

Props:

Extends `HTMLAttributes<HTMLDivElement>`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `hint` | `ReactNode` | — | Helper text under the field. |
| `error` | `ReactNode` | — | Error text under the field; replaces `hint` and marks the field invalid. |

Example:
```tsx
import { FormGroup, Label, Input } from "manhart-ui";

<FormGroup hint="Letters, numbers and dashes." error={usernameTaken ? "That username is taken." : undefined}>
  <Label htmlFor="username" required>Username</Label>
  <Input id="username" value={username} onChange={(e) => setUsername(e.target.value)} />
</FormGroup>
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- Pass error text via `error`; don't render your own error element and don't also set `invalid` on the field.
- Exactly one field per `FormGroup`; with two, both get marked invalid and described by the same message.
- Keep `error` `undefined` when valid — an empty string still counts as an error.
- Put `noValidate` on the `<form>` when you validate yourself; otherwise the browser's `required` / `type="email"` popups block submit before your `error`s render.
- Works around `Checkbox` and `RadioGroup` too: `error` marks them invalid and describes them.
