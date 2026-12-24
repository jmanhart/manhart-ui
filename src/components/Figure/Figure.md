---
name: Figure
category: Media
status: beta
since: 0.63.0
import: 'import { Figure } from "manhart-ui";'
exports: [Figure, FigureProps, FigureSize, FigureFrame]
related: [Lightbox, Media, ContentLayout]
---

# Figure

> An image sized against the text column it sits in: fill the column, keep
> its own width, or break out to `big`, `wide` or full-bleed. Optional
> browser-window frame, caption and click-to-zoom. From manhart.io's
> `BrowserImage`.

## When to use

- Screenshots and photos in an article or case study, where some images should
  run wider than the text.

## When not to use

- A fixed-ratio frame, a placeholder while it loads, or video → **`Media`**.
- A zoomable image with no frame or size rules → **`Lightbox`** on its own.
- Galleries.

## Import

```tsx
import { Figure } from "manhart-ui";
```

## Props — `FigureProps`

Extends `HTMLAttributes<HTMLElement>` minus `children`; the rest go to the
outer `<figure>`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `src` | `string` | — | Required. Image URL. |
| `alt` | `string` | — | Required. Alt text; names the zoom button when `zoom` is on. |
| `size` | `"column" \| "inline" \| "big" \| "wide" \| "full"` | `"column"` | Width against the column: fill it, the image's own width (centred, capped at the column), 70ch, 90vw, or edge to edge up to 1440px at a fixed 550px tall, cropped. |
| `frame` | `"none" \| "browser"` | `"none"` | `browser` adds a 24px window bar with three dots. |
| `caption` | `ReactNode` | — | Under the figure, and under the zoomed image. |
| `zoom` | `boolean` | `true`, `false` for `full` | Click to open the image in a `Lightbox`. |
| `zoomSrc` | `string` | `src` | Larger image for the zoomed view. |

## Behavior

- `big`, `wide` and `full` are wider than their container and centre on it with negative margins, so they reach past the column on both sides.
- At 48rem and under every size fills the column; `full` drops its fixed height and caps at 550px.
- The frame has a 1px `--surface400` border, `--radius-sm` corners (`--radius-md` for `big` and `full`) and `--card-shadow`. `full` has no side borders.
- With `zoom`, the image is a `Lightbox` thumbnail: a button that opens the image in a scrim overlay.

## Accessibility

- Renders `<figure>` with a `<figcaption>` when `caption` is set.
- With `zoom`, the image is a button named by `alt`; see `Lightbox` for focus handling.
- The browser bar is `aria-hidden`.

## Theming

Frame `--surface100` / `--surface400` / `--radius-sm` / `--radius-md` /
`--card-shadow`. Bar `--surface300`, dots `--surface400`. Margin `--space-6`.
Caption `--text-secondary`, italic, 0.875rem.

## Composition

- Inside a text column (`ContentLayout variant="prose"`, a blog post column). The breakout sizes need a column narrower than the viewport to show.

## Gotchas

- `wide` and `full` measure `vw`, which counts the scrollbar: clip x-overflow on the page (`overflow-x: clip` on the page wrapper) or they can cause a sideways scroll.
- `inline` shows the image at its natural pixel width; a 2x screenshot shows at double size. Pass a 1x image or use `column`.
- Don't override `.mui-figure*` classes; theme via tokens.

## Example

```tsx
import { Figure } from "manhart-ui";

<Figure
  src="/shots/editor.png"
  alt="The editor with the layers panel open"
  size="big"
  frame="browser"
  caption="Layers, before the cleanup."
/>
```
