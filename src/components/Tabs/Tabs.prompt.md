<!-- GENERATED from Tabs.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Tabs` component from manhart-ui (already installed in this project).

The shared tablist primitive — an accessible, roving-tabindex row (or column) of tabs. It owns the tablist, not the panels: you render content from the active value surfaced via `onChange`. Horizontal or vertical, controlled or uncontrolled, fully token-driven.

Import:
```tsx
import { Tabs } from "manhart-ui";
```

Props:

Extends `HTMLAttributes<HTMLDivElement>` (minus the keys below and `onChange`);
extra props spread onto the root `role="tablist"` div.

| Prop | Type | Default | Description |
|---|---|---|---|
| `tabs` | `TabItem[]` | — | The tabs to render, in order. Required. |
| `value` | `string` | — | Controlled active value. When set, the component does not manage its own state. |
| `defaultValue` | `string` | first tab's `value` | Initial active value in uncontrolled mode. |
| `onChange` | `(value: string) => void` | — | Fired whenever a tab is selected (click or keyboard). |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Lays the tablist out as a row or a column; also swaps the arrow-key axis. |
| `className` | `string` | `""` | Extra class on the root for parent overrides. |

### `TabItem`

| Field | Type | Notes |
|---|---|---|
| `value` | `string` | Stable identity; the string passed to `onChange` and compared against `value` / `defaultValue`. |
| `label` | `ReactNode` | The tab's visible content (text, or text + icon). |
| `disabled` | `boolean?` | Renders the tab non-interactive and skips it in arrow-key navigation. |

Example:
```tsx
import { useState, type ReactNode } from "react";
import { Tabs } from "manhart-ui";

// Your panels.
declare function Overview(): ReactNode;
declare function Activity(): ReactNode;

const tabs = [
  { value: "overview", label: "Overview" },
  { value: "activity", label: "Activity" },
  { value: "files", label: "Files", disabled: true },
];

function DetailView() {
  const [tab, setTab] = useState("overview");
  return (
    <>
      <Tabs tabs={tabs} value={tab} onChange={setTab} />
      <section role="tabpanel">
        {tab === "overview" && <Overview />}
        {tab === "activity" && <Activity />}
      </section>
    </>
  );
}
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- Interactive → **`"use client"`** in Next.js RSC.
- **Automatic activation:** arrow keys select as they move focus. If a tab does expensive work on selection, debounce in your handler or gate on a commit step.
- **`value` compares by string.** Duplicate `value`s collide; keep them unique.
- An all-`disabled` `tabs` array leaves nothing focusable — keyboard nav no-ops.
- No panel is rendered — forgetting to switch content on `onChange` yields tabs that visibly move but change nothing.
