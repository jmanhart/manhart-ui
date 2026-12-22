---
name: Popover
category: Overlay
status: stable
since: 0.56.0
import: 'import { Popover } from "manhart-ui";'
exports: [Popover, PopoverProps, PopoverPlacement, PopoverAlign, PopoverApi]
related: [Tooltip, Dropdown, Modal]
---

# Popover

> A click-opened panel anchored to its trigger, for filters, small forms and
> settings: richer than a `Dropdown` menu, lighter than a `Modal`. Wrap exactly
> one element; Popover adds the click handler and ARIA to it, with no extra
> wrapper. The panel renders in a portal, flips and shifts to stay on screen and
> follows the trigger on scroll. On phones it opens as a bottom sheet.

## When to use

- Filters or sort options next to a list ("Status", "Owner", Reset / Apply).
- A small form tied to one control: rename, set a date, add a link.
- Settings or details that shouldn't take over the page.

## When not to use

- A list of actions or one choice from a list → `Dropdown` / `Select`.
- A short label on hover → `Tooltip`.
- Anything that must be finished before continuing, or a long form → `Modal`.

## Import

```tsx
import { Popover } from "manhart-ui";
```

## Props — `PopoverProps`

| Prop | Type | Default | Description |
|---|---|---|---|
| `content` | `ReactNode \| ({ close }) => ReactNode` | — | **Required.** The panel body. As a function it gets `close()`. |
| `title` | `ReactNode` | — | Adds a header row with this heading and a ✕, and labels the dialog. |
| `footer` | `ReactNode \| ({ close }) => ReactNode` | — | Action row pinned under the body, right-aligned, ruled off. |
| `aria-label` | `string` | — | Accessible name when there's no `title`. |
| `placement` | `"top" \| "bottom" \| "left" \| "right"` (`PopoverPlacement`) | `"bottom"` | Preferred side; flips to the opposite side when it doesn't fit. |
| `align` | `"start" \| "center" \| "end"` (`PopoverAlign`) | `"start"` | Alignment along that side. Always shifted to stay 8px inside the viewport. |
| `anchor` | `RefObject<HTMLElement \| null>` | — | Position against this element instead of the trigger, e.g. a whole field when the trigger is a button inside it (`DatePicker` does this). |
| `width` | `number \| string` | `20rem` | Panel width: px number or any CSS length. Capped at the viewport. |
| `open` | `boolean` | — | Controlled open state. |
| `defaultOpen` | `boolean` | `false` | Initial state when uncontrolled. |
| `onOpenChange` | `(open: boolean) => void` | — | Called on every open / close (trigger click, ✕, Escape, outside press, Tab out, `close()`). |
| `sheet` | `boolean` | `true` | At ≤640px, open as a bottom sheet with a scrim instead of anchored. |
| `className` | `string` | — | Added to the panel. |
| `children` | `ReactElement` | — | **Required.** Exactly one element that forwards `onClick` and ARIA props. |

## Behavior

- **Opens / closes** on trigger click (toggles). A trigger `onClick` that calls `preventDefault()` stops it.
- **Focus in:** on open, focus moves to `[data-autofocus]`, else the first control in the body or footer, else the panel.
- **Closes** on ✕, Escape, a press outside the panel and trigger, Tab out, or `close()` from `content` / `footer`.
- **Focus out:** ✕, Escape, `close()` and Shift+Tab from the first control return focus to the trigger. Tab past the last control moves on to whatever follows the trigger. An outside press leaves focus where the user clicked.
- **Non-modal:** focus isn't trapped and the page stays scrollable (except the phone sheet).
- **Placement:** 8px from the trigger; flips when the preferred side would leave the viewport and the opposite side fits; shifts to stay 8px from the edges; re-measures on scroll (any container) and resize. Taller than `min(32rem, viewport)`, the body scrolls; header and footer stay put.
- **Phones (≤640px):** a full-width bottom sheet sliding up over a scrim, max 85vh; tapping the scrim closes it; page scroll is locked while it's open. `sheet={false}` keeps it anchored.
- Escape is handled before other listeners, so a Popover inside a `Modal` closes without closing the Modal.
- Renders nothing on the server; the panel portals to `document.body` while open.

## Accessibility

- Panel: `role="dialog"`, labelled by `title` (`aria-labelledby`) or `aria-label`. Always give it one of the two.
- Trigger: `aria-haspopup="dialog"`, `aria-expanded`, and `aria-controls` while open.
- The ✕ is a real button named "Close".
- Reduced motion: the enter slide and the sheet slide drop to 0ms via the motion tokens.

## Theming

`--popover-bg` (page white in light, `--surface200` in dark / orange / metal),
`--divider` (border, footer rule), `--shadow-200`, `--radius-md` (panel),
`--radius-lg` (sheet), `--radius-sm` (✕), `--text-primary` / `--text-secondary`,
`--surface200` (✕ hover), `--link` (✕ focus ring), `--p-size`, `--space-1/3/4`,
`--duration-fast` / `--duration-medium`, `--ease-out`, `--ease-standard`.

Tunable on `.mui-popover`: `--mui-popover-width` (set by `width`),
`--mui-popover-shift` (enter slide distance, 4px).

## Composition

- Filters: `title="Filters"`, Checkboxes / a `Select` in `content`, and a `footer` of Reset + Apply that call `close()`.
- Inline edit: an `Input` with `data-autofocus` in `content`, Enter submits and closes.
- `Dropdown` and `Select` inside a Popover work: their menus render inside the panel.

## Gotchas

- The child must pass `onClick`, `aria-haspopup`, `aria-expanded`, `aria-controls` and `data-mui-popover-trigger` through to a DOM element. Kit components and native elements do; a custom component that drops unknown props won't.
- Exactly one child element.
- A Popover opened from inside another Popover's panel closes the outer one (it's an outside press for the outer); nest a `Dropdown` instead.
- Uses state, effects and a portal → **`"use client"`** in Next.js RSC.
- No arrow, by design.

## Example

```tsx
import { Button, Checkbox, Popover } from "manhart-ui";

<Popover
  title="Filters"
  content={
    <>
      <Checkbox label="Open" defaultChecked />
      <Checkbox label="Closed" />
    </>
  }
  footer={({ close }) => (
    <>
      <Button variant="secondary" onClick={close}>Reset</Button>
      <Button onClick={close}>Apply</Button>
    </>
  )}
>
  <Button variant="secondary">Filters</Button>
</Popover>
```
