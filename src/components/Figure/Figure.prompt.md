<!-- GENERATED from Figure.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Figure` component from manhart-ui (already installed in this project).

An image sized against the text column it sits in: fill the column, keep its own width, or break out to `big`, `wide` or full-bleed. Optional browser-window frame, caption and click-to-zoom. From manhart.io's `BrowserImage`.

Import:
```tsx
import { Figure } from "manhart-ui";
```

Props:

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

Example:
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

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- `wide` and `full` measure `vw`, which counts the scrollbar: clip x-overflow on the page (`overflow-x: clip` on the page wrapper) or they can cause a sideways scroll.
- `inline` shows the image at its natural pixel width; a 2x screenshot shows at double size. Pass a 1x image or use `column`.
- Don't override `.mui-figure*` classes; theme via tokens.
