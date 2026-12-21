<!-- GENERATED from Background.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Background` component from manhart-ui (already installed in this project).

A decorative texture behind its children: a dot grid, paper grain, or a diagonal cross-hatch, at three intensities. It paints only the texture, so it layers onto whatever surface colour the element already has, and its ink follows the active theme.

Import:
```tsx
import { Background } from "manhart-ui";
```

Props:

`BackgroundProps` extends the native `<div>` attributes, so `className`,
`style`, `id` and `aria-*` pass straight through.

| Prop | Type | Default | Description |
|---|---|---|---|
| `pattern` | `"dots" \| "grain" \| "cross"` | `"dots"` | `dots` is an even grid, `grain` is three offset dot grids, `cross` is a diagonal cross-hatch. |
| `intensity` | `"subtle" \| "medium" \| "strong"` | `"subtle"` | How much the texture shows. `strong` also enlarges the dots. |
| `fixed` | `boolean` | `false` | Pins the texture to the viewport so content scrolls over it. Page-level wrappers only. |
| `children` | `ReactNode` | — | Content shown over the texture. |
| `className` | `string` | — | Extra class on the root, e.g. to set its size, padding or surface colour. |

Example:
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

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- It paints only `background-image`. Setting the `background` shorthand on the same element (in your CSS or `style`) wipes the texture; set `background-color` instead.
- `fixed` covers the whole viewport and sits behind the element's content. Use it once, on the page wrapper; on a small panel the texture shows through the entire page behind it.
- `fixed` breaks if an ancestor has a `transform`, `filter` or `contain`: the layer is then pinned to that ancestor instead of the viewport.
