---
name: SegmentedControl
category: Actions
status: stable
since: 0.20.0
import: 'import { SegmentedControl } from "manhart-ui";'
exports: [SegmentedControl]
related: [Tabs, Switch, Badge]
---

# SegmentedControl

> A single-select control styled as a row of chips. The picked segment lifts
> onto the lightest surface with a soft shadow; the rest sit flat on the track.
> It is a `radiogroup` with roving focus and arrow-key nav, and it shares the
> Badge vocabulary — surfaces, radius, small type — so it reads as part of the
> same family across every theme.

## When to use

- A small, mutually-exclusive choice that's always visible — view toggles
  (List / Grid), ranges (Day / Week / Month), tone switches.
- Two to five short, comparable options that fit on one line.
- When you want the selection to feel like a control, not navigation.

## When not to use

- Switching between page-level views or panels → use **`Tabs`**.
- A binary on/off → use **`Switch`**.
- Many options, long labels, or options that overflow → use **`Select`**.
- A non-exclusive, multi-pick set → use checkboxes, not this.

## Import

```tsx
import { SegmentedControl, type SegmentedOption } from "manhart-ui";
```

## Props — `SegmentedControlProps<T>`

| Prop | Type | Default | Description |
|---|---|---|---|
| `options` | `SegmentedOption<T>[]` | — | The segments, in order. |
| `value` | `T` | — | The currently-selected value. Controlled — always pass it. |
| `onChange` | `(value: T) => void` | — | Called with the picked value. |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Visual size. |
| `fullWidth` | `boolean` | `false` | Stretch to fill the container; options share the width equally. |
| `aria-label` | `string` | — | Accessible name for the group. |
| `className` | `string` | — | Extra class on the root for parent overrides. |

### `SegmentedOption<T>`

| Field | Type | Notes |
|---|---|---|
| `value` | `T` | Reported to `onChange` when this segment is picked; also the React key. |
| `label` | `ReactNode` | Visible label. |
| `icon` | `ReactNode?` | Optional leading glyph. |

## Sizes

| `size` | Font | Padding | Use |
|---|---|---|---|
| `small` | 0.72rem | 3px 8px | dense toolbars |
| `medium` *(default)* | 0.8125rem | 5px 12px | general |
| `large` | 0.9375rem | 7px 16px | roomy, prominent toggles |

Sizes track the Badge chip scale, so a control and its sibling badges line up.

## Behavior

- **Controlled only.** It renders `value`; the parent owns state and updates it
  in `onChange`. There is no internal selection fallback.
- **Click** a segment → `onChange(option.value)`.
- **Roving tabindex:** only the selected segment is tabbable (or the first, if
  `value` matches none). Tab enters the group once, then arrows move within it.
- **`fullWidth`** switches the track to `display: flex; width: 100%` and gives
  each option `flex: 1`, so segments split the width evenly.

### Keyboard (focus on a segment)

| Key | Action |
|---|---|
| `→` / `↓` | Select + focus the next segment (wraps to the first). |
| `←` / `↑` | Select + focus the previous segment (wraps to the last). |
| `Home` | Select + focus the first segment. |
| `End` | Select + focus the last segment. |

Arrow nav **changes the value as it moves** (standard radiogroup behavior) —
focus and selection stay together.

## Accessibility

- Root: `<div role="radiogroup">` with your `aria-label`.
- Each segment: `<button role="radio" aria-checked>`; the icon is
  `aria-hidden`, the label carries the accessible name.
- Focus ring: a 2px `--link` outline on `:focus-visible`.
- **Pass `aria-label`** — the group has no visible label of its own, so without
  it a screen reader announces an unnamed radiogroup.

## Theming

Token-driven — adapts across light / dark / orange / metal. Key tokens:

| Part | Token |
|---|---|
| Track fill / border / radius | `--surface100` / `--divider` (`--border-width`) / `--radius-md` |
| Segment radius | `--radius-sm` |
| Unselected label | `--text-secondary` (hover → `--text-primary`) |
| Selected chip | fill `--surface000`, lift `--card-shadow`, text `--text-primary` |
| Icon ↔ label gap / size gaps | `--space-1` |
| Focus outline | `--link` |

Change the look by changing tokens — never by overriding `.mui-*` classes.

## Composition

- **One component, one array.** Describe the choice declaratively via `options`;
  there are no child segment elements to compose.
- **Generic over `T`** — type `options`/`value`/`onChange` with a string-literal
  union and the picked value stays narrowed end to end.
- **Pairs with Badge:** matching surfaces and the shared size scale let a control
  and its status badges sit together without visual seams.

## Gotchas

- Interactive → **`"use client"`** in Next.js RSC.
- **Fully controlled** — forget to update `value` in `onChange` and the
  selection won't move.
- Arrow keys **select as they move**; if you need focus-without-commit semantics,
  this isn't it (it follows the native radiogroup pattern on purpose).
- `value` matching no option leaves nothing checked, and the **first** segment
  becomes the tab stop. Keep `value` inside `options`.
- Labels don't wrap (`white-space: nowrap`). Long labels without `fullWidth` can
  overflow a narrow container — keep them short.

## Example

```tsx
import { useState } from "react";
import { SegmentedControl } from "manhart-ui";

type View = "list" | "grid" | "map";

function ViewToggle() {
  const [view, setView] = useState<View>("list");
  return (
    <SegmentedControl<View>
      aria-label="Results view"
      value={view}
      onChange={setView}
      options={[
        { value: "list", label: "List" },
        { value: "grid", label: "Grid" },
        { value: "map", label: "Map" },
      ]}
    />
  );
}
```
