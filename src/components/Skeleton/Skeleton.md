---
name: Skeleton
category: Feedback
status: stable
since: 0.19.0
import: 'import { Skeleton } from "manhart-ui";'
exports: [Skeleton, SkeletonProps]
related: [Progress, Media]
---

# Skeleton

> A shimmering placeholder block shown in place of content while it loads.
> Size it to match the content it stands in for. Always `aria-hidden`.

## When to use

- Reserving layout for text lines, avatars, cards, thumbnails during loading.

## When not to use

- Measurable progress → **`Progress`**.
- Images that load themselves → **`Media`** (has its own shimmer).

## Import

```tsx
import { Skeleton } from "manhart-ui";
```

## Props — `SkeletonProps`

Extends `HTMLAttributes<HTMLSpanElement>` (minus the props below); rest is
spread on the `<span>`. `style` is merged after the sizing styles, so it wins.

| Prop | Type | Default | Description |
|---|---|---|---|
| `width` | `number \| string` | — | Inline `width` (numbers = px). Unset → fills the line (it's `display: block`). |
| `height` | `number \| string` | `1em` | Inline `height`. Unset → `1em`, one text line at the current font size. |
| `radius` | `number \| string` | — | Inline `border-radius`; else `--radius-sm`. Ignored when `circle`. |
| `circle` | `boolean` | `false` | `border-radius: var(--radius-full)` (50%). Give equal `width`/`height`. |
| `className` | `string` | `""` | Appended to `mui-skeleton`. |

## Behavior

- Renders an empty `<span>` with `display: block`, `1em` tall unless `height` is set.
- Gradient shimmer, 1.5s infinite loop; disabled under
  `prefers-reduced-motion: reduce` (static block).

## Accessibility

- Always `aria-hidden="true"`. Announce loading on the container yourself,
  e.g. `aria-busy="true"` on the region being loaded.

## Theming

Gradient `--surface100` → `--surface200` → `--surface100`; default radius
`--radius-sm`. Keyframe `mui-skeleton-shimmer` (shared with `Media`).

## Composition

- Stack several with gaps to mimic text; `circle` + lines for an avatar row.
- Swap the whole skeleton group for real content when data arrives.

## Gotchas

- Without `height` it's `1em` tall — fine for a text line; pass `height` for anything else (avatars, cards, thumbnails).
- It's a block `<span>`; don't put it inside inline text expecting inline flow.
- `circle` needs matching `width` and `height`, otherwise it's an ellipse.
- Has no children; don't wrap content in it.

## Example

```tsx
import { Skeleton } from "manhart-ui";

<div aria-busy="true" style={{ display: "flex", gap: 12, alignItems: "center" }}>
  <Skeleton circle width={40} height={40} />
  <div style={{ flex: 1, display: "grid", gap: 8 }}>
    <Skeleton height={14} width="60%" />
    <Skeleton height={14} />
  </div>
</div>
```
