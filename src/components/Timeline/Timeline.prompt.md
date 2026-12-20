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
| `card` | `boolean` | `false` | Each item's content sits on a card (`--timeline-card-bg`: page white in light, `--surface200` in the other themes; divider border, `--radius-md`); dots still centre on the titles. |
| `endCap` | `boolean` | `false` | A small dot closing the line below the last item. |
| `progress` | `boolean` | `false` | Scroll-linked: the line fills to the viewport's midline and the dots it passes turn solid. |
| `reveal` | `boolean` | `false` | Items below the fold fade up as they scroll in. Skipped under reduced motion. |
| `children` | `ReactNode` | — | `TimelineItem`s. |

Example:
```tsx
import { GlobeIcon, Prose, Timeline, TimelineItem } from "manhart-ui";

<Timeline endCap>
  <TimelineItem title="Jurassic Park" weight="major" icon={<GlobeIcon />} meta="1993 · Universal Pictures">
    <h4>Director</h4>
    <Prose>
      <ul>
        <li>A theme park of cloned dinosaurs.</li>
      </ul>
    </Prose>
  </TimelineItem>
  <TimelineItem title="Jaws" meta="1975 · Universal Pictures">
    <Prose><ul><li>A shark, a beach town, a bigger boat.</li></ul></Prose>
  </TimelineItem>
</Timeline>
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- `progress` / `reveal` attach listeners → **`"use client"`** in Next.js RSC when you turn them on.
- The line runs between items, so wrap nothing else inside `<Timeline>` but `TimelineItem`s.
- `status: beta`: per-item side overrides and media helpers may come later.
