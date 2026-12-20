---
name: Select
category: Forms
status: stable
since: 0.1.0
import: 'import { Select } from "manhart-ui";'
exports: [Select, SelectOption, SelectSize]
related: [Dropdown, Input, FormGroup, RadioGroup, SegmentedControl]
---

# Select

> The single-choice form field. A field that looks exactly like `Input` opens
> a token-styled listbox (not the OS menu). `onChange` receives the **value
> string**, not an event. Keyboard and screen-reader behavior follow the ARIA
> select-only combobox pattern.

## When to use

- Picking one value from a list inside a form (role, country, plan…).

## When not to use

- 2–4 options always visible → **`RadioGroup`** or **`SegmentedControl`**.
- An action / sort menu off a compact button → **`Dropdown`**.
- Free text with suggestions → **`SearchBar`**.

## Import

```tsx
import { Select } from "manhart-ui";
```

## Props — `SelectProps`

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

## Behavior

- Click / Enter / Space / ↓ / ↑ opens; the selected option is highlighted.
- Open: ↓ ↑ move, Home / End jump, typing jumps by label, Enter / Space pick,
  Escape / Tab / outside click close. Closed: typing a letter picks the next
  match directly.
- Focus stays on the trigger the whole time (`aria-activedescendant`).
- Menu: full field width, 8px below, max 16rem tall then scrolls; selected
  option shows a check.
- A `value` that isn't in `options` shows the placeholder.

- **Opens upward when needed.** On open the menu measures the space below the
  trigger, inside the viewport and any scrolling or clipping parent (a Modal
  body, a scroll pane). If it doesn't fit and there's more room above, it opens
  upward instead, so options are never hidden behind a footer or the screen edge.

## Accessibility

- Trigger is `role="combobox"` with `aria-expanded` / `aria-controls`; the
  list is `role="listbox"` of `role="option"` items with `aria-selected`.
- `Label htmlFor` → the Select's `id` names it; clicking the label opens it.
- Hint / error via `FormGroup` are wired to `aria-describedby`.

## Theming

Field: same tokens as `Input` (2px `--divider`, `--radius-md`,
`--surface000`, `--text-primary` focus). Menu: `--surface000` card,
`--divider` border, `--radius-md`, `--shadow-200`; option hover
`--surface100`, selected `--surface200`.

## Composition

- `FormGroup` > `Label htmlFor="x"` + `Select id="x"`.
- Same `size` as the `Input`s in the form.

## Gotchas

- `onChange` gets the value string: `onChange={setRole}` — NOT `(e) => setRole(e.target.value)`.
- There are no `<option>` children; pass `options={[{ value, label }]}`.
- `required` is ARIA only; validate yourself and show the message with `<FormGroup error>`.
- The menu is absolutely positioned; an ancestor with `overflow: hidden` will clip it.
- Controlled usage → `"use client"` in Next.js RSC.

## Example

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
