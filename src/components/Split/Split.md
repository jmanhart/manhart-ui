---
name: Split
category: Layout
status: stable
since: 0.65.0
import: 'import { Split } from "manhart-ui";'
exports: [Split, SplitProps, SplitGap, SplitAlign, SplitStackAt]
related: [ContentLayout, Grid, Container, Section]
---

# Split

> Two columns side by side at a ratio, stacking into one column on narrow
> screens. The base two-column layout: a hero with copy beside its visual, media
> beside text, a sidebar beside content.

## When to use

- Exactly two columns that should sit side by side and stack on mobile.
- A hero or feature row where the two sides need vertical centring.

## When not to use

- A page with a navigation or table-of-contents rail → use **`ContentLayout`**, which adds the sticky rail.
- Three or more like items → use **`Grid`**.

## Import

```tsx
import { Split } from "manhart-ui";
```

## Props — `SplitProps`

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

## Behavior

- A CSS grid with `minmax(0, <n>fr)` columns, so long content (code, URLs)
  can't push a column wider than its share.
- Stacks to one column at the `stackAt` breakpoint. `reverseOnStack` only
  changes the visual order when stacked; the DOM order (and reading order)
  stays first, second.

## Accessibility

- Purely structural. Keep the DOM order the reading order: `reverseOnStack`
  moves the second column up visually only.

## Theming

| Part | Token |
|---|---|
| Gap | `--space-4` / `--space-6` / `--space-10` |

The columns are set inline as `--split-columns`. Breakpoints are fixed rem
values; media queries can't read tokens.

## Composition

- `Section` › `Container` › `Split` is the standard hero.
- `ContentLayout variant="split"` is a Split with a sidebar rail and an
  optional sticky rail; prefer it for docs-style pages.

## Gotchas

- Exactly two children. A third child wraps onto a new row.
- `ratio` is fr weights, not percentages: `[1, 2]`, never `["33%", "67%"]`.
- Breakpoints follow the viewport, not the Split's own width; a Split in a narrow sidebar still sits side by side until the viewport narrows.

## Example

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
