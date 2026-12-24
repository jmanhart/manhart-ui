<!-- GENERATED from Skeleton.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Skeleton` component from manhart-ui (already installed in this project).

A shimmering placeholder block shown in place of content while it loads. Size it to match the content it stands in for. Always `aria-hidden`.

Import:
```tsx
import { Skeleton } from "manhart-ui";
```

Props:

Extends `HTMLAttributes<HTMLSpanElement>` (minus the props below); rest is
spread on the `<span>`. `style` is merged after the sizing styles, so it wins.

| Prop | Type | Default | Description |
|---|---|---|---|
| `width` | `number \| string` | — | Inline `width` (numbers = px). Unset → fills the line (it's `display: block`). |
| `height` | `number \| string` | `1em` | Inline `height`. Unset → `1em`, one text line at the current font size. |
| `radius` | `number \| string` | — | Inline `border-radius`; else `--radius-sm`. Ignored when `circle`. |
| `circle` | `boolean` | `false` | `border-radius: var(--radius-full)` (50%). Give equal `width`/`height`. |
| `className` | `string` | `""` | Appended to `mui-skeleton`. |

Example:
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

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- Without `height` it's `1em` tall — fine for a text line; pass `height` for anything else (avatars, cards, thumbnails).
- It's a block `<span>`; don't put it inside inline text expecting inline flow.
- `circle` needs matching `width` and `height`, otherwise it's an ellipse.
- Has no children; don't wrap content in it.
