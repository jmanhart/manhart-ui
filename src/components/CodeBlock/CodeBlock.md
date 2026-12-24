---
name: CodeBlock
category: Typography
status: stable
since: 0.63.0
import: 'import { CodeBlock, prismCodeTheme } from "manhart-ui";'
exports: [CodeBlock, CodeBlockProps, prismCodeTheme]
related: [CopyField, Prose]
---

# CodeBlock

> A block of code on a themed well with a copy button, as on manhart.io. Each
> theme has its own code palette (`--code-*` tokens). The kit doesn't
> highlight: pass plain `code`, or highlighted tokens as `children`.

## When to use

- Install commands, snippets, config: anything people read and copy.
- Highlighted code from Prism or Shiki that should follow the theme.

## When not to use

- A short value to copy (API key, URL) → **`CopyField`**.
- A word or token inside a sentence → a plain `<code>`.

## Import

```tsx
import { CodeBlock, prismCodeTheme } from "manhart-ui";
```

## Props — `CodeBlockProps`

Extends the wrapper `<div>`'s attributes (minus `title` and `children`).

| Prop | Type | Default | Description |
|---|---|---|---|
| `code` | `string` | — | Required. What the copy button copies, and what's shown when there are no `children`. |
| `language` | `string` | — | Label in the header; also `data-language` on the wrapper. |
| `title` | `ReactNode` | — | File name or caption in the header. |
| `copy` | `boolean` | `true` | Show the copy button. |
| `wrap` | `boolean` | `true` | Wrap long lines (`pre-wrap`); `false` scrolls sideways. |
| `children` | `ReactNode` | — | Highlighted tokens shown instead of `code`. Colour them with `--code-*`. |
| `className` | `string` | `""` | Appended to `mui-code-block`. |

`prismCodeTheme` is a prism-react-renderer theme object whose colours are the
`--code-*` tokens (plain object; the kit doesn't depend on Prism).

## Behavior

- With `title` or `language`, a header row holds them and the copy button.
  Without, the copy button floats top-right and the code keeps clear of it.
- The copy button is the kit's `CopyButton` ("Copied" for 1.5s), tinted from
  `--code-fg` so it reads on the code well.
- Copy always copies `code`, even when `children` show something else.

## Accessibility

- The `<pre>` is focusable (`tabIndex={0}`) so a block that scrolls can be
  scrolled from the keyboard; focus ring `--link`.
- The copy button is named "Copy code" and announces "Copied".

## Theming

Well `--code-bg`, text `--code-fg`, `--border-width` `--code-border` border
(transparent except metal), `--radius-md`, padding `--space-5` / `--space-4`,
`--font-mono` at 0.875rem / 1.6. Syntax: `--code-comment`, `--code-keyword`,
`--code-string`, `--code-string-expression`, `--code-constant`,
`--code-function`, `--code-parameter`, `--code-punctuation`, `--code-link`,
`--code-inserted`, `--code-deleted`, `--code-changed`.

`tokens.css` also maps Shiki's `css-variables` names (`--astro-code-*`) to
these, so Astro's built-in highlighting (`shikiConfig: { theme: "css-variables" }`)
picks up each theme's palette with no extra CSS.

## Composition

- Prism: `<Highlight theme={prismCodeTheme} code={code} language="tsx">` and
  render its lines as `children`.
- Astro / Markdown: no component needed; Shiki's `pre.astro-code` uses the
  `--astro-code-*` aliases.

## Gotchas

- `code` is required even with `children`: it's what gets copied.
- No line numbers or line highlighting yet.
- `wrap` defaults to true (manhart.io's choice); pass `wrap={false}` for code
  where indentation matters more than fitting the width.

## Example

```tsx
import { CodeBlock } from "manhart-ui";

<CodeBlock code="pnpm add github:jmanhart/manhart-ui" language="bash" />

<CodeBlock title="theme.ts" language="ts" code={source}>
  {highlighted}
</CodeBlock>
```
