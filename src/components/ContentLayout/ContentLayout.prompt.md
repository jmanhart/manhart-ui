<!-- GENERATED from ContentLayout.md — do not edit. Run `pnpm build:prompts`. -->

Use the `ContentLayout` component from manhart-ui (already installed in this project).

The page-body shell. `variant="split"` (default) is a `Split` with a `sidebar` rail beside the `children` column at a ratio (default 1:2) and an optional sticky rail; `variant="prose"` renders one centered column capped to a reading measure. Split collapses to a single column at ≤48rem.

Import:
```tsx
import { ContentLayout } from "manhart-ui";
```

Props:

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

Example:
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

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- Prose width is `maxWidth="narrow|standard|medium|wide"`, not a CSS length.
- `sidebar` is a prop, not the first child; `children` is always the main column.
- Ratios are flex-grow numbers (`leftRatio={1} rightRatio={3}`), not percentages.
- Sticky only works if no ancestor has `overflow: hidden/auto`.
- No padding is added; provide page gutters yourself.
- Style via tokens / `--mui-content-sticky-top`; don't override `.mui-content*` classes.
