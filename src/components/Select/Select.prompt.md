<!-- GENERATED from Select.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Select` component from manhart-ui (already installed in this project).

The single-choice form field. A field that looks exactly like `Input` opens a token-styled listbox (not the OS menu). `onChange` receives the **value string**, not an event. Keyboard and screen-reader behavior follow the ARIA select-only combobox pattern.

Import:
```tsx
import { Select } from "manhart-ui";
```

Props:

Other props (`id`, `disabled`, `aria-*`, `onBlur`, …) go to the trigger
`<button>`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `options` | `SelectOption[]` | — | `{ value: string; label: string; disabled?: boolean }[]`. |
| `value` | `string` | — | Controlled value. Use `""` for "nothing selected". |
| `defaultValue` | `string` | — | Uncontrolled initial value. |
| `onChange` | `(value: string) => void` | — | Fires with the picked option's `value` (only when it changes). |
| `placeholder` | `string` | — | Shown (dimmed) while no option matches `value`. |
| `name` | `string` | — | Submits the value with a `<form>` via a hidden input. |
| `required` | `boolean` | — | Sets `aria-required`. Does **not** block native form submit. |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | 40 / 52 / 64px, matching `Input`. |
| `invalid` | `boolean` | `false` | Red border; automatic inside a `FormGroup` with `error`. |

Example:
```tsx
import { FormGroup, Label, Select } from "manhart-ui";

const [role, setRole] = useState("");

<FormGroup error={submitted && !role ? "Pick a role." : undefined}>
  <Label htmlFor="role" required>Role</Label>
  <Select
    id="role"
    name="role"
    placeholder="Select a role"
    value={role}
    onChange={setRole}
    options={[
      { value: "design", label: "Design" },
      { value: "eng", label: "Engineering" },
    ]}
  />
</FormGroup>
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- `onChange` gets the value string: `onChange={setRole}` — NOT `(e) => setRole(e.target.value)`.
- There are no `<option>` children; pass `options={[{ value, label }]}`.
- `required` is ARIA only; validate yourself and show the message with `<FormGroup error>`.
- The menu is absolutely positioned; an ancestor with `overflow: hidden` will clip it.
- Controlled usage → `"use client"` in Next.js RSC.
