<!-- GENERATED from Popover.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Popover` component from manhart-ui (already installed in this project).

A click-opened panel anchored to its trigger, for filters, small forms and settings: richer than a `Dropdown` menu, lighter than a `Modal`. Wrap exactly one element; Popover adds the click handler and ARIA to it, with no extra wrapper. The panel renders in a portal, flips and shifts to stay on screen and follows the trigger on scroll. On phones it opens as a bottom sheet.

Import:
```tsx
import { Popover } from "manhart-ui";
```

Props:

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

Example:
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

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- The child must pass `onClick`, `aria-haspopup`, `aria-expanded`, `aria-controls` and `data-mui-popover-trigger` through to a DOM element. Kit components and native elements do; a custom component that drops unknown props won't.
- Exactly one child element.
- A Popover opened from inside another Popover's panel closes the outer one (it's an outside press for the outer); nest a `Dropdown` instead.
- Uses state, effects and a portal → **`"use client"`** in Next.js RSC.
- No arrow, by design.
