---
name: Dropdown
category: Navigation
status: stable
since: 0.1.0
import: 'import { Dropdown } from "manhart-ui";'
exports: [Dropdown]
related: [Select, Modal, SearchBar]
---

# Dropdown

> A menu primitive: a trigger button toggles an absolutely-positioned popover of
> selectable items. Dependency-free — open state, outside-click/Escape dismissal
> and arrow-key navigation are handled internally. Every value is a manhart-ui
> token, so it adapts to every theme.

## When to use

- A small set of mutually-exclusive options chosen from a compact trigger (sort,
  filter, view switcher).
- A themed menu button where you want the checkmark + keyboard behavior for free.
- Anywhere a native `<select>` is too plain but a full combobox is overkill.

## When not to use

- A native-feeling form select with long option lists → use **`Select`**.
- Freeform search with typeahead suggestions → use **`SearchBar`**.
- A blocking, scrim-backed dialog → use **`Modal`**.

## Import

```tsx
import { Dropdown, type DropdownItem } from "manhart-ui";
```

## Props — `DropdownProps`

`DropdownProps` also spreads the remaining `HTMLAttributes<HTMLDivElement>` onto
the root `<div>`, so `id`, `data-*`, `style`, etc. pass through.

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `DropdownItem[]` | — | The menu options. |
| `value` | `string` | — | The selected item's `value`. Marks the matching row checked and seeds the default trigger label. |
| `onSelect` | `(value: string) => void` | — | Fired when a (non-disabled) item is chosen; the menu then closes. |
| `trigger` | `ReactNode` | — | Custom trigger content. Overrides the derived label. |
| `label` | `ReactNode` | — | Fallback trigger label when no item is active and no `trigger` is given. |
| `align` | `"start" \| "end"` | `"start"` | Which edge the menu aligns to (left vs. right). |
| `children` | `ReactNode` | — | Accepted by the prop type but **not rendered** — menu content comes from `items`. |
| `className` | `string` | — | Extra class on the root for parent overrides. |

### `DropdownItem`

| Field | Type | Notes |
|---|---|---|
| `value` | `string` | Unique key + the value passed to `onSelect`. |
| `label` | `ReactNode` | Row content; also used as the trigger label when active. |
| `disabled` | `boolean?` | Non-selectable, skipped by keyboard nav. |

## Variants

| `align` | Effect |
|---|---|
| `start` *(default)* | Menu's left edge aligns to the trigger's left (`left: 0`). |
| `end` | Menu's right edge aligns to the trigger's right (`right: 0`). |

The trigger derives its content as: `trigger` → active item's `label` → `label`
→ `"Select"`.

## Behavior

- **Uncontrolled open state.** The component owns `open`; the trigger toggles it.
  Selection is "controlled" via `value` + `onSelect` (you own the chosen value).
- **Outside click.** A `document` `mousedown` listener closes the menu when the
  click lands outside the root. Attached only while open.
- **Escape.** A `document` keydown listener closes the menu on Escape. Attached
  only while open.
- **Selection.** Clicking (or Enter/Space on) an item calls `onSelect(value)` and
  closes the menu. Disabled items are no-ops.
- **Keyboard (focus on an item):**

| Key | Action |
|---|---|
| `↓` | Focus next non-disabled item (wraps to first). |
| `↑` | Focus previous non-disabled item (wraps to last). |
| `Enter` / `Space` | Select the focused item. |
| `Esc` | Close the menu. |

Arrow nav walks only `:not(:disabled)` items and wraps around. The menu does not
auto-focus its first item on open — focus it by Tabbing in, then arrow.

## Accessibility

- Trigger: `aria-haspopup="menu"`, `aria-expanded` reflects open state.
- Menu: `role="menu"`; rows: `role="menuitemradio"` with `aria-checked` on the
  active row.
- Checkmark + caret SVGs are `aria-hidden`.
- **Known gaps:** opening the menu does **not** move focus into it (no roving
  `aria-activedescendant` / auto-focus), and focus is not returned to the trigger
  on close. Keyboard users must Tab onto an item before arrowing. Flagged for a
  future a11y pass.

## Theming

Token-driven — adapts across light/dark/orange/metal.

| Part | Token |
|---|---|
| Trigger surface / border / radius | `--surface100` / `--divider` (`--border-width`) / `--radius-md` |
| Trigger hover | `--surface200` |
| Trigger text | `--text-primary` |
| Caret | `--text-tertiary` |
| Menu surface / border / radius | `--surface000` / `--divider` / `--radius-md` |
| Menu shadow | `--shadow-100` *(falls back to `0 2px 8px rgba(0,0,0,.08)`)* |
| Item hover | `--surface100` |
| Active (checked) item | `--surface200` |
| Focus ring (trigger + item) | `--link` |

Change the look by changing tokens — never by overriding `.mui-*` classes.

## Composition

- **Single component, data-driven.** Options are the `items` array, not JSX
  children (`children` is typed but ignored).
- **Trigger is swappable.** Pass `trigger` for fully custom trigger content, or
  rely on the derived active-item label.
- **Checkmark is automatic** — the row whose `value` matches `value` renders a
  check and `aria-checked`; no per-item flag needed.

## Gotchas

- Interactive → **`"use client"`** in Next.js RSC.
- **`children` is ignored** — put options in `items`, not between the tags.
- **Absolutely positioned, not portaled:** the menu lives inside the root, so a
  clipping ancestor (`overflow: hidden`, a `transform`) can crop it. Use **`Modal`**
  or give the menu room if that bites.
- **Single-select semantics only** (`menuitemradio`); there's no multi-select or
  grouping.
- Opening does not auto-focus the menu; keyboard users Tab in before arrowing.
- The trigger label falls back to literal `"Select"` when `trigger`, the active
  item, and `label` are all absent.

## Example

```tsx
"use client";
import { useState } from "react";
import { Dropdown, type DropdownItem } from "manhart-ui";

const items: DropdownItem[] = [
  { value: "recent", label: "Most recent" },
  { value: "popular", label: "Most popular" },
  { value: "az", label: "A → Z" },
  { value: "archived", label: "Archived", disabled: true },
];

function SortMenu() {
  const [sort, setSort] = useState("recent");
  return (
    <Dropdown items={items} value={sort} onSelect={setSort} align="end" label="Sort" />
  );
}
```
