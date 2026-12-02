<!-- GENERATED from Dropdown.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Dropdown` component from manhart-ui (already installed in this project).

A menu primitive: a trigger button toggles an absolutely-positioned popover of selectable items. Dependency-free — open state, outside-click/Escape dismissal and arrow-key navigation are handled internally. Every value is a manhart-ui token, so it adapts to every theme.

Import:
```tsx
import { Dropdown } from "manhart-ui";
```

Example:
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

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- Interactive → **`"use client"`** in Next.js RSC.
- **`children` is ignored** — put options in `items`, not between the tags.
- **Absolutely positioned, not portaled:** the menu lives inside the root, so a clipping ancestor (`overflow: hidden`, a `transform`) can crop it. Use **`Modal`** or give the menu room if that bites.
- **Single-select semantics only** (`menuitemradio`); there's no multi-select or grouping.
- Opening does not auto-focus the menu; keyboard users Tab in before arrowing.
- The trigger label falls back to literal `"Select"` when `trigger`, the active item, and `label` are all absent.
