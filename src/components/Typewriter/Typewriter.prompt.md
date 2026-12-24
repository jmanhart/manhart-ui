<!-- GENERATED from Typewriter.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Typewriter` component from manhart-ui (already installed in this project).

Text that types itself out, with a block cursor that blinks once it's done. The box is its final size from the first frame, so nothing around it moves. For one-off entrances on anything else, use the `mui-enter` classes.

Import:
```tsx
import { Typewriter, useTypewriter } from "manhart-ui";
```

Props:

Extends `HTMLAttributes<HTMLSpanElement>` (minus `children` and the props below); rest is spread on the outer `<span>`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `text` | `string` | — | The text to type. Plain text. |
| `duration` | `number` | `2500` | Ms to type the whole text (spread evenly over its characters). |
| `delay` | `number` | `0` | Ms before the first character. |
| `cursor` | `boolean` | `true` | Block cursor after the typed text; blinks once done. |
| `renderText` | `(typed: string) => ReactNode` | — | Draw the text yourself, e.g. wrap hyphenated words in `nowrap`. Called for the typed part and the invisible full text. |
| `onDone` | `() => void` | — | Once, when the last character lands. |
| `className` | `string` | `""` | Appended to `mui-typewriter`. |

`useTypewriter(text, duration = 2500, delay = 0)` returns `[typed, done]` for a fully custom render.

Example:
```tsx
import { Typewriter } from "manhart-ui";

<pre className="prompt">
  <Typewriter text="Hey, build me a site and use manhart-ui." duration={2000} />
</pre>
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- It's `display: inline-block` with a grid inside; give it `display: block` (via `className`) to fill a card.
- Hyphens can break the line mid-word while typing and jump when done: use `renderText` to keep those words together.
