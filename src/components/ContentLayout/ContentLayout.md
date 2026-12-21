---
name: ContentLayout
category: Layout
status: stable
since: 0.17.0
import: 'import { ContentLayout } from "manhart-ui";'
exports: [ContentLayout, ContentLayoutProps, ProseWidth]
related: [Split, Container, TableOfContents, Sidebar]
---

# ContentLayout

> The page-body shell. `variant="split"` (default) is a `Split` with a
> `sidebar` rail beside the `children` column at a ratio (default 1:2) and an
> optional sticky rail; `variant="prose"` renders one centered column capped
> to a reading measure. Split collapses to a single column at ≤48rem.

## When to use

- A docs/article page with a left rail (TOC, filters) beside content.
- A centered reading column for long-form text.

## When not to use

- App-level navigation rail with its own chrome → **`Sidebar`**.
- Two columns without a rail (a hero, media beside text) → **`Split`**.
- Grids of cards → **`Grid`**.

## Import

```tsx
import { ContentLayout } from "manhart-ui";
```

## Props — `ContentLayoutProps`

Extends `HTMLAttributes<HTMLDivElement>`; spread onto the root `<div>`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `"split" \| "prose"` | `"split"` | Sidebar + content, or a single centered column. |
| `sidebar` | `ReactNode` | — | Left-rail content. Split only. |
| `leftRatio` | `number` | `1` | Sidebar flex-grow (`flex: <n> 1 0`). Split only. |
| `rightRatio` | `number` | `2` | Content flex-grow. Split only. |
| `stickyLeft` | `boolean` | `false` | Sidebar sticks while content scrolls. Split only. |
| `maxWidth` | `"narrow" \| "standard" \| "medium" \| "wide"` (`ProseWidth`) | `"standard"` | Prose column cap: 48ch / 68ch / 90ch / `--container-lg`. Prose only. |
| `children` | `ReactNode` | — | Main content. |

## Behavior

- Split: flex row, `align-items: flex-start`, `--space-6` gap. Sidebar is an `<aside>`, content a `<div>`; both `min-width: 0`.
- The `<aside>` is always rendered in split, even when `sidebar` is empty (it still takes its ratio of width).
- `stickyLeft`: `position: sticky; top: var(--mui-content-sticky-top, var(--space-6))`.
- ≤48rem: split stacks vertically (sidebar first) and the sticky rail becomes static.
- Prose: `margin-inline: auto` + `max-width` per `maxWidth`. No sidebar rendered.
- Ignored props: `sidebar`/ratios/`stickyLeft` in prose; `maxWidth` in split.

## Accessibility

- Sidebar renders as `<aside>` (complementary landmark). Wrap the page in your own `<main>`; the layout adds none.

## Theming

`--space-6` (gap and default sticky offset), `--container-lg` (wide prose).
Override sticky offset with the custom property `--mui-content-sticky-top`
(e.g. the AppBar height) on the root or an ancestor.

## Composition

- `sidebar={<TableOfContents />}` + `stickyLeft` for a docs page.
- Below a sticky `AppBar`: set `style={{ "--mui-content-sticky-top": "5rem" } as CSSProperties}`.

## Gotchas

- Prose width is `maxWidth="narrow|standard|medium|wide"`, not a CSS length.
- `sidebar` is a prop, not the first child; `children` is always the main column.
- Ratios are flex-grow numbers (`leftRatio={1} rightRatio={3}`), not percentages.
- Sticky only works if no ancestor has `overflow: hidden/auto`.
- No padding is added; provide page gutters yourself.
- Style via tokens / `--mui-content-sticky-top`; don't override `.mui-content*` classes.

## Example

```tsx
import type { CSSProperties } from "react";
import { ContentLayout, TableOfContents } from "manhart-ui";

<ContentLayout
  sidebar={<TableOfContents />}
  stickyLeft
  leftRatio={1}
  rightRatio={3}
  style={{ "--mui-content-sticky-top": "5rem" } as CSSProperties}
>
  <article>
    <h2 id="intro" data-toc-title="Intro">Introduction</h2>
    <p>…</p>
  </article>
</ContentLayout>
```
