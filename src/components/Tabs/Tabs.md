---
name: Tabs
category: Navigation
status: stable
since: 0.12.0
import: 'import { Tabs } from "manhart-ui";'
exports: [Tabs]
related: [Sidebar, SegmentedControl, AppBar]
---

# Tabs

> The shared tablist primitive — an accessible, roving-tabindex row (or column)
> of tabs. It owns the tablist, not the panels: you render content from the
> active value surfaced via `onChange`. Horizontal or vertical, controlled or
> uncontrolled, fully token-driven.

## When to use

- Switching between sibling views that share a context (settings sections, a
  detail page's overview / activity / files).
- Anywhere you want the ecosystem's tab look + arrow-key behavior for free.
- Vertical tab rails beside a content pane (`orientation="vertical"`).

## When not to use

- Primary app navigation between routes/sections → use **`Sidebar`**.
- A compact two-to-four-option toggle that sets a value → use
  **`SegmentedControl`**.
- Top-level page chrome / brand + actions bar → use **`AppBar`**.

> Tabs renders only the tablist. There is no `<TabPanel>` — switch your own
> content on the active value. This is deliberate: the panel is the consumer's,
> so routing, lazy-loading, and layout stay in the host app.

## Import

```tsx
import { Tabs, type TabItem } from "manhart-ui";
```

## Props — `TabsProps`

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

## Behavior

### Controlled vs. uncontrolled
- **Uncontrolled** (omit `value`): holds its own active value, seeded from
  `defaultValue` or the first tab; read changes via `onChange`.
- **Controlled** (`value`): you own the active value; `onChange` fires but the
  component won't move until you update `value`.

### Keyboard (focus on a tab)
Roving tabindex: only the active tab is in the tab order (`tabIndex=0`); the rest
are `-1`. Arrow keys move focus **and** select in one step (automatic activation).

| Key | Action |
|---|---|
| `→` / `↓` | Next enabled tab (`↓` in vertical). Wraps to the first. |
| `←` / `↑` | Previous enabled tab (`↑` in vertical). Wraps to the last. |
| `Home` | First enabled tab. |
| `End` | Last enabled tab. |

Disabled tabs are skipped entirely by arrow / Home / End navigation. Clicking a
tab selects it directly.

## Accessibility

- Root: `role="tablist"` with `aria-orientation` reflecting `orientation`.
- Each tab: `<button role="tab">` with `aria-selected`, roving `tabIndex`, and
  the native `disabled` attribute when `disabled`.
- **You own the panels:** give your content container `role="tabpanel"` and wire
  `aria-labelledby` / `id` to the tabs yourself — Tabs doesn't render or link the
  panel, so this association is the consumer's responsibility.

## Theming

Token-driven — adapts across light/dark/orange/metal. Key tokens:

| Part | Token |
|---|---|
| Tablist underline / side rail | `--divider` (`--border-width` thick) |
| Idle tab text | `--text-secondary` |
| Hover / active tab text | `--text-primary` |
| Active tab indicator (bottom or left border) | `--link` |
| Tab padding | `--space-2` / `--space-3` |
| Focus ring | `--focus-width` solid `--link`, `--focus-offset` |

Change the look by changing tokens — never by overriding `.mui-*` classes.

## Composition

- **One component, no subparts.** `tabs` is a flat `TabItem[]`; there is no
  `Tabs.Tab` child API.
- **Vertical variant** is the same component with `orientation="vertical"` —
  the indicator moves to the left edge and arrows switch to the ↑/↓ axis.
- **Panels compose in the host:** render `tabs.find(t => t.value === active)`'s
  content, a `switch`, or a route outlet beside it.

## Gotchas

- Interactive → **`"use client"`** in Next.js RSC.
- **Automatic activation:** arrow keys select as they move focus. If a tab does
  expensive work on selection, debounce in your handler or gate on a commit step.
- **`value` compares by string.** Duplicate `value`s collide; keep them unique.
- An all-`disabled` `tabs` array leaves nothing focusable — keyboard nav no-ops.
- No panel is rendered — forgetting to switch content on `onChange` yields tabs
  that visibly move but change nothing.

## Example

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
