---
name: Typewriter
category: Typography
status: stable
since: 0.63.0
import: 'import { Typewriter, useTypewriter } from "manhart-ui";'
exports: [Typewriter, TypewriterProps, useTypewriter]
related: [Prose]
---

# Typewriter

> Text that types itself out, with a block cursor that blinks once it's done.
> The box is its final size from the first frame, so nothing around it moves.
> For one-off entrances on anything else, use the `mui-enter` classes.

## When to use

- A prompt, command or headline that should feel typed: the docs home's prompt card.
- One short line or paragraph that's worth waiting ~2s for.

## When not to use

- Text people need to read straight away (errors, form help, body copy).
- Anything long: the wait outlasts the charm. Use `mui-enter mui-enter--rise` instead.
- Live, streaming output (chat replies): render the stream itself.

## Import

```tsx
import { Typewriter, useTypewriter } from "manhart-ui";
```

## Props — `TypewriterProps`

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

## Behavior

- Starts on mount; restarts when `text` changes. Re-mount (new `key`) to replay.
- `requestAnimationFrame`-driven, so it keeps time with the screen and stops when unmounted.
- `data-done` is set on the root when finished, for styling (e.g. reveal a button).
- Under `prefers-reduced-motion: reduce` the whole text shows at once and the cursor doesn't blink.

## Accessibility

- Screen readers get the whole `text` at once from a visually hidden copy; the typing itself is `aria-hidden`.
- Inside a button or link, give the control its own `aria-label` with the full text.

## Theming

Cursor is `currentColor`, `0.55em × 1.1em`. Text inherits font, size and colour. Keyframe `mui-typewriter-blink`.

## Gotchas

- It's `display: inline-block` with a grid inside; give it `display: block` (via `className`) to fill a card.
- Hyphens can break the line mid-word while typing and jump when done: use `renderText` to keep those words together.

## Example

```tsx
import { Typewriter } from "manhart-ui";

<pre className="prompt">
  <Typewriter text="Hey, build me a site and use manhart-ui." duration={2000} />
</pre>
```
