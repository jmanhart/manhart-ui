---
name: Background
category: Surfaces
status: stable
since: 0.64.0
import: 'import { Background } from "manhart-ui";'
exports: [Background, BackgroundProps, BackgroundPattern, BackgroundIntensity]
related: [Card, ContentLayout]
---

# Background

> A decorative texture behind its children: a dot grid, paper grain, or a
> diagonal cross-hatch, at three intensities. It paints only the texture, so
> it layers onto whatever surface colour the element already has, and its ink
> follows the active theme.

## When to use

- A page or hero that wants texture instead of a flat surface.
- A preview or stage area that should read as a canvas (the docs previews).
- Pinning a texture to the viewport behind a whole page (`fixed`).

## When not to use

- A raised panel with a border and padding → use **`Card`**.
- Anything that carries meaning. The texture is decoration only; it is never
  announced and must not be the only cue for state.

## Import

```tsx
import { Background } from "manhart-ui";
```

## Props — `BackgroundProps`

`BackgroundProps` extends the native `<div>` attributes, so `className`,
`style`, `id` and `aria-*` pass straight through.

| Prop | Type | Default | Description |
|---|---|---|---|
| `pattern` | `"dots" \| "grain" \| "cross"` | `"dots"` | `dots` is an even grid, `grain` is three offset dot grids, `cross` is a diagonal cross-hatch. |
| `intensity` | `"subtle" \| "medium" \| "strong"` | `"subtle"` | How much the texture shows. `strong` also enlarges the dots. |
| `fixed` | `boolean` | `false` | Pins the texture to the viewport so content scrolls over it. Page-level wrappers only. |
| `children` | `ReactNode` | — | Content shown over the texture. |
| `className` | `string` | — | Extra class on the root, e.g. to set its size, padding or surface colour. |

## Behavior

- Renders a `<div>` and paints `background-image` only. A `background-color`
  set on the same element (through `className` or `style`) or inherited from a
  parent shows underneath.
- `fixed` moves the texture onto a viewport-pinned layer behind the content,
  so fine dots don't jitter on scroll. The layer covers the whole viewport, so
  use it on the page wrapper, not on a small panel.
- No size of its own: it is a block that wraps its children. Give it a height
  or padding through `className` when it needs to fill an area.

## Accessibility

- Purely decorative CSS; nothing is announced and nothing is focusable.
- Keep text on it at full contrast. `strong` is still well under text
  contrast, but check small text on `grain` and `cross` at `strong`.

## Theming

Token-driven — the ink follows light/dark/orange/metal.

| Part | Token |
|---|---|
| Ink | `--background-ink` → `--divider` |
| Spacing | `--background-gap` → `16px` |
| Strength | `subtle` 30%, `medium` 65%, `strong` 100% of the ink |

`--background-ink` and `--background-gap` are per-instance overrides, like
`--card-bg` on `Card`: set them through `style` to retint or rescale one
texture without touching theme tokens.

## Composition

- Set the surface colour on the same element: `className` with your own
  `background-color` (or a parent's surface) sits under the texture.
- Wrap a whole page with `fixed` for a pinned texture; wrap a section without
  it for one that scrolls with the content.
- Scoping `data-theme` on a wrapper re-inks a nested `Background` along with
  everything else.

## Gotchas

- It paints only `background-image`. Setting the `background` shorthand on the same element (in your CSS or `style`) wipes the texture; set `background-color` instead.
- `fixed` covers the whole viewport and sits behind the element's content. Use it once, on the page wrapper; on a small panel the texture shows through the entire page behind it.
- `fixed` breaks if an ancestor has a `transform`, `filter` or `contain`: the layer is then pinned to that ancestor instead of the viewport.

## Example

```tsx
import type { CSSProperties } from "react";
import { Background, Button } from "manhart-ui";

// Page-level texture pinned to the viewport.
function Home() {
  return (
    <Background fixed className="page">
      <h1>Records</h1>
      <Button>Add a record</Button>
    </Background>
  );
}

// A louder cross-hatch on one section, with a wider gap.
function Hero() {
  return (
    <Background
      pattern="cross"
      intensity="strong"
      className="hero"
      style={{ "--background-gap": "24px" } as CSSProperties}
    >
      <h2>New this week</h2>
    </Background>
  );
}
```
