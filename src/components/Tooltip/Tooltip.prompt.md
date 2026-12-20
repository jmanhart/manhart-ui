<!-- GENERATED from Tooltip.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Tooltip` component from manhart-ui (already installed in this project).

A short label for the element it wraps, shown on hover (after a short delay) and on keyboard focus. Wrap exactly one element; Tooltip adds its listeners and `aria-describedby` to it — no extra wrapper in the DOM. The label renders in a portal, flips to the other side when there's no room, slides along to stay on screen and follows the trigger on scroll.

Import:
```tsx
import { Tooltip } from "manhart-ui";
```

Props:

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

Example:
```tsx
import { Button, GithubIcon, Tooltip } from "manhart-ui";

<Tooltip content="View source on GitHub" placement="bottom">
  <Button variant="tertiary" aria-label="GitHub">
    <GithubIcon />
  </Button>
</Tooltip>
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- The child must pass `onPointerEnter`, `onPointerLeave`, `onFocus`, `onBlur`, `onPointerDown`, `onKeyDown` and `aria-describedby` through to a DOM element. Kit components and native elements do; a custom component that drops unknown props won't.
- Exactly one child element — wrap text or several nodes in a `<span>`.
- Uses state, effects and a portal → **`"use client"`** in Next.js RSC.
- `status: beta`: no arrow by design; per-instance gap / collision padding may come later.
