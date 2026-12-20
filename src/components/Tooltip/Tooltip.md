---
name: Tooltip
category: Feedback
status: beta
since: 0.54.0
import: 'import { Tooltip } from "manhart-ui";'
exports: [Tooltip, TooltipProps, TooltipPlacement, TooltipAlign]
related: [Button, Toast, Dropdown]
---

# Tooltip

> A short label for the element it wraps, shown on hover (after a short delay)
> and on keyboard focus. Wrap exactly one element; Tooltip adds its listeners
> and `aria-describedby` to it — no extra wrapper in the DOM. The label renders
> in a portal, flips to the other side when there's no room, slides along to
> stay on screen and follows the trigger on scroll.

## When to use

- Naming icon-only buttons (search, GitHub, theme, close) — alongside their `aria-label`.
- A keyboard shortcut hint for an action ("Search ⌘K").
- A brief clarification of a control whose label is truncated.

## When not to use

- Anything interactive (links, buttons, forms) → a Popover or `Dropdown`.
- Information the user needs on touch devices — tooltips never show for touch.
- Long help text → inline helper text or `FormGroup`'s hint.

## Import

```tsx
import { Tooltip } from "manhart-ui";
```

## Props — `TooltipProps`

| Prop | Type | Default | Description |
|---|---|---|---|
| `content` | `ReactNode` | — | **Required.** The label. Short, plain text. |
| `shortcut` | `ReactNode` | — | Key hint after the label, in a `<kbd>`: `"⌘K"`. |
| `placement` | `"top" \| "bottom" \| "left" \| "right"` (`TooltipPlacement`) | `"top"` | Preferred side; flips to the opposite side when it doesn't fit. |
| `align` | `"start" \| "center" \| "end"` (`TooltipAlign`) | `"center"` | Alignment along that side. Always shifted to stay 8px inside the viewport. |
| `delay` | `number` (ms) | `300` | Hover time before opening. |
| `open` | `boolean` | — | Controlled open state. |
| `onOpenChange` | `(open: boolean) => void` | — | Called when hover / focus / Escape would open or close it. |
| `disabled` | `boolean` | `false` | Never show. |
| `className` | `string` | — | Added to the tooltip element. |
| `children` | `ReactElement` | — | **Required.** Exactly one element that accepts pointer and focus handlers. |

## Behavior

- **Opens** on mouse / pen hover after `delay`, or immediately on keyboard focus (`:focus-visible`). A click's focus doesn't open it.
- **Toolbar follow-on:** while one tooltip is open, or within 300ms of one closing, the next opens instantly.
- **Closes** on pointer leave (after a 100ms grace so the pointer can move onto the tooltip), blur, pointer down, Enter / Space on the trigger, and Escape anywhere.
- **Placement:** 8px from the trigger; flips when the preferred side would leave the viewport and the opposite side fits; shifts along the side to stay 8px from the edges; re-measures on scroll (any container) and resize.
- Touch never opens it.
- Renders nothing on the server; the label portals to `document.body` while open.

## Accessibility

- `role="tooltip"` with an id; the trigger gets `aria-describedby` while it's open (merged with any `aria-describedby` it already has).
- If `content` is a string equal to the trigger's `aria-label`, the description is skipped, so screen readers don't read the name twice.
- Icon-only triggers still need their own `aria-label` — the tooltip describes, it doesn't name.
- Hoverable, dismissible (Escape) and persistent while hovered or focused: WCAG 1.4.13.
- Reduced motion: the fade-and-slide drops to 0ms via the motion tokens.

## Theming

`--tooltip-bg` (page white in light, `--surface200` in dark / orange / metal),
`--divider` (border, shortcut border), `--shadow-200`, `--radius-sm`,
`--text-primary` (label), `--text-tertiary` (shortcut), `--font-mono`,
`--p-size` (text at 0.8125×), `--space-1/2`, `--duration-fast`, `--ease-out`.

Tunable on `.mui-tooltip`: `--mui-tooltip-shift` (enter slide distance, 4px).

## Composition

- Icon button: `<Tooltip content="Search" shortcut="⌘K"><Button aria-label="Search"><SearchIcon /></Button></Tooltip>`.
- A row of icon buttons gets the toolbar follow-on for free.
- Disabled button: disabled elements get no pointer events, so wrap it — `<Tooltip content="Sign in to save"><span tabIndex={0}><Button disabled>Save</Button></span></Tooltip>`.

## Gotchas

- The child must pass `onPointerEnter`, `onPointerLeave`, `onFocus`, `onBlur`, `onPointerDown`, `onKeyDown` and `aria-describedby` through to a DOM element. Kit components and native elements do; a custom component that drops unknown props won't.
- Exactly one child element — wrap text or several nodes in a `<span>`.
- Uses state, effects and a portal → **`"use client"`** in Next.js RSC.
- `status: beta`: no arrow by design; per-instance gap / collision padding may come later.

## Example

```tsx
import { Button, GithubIcon, Tooltip } from "manhart-ui";

<Tooltip content="View source on GitHub" placement="bottom">
  <Button variant="tertiary" aria-label="GitHub">
    <GithubIcon />
  </Button>
</Tooltip>
```
