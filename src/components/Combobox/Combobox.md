---
name: Combobox
category: Forms
status: beta
since: 0.59.0
import: 'import { Combobox } from "manhart-ui";'
exports: [Combobox, ComboboxProps, ComboboxOption, ComboboxSize]
related: [Select, Input, Popover, Drawer]
---

# Combobox

> A select you can type into: filter a long list as you type, then pick with
> the arrow keys and Enter or a click. One value or `multiple` (shown as
> removable tags); local "contains" filtering with the match highlighted, or
> `onSearch` for server results; optional groups, descriptions and "Create".
> The list is portalled and flips above the field when there's no room; on
> phones it opens a full-screen picker.

## When to use

- More than ~10 options, or options people know by name (countries, people, tags).
- Picking several values from a long list (reviewers, labels).
- Results that come from a server as you type.
- Letting people add a value that isn't in the list yet (tags).

## When not to use

- A handful of fixed options → `Select` or `SegmentedControl`.
- Free text with suggestions you don't require → `Input`.
- A list of actions → `Dropdown`.

## Import

```tsx
import { Combobox } from "manhart-ui";
```

## Props — `ComboboxProps`

| Prop | Type | Default | Description |
|---|---|---|---|
| `options` | `ComboboxOption[]` | — | **Required.** `{ value, label, description?, group?, disabled? }`. With `onSearch`, shown before anything is typed. |
| `value` | `string \| null` (`string[]` with `multiple`) | — | Controlled value. |
| `defaultValue` | `string \| null` (`string[]` with `multiple`) | — | Initial value when uncontrolled. |
| `onChange` | `(value: string \| null) => void` (`string[]` with `multiple`) | — | Called on pick, remove, clear and Escape-clear. |
| `multiple` | `boolean` | `false` | Pick several; they show as tags. |
| `onSearch` | `(query: string) => Promise<ComboboxOption[]>` | — | Server search: debounced, stale responses ignored, "Searching…" while pending. |
| `debounce` | `number` (ms) | `250` | Delay before `onSearch`. |
| `onCreate` | `(query: string) => ComboboxOption \| void` | — | Adds a "Create “query”" row when nothing matches exactly. Return the new option to select it. |
| `placeholder` | `string` | — | Empty-field text. |
| `emptyText` | `ReactNode` | `"No results"` | Shown when nothing matches. |
| `size` | `"small" \| "medium" \| "large"` (`ComboboxSize`) | `"medium"` | Field height 40 / 52 / 64px, matching `Input` / `Select`. |
| `clearable` | `boolean` | `true` | Show a ✕ that clears the value. |
| `sheet` | `boolean` | `true` | At ≤640px, open a full-screen picker (a bottom `Drawer`) instead of the dropdown. |
| `sheetTitle` | `string` | `aria-label` → `placeholder` | Phone picker heading. |
| `name` | `string` | — | Form field name: one hidden input per selected value. |
| `invalid` | `boolean` | `false` | Error border. |
| `disabled` | `boolean` | `false` | Not interactive. |
| `id`, `aria-label`, `aria-labelledby`, `aria-describedby` | | — | Passed to the input. Give it a name. |
| `className` | `string` | — | Added to the root. |

## Behavior

- **Open:** click or focus-and-type in the field, or ↓ / ↑. The active row starts on the selected option (single) or the first enabled one.
- **Filter:** local "contains", ignoring case and accents, on label and description; the first match in each is highlighted. In single mode the full list shows until you type.
- **Keys:** ↓ / ↑ move (wrapping, skipping disabled options), Enter picks, Escape closes the list, Escape again (closed, single) clears the value, Backspace in an empty input (multiple) removes the last tag, Tab closes.
- **Single:** picking closes the list and shows the label in the field. Closing without picking restores the label.
- **Multiple:** picking toggles the value, clears the query and keeps the list open.
- **Server search:** `onSearch(query)` runs `debounce` ms after typing stops; only the latest response is shown. Labels of selected values are remembered even when later results don't include them.
- **Placement:** portalled; 6px under the field at the field's width, flipping above when there's no room; follows scroll and resize; a press outside closes it. Escape inside a `Modal` closes only the list.
- **Phones (≤640px):** the field is read-only (no keyboard); tapping it opens a bottom `Drawer` with its own search box and the list. Single picks close it; multiple has a Done button.

## Accessibility

- WAI-ARIA combobox: the input has `role="combobox"`, `aria-expanded`, `aria-controls`, `aria-autocomplete="list"` and `aria-activedescendant`; focus stays in the input.
- The list is a `listbox` (`aria-multiselectable` with `multiple`); options carry `aria-selected` / `aria-disabled`.
- Tags are a list named "Selected"; each remove button is named "Remove {label}". The ✕ is named "Clear".
- Group headings are visual only (`role="presentation"`); put the group in `description` if it matters to screen-reader users.

## Theming

Field: `--divider` (border), `--surface000`, `--surface300` (hover border),
`--text-primary` (focus border), `--red100` (invalid), `--surface100`
(disabled). Tags: `--surface200` / `--surface300`. List: `--popover-bg`,
`--divider`, `--shadow-200`, `--radius-md`; options `--surface100` (active),
`--surface200` / `--surface300` (selected); `--text-secondary` /
`--text-tertiary`; motion `--duration-fast`, `--ease-out`, `--duration-spin`.

## Composition

- Reviewers: `multiple` + `group` + `description` (email).
- Country picker: `onSearch` hitting an API, `emptyText="No countries match"`.
- Tags: `multiple` + `onCreate` returning `{ value: slug, label: slug }` and appending it to your options.
- In a form: `name="tags"` posts one value per tag.

## Gotchas

- Always name it (`aria-label` or `aria-labelledby`); there's no built-in label.
- With `onCreate`, also add the returned option to your `options`, or its label falls back to the value after a reload.
- `onSearch` must resolve to the full option objects; return `[]` for no results (a rejection shows the empty text).
- Uses state, effects and a portal → **`"use client"`** in Next.js RSC.
- `status: beta`.

## Example

```tsx
import { Combobox } from "manhart-ui";

const [value, setValue] = useState<string | null>(null);

<Combobox
  aria-label="Fruit"
  placeholder="Pick a fruit"
  options={[
    { value: "apple", label: "Apple" },
    { value: "mango", label: "Mango" },
  ]}
  value={value}
  onChange={setValue}
/>
```
