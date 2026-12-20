<!-- GENERATED from Timeline.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Timeline` component from manhart-ui (already installed in this project).

A vertical line of dated events, ported from manhart.io. `Timeline` is an `<ol>`; each `TimelineItem` is an `<li>` with a dot on the line, a title, an optional `meta` line and a body. Two variants: `rail` (default — the line down the left, as on the resume) and `alternating` (a centred line with items swapping sides, as on the main page).

Import:
```tsx
import { Timeline, TimelineItem } from "manhart-ui";
```

Props:

Extends `HTMLAttributes<HTMLOListElement>`; spread onto the root `<ol>`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `"rail" \| "alternating"` (`TimelineVariant`) | `"rail"` | Line down the left / centred line with alternating sides. |
| `endCap` | `boolean` | `false` | A small dot closing the line below the last item. |
| `progress` | `boolean` | `false` | Scroll-linked: the line fills to the viewport's midline and the dots it passes turn solid. |
| `reveal` | `boolean` | `false` | Items below the fold fade up as they scroll in. Skipped under reduced motion. |
| `children` | `ReactNode` | — | `TimelineItem`s. |

Example:
```tsx
import { Timeline, TimelineItem, Prose } from "manhart-ui";

<Timeline endCap>
  <TimelineItem title="Anduril" href="https://www.anduril.com" weight="major" icon={<img src="/anduril.svg" alt="" />} meta="Apr 2026 – Present · Seattle, WA">
    <h4>Senior Product Designer</h4>
    <Prose>
      <ul>
        <li>Software for autonomous systems.</li>
      </ul>
    </Prose>
  </TimelineItem>
  <TimelineItem title="Sentry" meta="2019 – 2026 · Seattle, WA">
    <Prose><ul><li>Design systems and developer tooling.</li></ul></Prose>
  </TimelineItem>
</Timeline>
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- `progress` / `reveal` attach listeners → **`"use client"`** in Next.js RSC when you turn them on.
- The line runs between items, so wrap nothing else inside `<Timeline>` but `TimelineItem`s.
- `status: beta`: per-item side overrides and media helpers may come later.
