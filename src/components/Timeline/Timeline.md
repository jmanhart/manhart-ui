---
name: Timeline
category: Data display
status: beta
since: 0.52.0
import: 'import { Timeline, TimelineItem } from "manhart-ui";'
exports: [Timeline, TimelineItem, TimelineProps, TimelineItemProps, TimelineVariant, TimelineWeight]
related: [List, Prose, TableOfContents]
---

# Timeline

> A vertical line of dated events, ported from manhart.io. `Timeline` is an
> `<ol>`; each `TimelineItem` is an `<li>` with a dot on the line, a title, an
> optional `meta` line and a body. Two variants: `rail` (default — the line
> down the left, as on the resume) and `alternating` (a centred line with items
> swapping sides, as on the main page).

## When to use

- Career history, release notes / changelogs, project milestones, a life log.
- Anything read top to bottom where the order in time is the point.

## When not to use

- Unordered or sortable rows → **`List`** or **`DataTable`**.
- Steps the user moves through (a wizard) → not a timeline.

## Import

```tsx
import { Timeline, TimelineItem } from "manhart-ui";
```

## Props — `TimelineProps`

Extends `HTMLAttributes<HTMLOListElement>`; spread onto the root `<ol>`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `"rail" \| "alternating"` (`TimelineVariant`) | `"rail"` | Line down the left / centred line with alternating sides. |
| `card` | `boolean` | `false` | Each item's content sits on a card (`--timeline-card-bg`: page white in light, `--surface200` in the other themes; divider border, `--radius-md`); dots still centre on the titles. |
| `endCap` | `boolean` | `false` | A small dot closing the line below the last item. |
| `progress` | `boolean` | `false` | Scroll-linked: the line fills to the viewport's midline and the dots it passes turn solid. |
| `reveal` | `boolean` | `false` | Items below the fold fade up as they scroll in. Skipped under reduced motion. |
| `children` | `ReactNode` | — | `TimelineItem`s. |

## Props — `TimelineItemProps`

Extends `LiHTMLAttributes<HTMLLIElement>` (minus `title`); spread onto the `<li>`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `ReactNode` | — | **Required.** The event: company, version, milestone. |
| `titleAs` | `ElementType` | `"h3"` | Heading element for the title. |
| `href` | `string` | — | Links the title. |
| `meta` | `ReactNode` | — | Secondary line under the title: date range, location. |
| `weight` | `"micro" \| "minor" \| "major"` (`TimelineWeight`) | `"minor"` | Dot size 8 / 12 / 32px. `micro` also shrinks the title. |
| `icon` | `ReactNode` | — | Shown inside a `major` dot (a kit icon or `<img>`; 18px). |
| `children` | `ReactNode` | — | Body: roles, bullets, notes, media. |

## Behavior

- The line is pure CSS: each item draws a segment from its dot to the next
  dot, so it renders server-side and ends exactly on the last dot (or the cap).
- Every dot centres on the title's first line (`--mui-timeline-inset` +
  `--h3-line-height / 2`), for every weight and with `card`.
- `alternating` alternates by item order (odd left and right-aligned, even
  right). At ≤600px it collapses to the rail.
- `progress` measures the dots on scroll / resize (rAF-throttled, any scroll
  container) and sets `--mui-timeline-fill-top` / `--mui-timeline-fill`;
  active dots get `.mui-timeline__dot--active`.
- `reveal` only hides items after hydration; items already on screen stay
  visible, so there is never a flash or hidden content without JavaScript.

## Accessibility

- Ordered list semantics; dots and the cap are `aria-hidden`.
- Title is a real heading (`h3` by default); set `titleAs` to fit the page's
  outline (e.g. `"h2"` when items are the page's sections).
- Reduced motion: transitions zero via the motion tokens and `reveal` is skipped.

## Theming

`--divider` (line, resting dot border), `--surface000` (dot fill),
`--text-primary` (title, progress fill, active dots, icon), `--text-secondary`
(body), `--text-tertiary` (meta), `--h3-size`, `--h3-line-height`, `--p-size`,
`--space-2/5/6/7`, `--duration-*`, `--ease-*`.

`card`: `--timeline-card-bg`, `--card-shadow`, `--radius-md`,
`--border-width`, `--space-4/5`.

Tunable on the root: `--mui-timeline-axis` (line x), `--mui-timeline-inset`
(space above titles; the card's top padding), `--mui-timeline-gap`
(space between items), `--mui-timeline-line` (line width),
`--mui-timeline-indent` (content start, rail).

## Composition

- Resume / filmography: `weight="major"` + `icon` for each entry, roles as `<h4>` + a
  `Prose` bullet list in the body, `endCap`.
- Changelog: `card`, one item per version — `title="v0.52.0"`, `meta` = date, body =
  `Prose` with `h4` group headings and lists. Pass `id` + `data-toc-title` to
  feed a `TableOfContents`.
- Life log / main page: `variant="alternating"` with `progress` and `reveal`;
  `micro` items for small events between bigger ones.

## Gotchas

- `progress` / `reveal` attach listeners → **`"use client"`** in Next.js RSC
  when you turn them on.
- The line runs between items, so wrap nothing else inside `<Timeline>` but
  `TimelineItem`s.
- `status: beta`: per-item side overrides and media helpers may come later.

## Example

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
