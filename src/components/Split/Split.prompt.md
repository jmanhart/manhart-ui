<!-- GENERATED from Split.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Split` component from manhart-ui (already installed in this project).

Two columns side by side at a ratio, stacking into one column on narrow screens. The base two-column layout: a hero with copy beside its visual, media beside text, a sidebar beside content.

Import:
```tsx
import { Split } from "manhart-ui";
```

Props:

`SplitProps` extends the native `<div>` attributes, so `className`, `style`,
`id` and `aria-*` pass straight through.

| Prop | Type | Default | Description |
|---|---|---|---|
| `ratio` | `[number, number]` | `[1, 1]` | Column widths as fr weights, e.g. `[1, 2]` for one-third / two-thirds. |
| `gap` | `"sm" \| "md" \| "lg"` | `"md"` | Space between the columns, and between them once stacked: 16 / 32 / 64px. |
| `align` | `"start" \| "center" \| "end" \| "stretch"` | `"start"` | Vertical alignment of the two columns against each other. |
| `stackAt` | `"sm" \| "md" \| "lg" \| "never"` | `"md"` | Viewport width at or below which the columns stack: 40 / 48 / 64rem, or never. |
| `reverseOnStack` | `boolean` | `false` | When stacked, show the second column first. |
| `children` | `ReactNode` | — | Exactly two children: the first and second column. |

Example:
```tsx
import { Container, Section, Split } from "manhart-ui";

function Hero() {
  return (
    <Section spacing="lg">
      <Container size="xl">
        <Split ratio={[1.1, 1]} gap="lg" align="center">
          <div>
            <h1>Records</h1>
            <p>Everything on the shelf.</p>
          </div>
          <img src="/shelf.jpg" alt="The record shelf" />
        </Split>
      </Container>
    </Section>
  );
}
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- Exactly two children. A third child wraps onto a new row.
- `ratio` is fr weights, not percentages: `[1, 2]`, never `["33%", "67%"]`.
- Breakpoints follow the viewport, not the Split's own width; a Split in a narrow sidebar still sits side by side until the viewport narrows.
