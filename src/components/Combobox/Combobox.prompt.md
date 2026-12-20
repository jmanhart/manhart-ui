<!-- GENERATED from Combobox.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Combobox` component from manhart-ui (already installed in this project).

A select you can type into: filter a long list as you type, then pick with the arrow keys and Enter or a click. One value or `multiple` (shown as removable tags); local "contains" filtering with the match highlighted, or `onSearch` for server results; optional groups, descriptions and "Create". The list is portalled and flips above the field when there's no room; on phones it opens a full-screen picker.

Import:
```tsx
import { Combobox } from "manhart-ui";
```

Props:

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

Example:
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

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- Always name it (`aria-label` or `aria-labelledby`); there's no built-in label.
- With `onCreate`, also add the returned option to your `options`, or its label falls back to the value after a reload.
- `onSearch` must resolve to the full option objects; return `[]` for no results (a rejection shows the empty text).
- Uses state, effects and a portal → **`"use client"`** in Next.js RSC.
- `status: beta`.
