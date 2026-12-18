<!-- GENERATED from SegmentedControl.md — do not edit. Run `pnpm build:prompts`. -->

Use the `SegmentedControl` component from manhart-ui (already installed in this project).

A single-select control styled as a row of chips. The picked segment lifts onto the lightest surface with a soft shadow; the rest sit flat on the track. It is a `radiogroup` with roving focus and arrow-key nav, and it shares the Badge vocabulary — surfaces, radius, small type — so it reads as part of the same family across every theme.

Import:
```tsx
import { SegmentedControl } from "manhart-ui";
```

Props:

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

Example:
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

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- Interactive → **`"use client"`** in Next.js RSC.
- **Fully controlled** — forget to update `value` in `onChange` and the selection won't move.
- Arrow keys **select as they move**; if you need focus-without-commit semantics, this isn't it (it follows the native radiogroup pattern on purpose).
- `value` matching no option leaves nothing checked, and the **first** segment becomes the tab stop. Keep `value` inside `options`.
- Labels don't wrap (`white-space: nowrap`). Long labels without `fullWidth` can overflow a narrow container — keep them short.
