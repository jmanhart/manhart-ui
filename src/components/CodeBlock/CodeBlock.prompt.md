<!-- GENERATED from CodeBlock.md — do not edit. Run `pnpm build:prompts`. -->

Use the `CodeBlock` component from manhart-ui (already installed in this project).

A block of code on a themed well with a copy button, as on manhart.io. Each theme has its own code palette (`--code-*` tokens). The kit doesn't highlight: pass plain `code`, or highlighted tokens as `children`.

Import:
```tsx
import { CodeBlock, prismCodeTheme } from "manhart-ui";
```

Props:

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

Example:
```tsx
import { CodeBlock } from "manhart-ui";

<CodeBlock code="pnpm add github:jmanhart/manhart-ui" language="bash" />

<CodeBlock title="theme.ts" language="ts" code={source}>
  {highlighted}
</CodeBlock>
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- `code` is required even with `children`: it's what gets copied.
- No line numbers or line highlighting yet.
- `wrap` defaults to true (manhart.io's choice); pass `wrap={false}` for code where indentation matters more than fitting the width.
