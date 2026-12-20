---
name: Breadcrumbs
category: Navigation
status: stable
since: 0.60.0
import: 'import { Breadcrumbs } from "manhart-ui";'
exports: [Breadcrumbs, BreadcrumbsProps, BreadcrumbItem, BreadcrumbsSize]
related: [Pagination, Popover, TextLink]
---

# Breadcrumbs

> Where the current page sits: Home › Components › Combobox. A `nav` with an
> ordered list; the last item is the current page. Past `maxItems` the middle
> levels collapse into a "…" menu of links; on phones only a "‹ Parent" back
> link shows. Router-friendly via `linkAs` + `linkProp`.

## When to use

- Pages two or more levels deep in a hierarchy (docs, file browsers, settings, shop categories).
- Detail pages reached from a list, to get back up a level.

## When not to use

- Flat sites with one level → no breadcrumbs.
- Step-by-step flows → a stepper; breadcrumbs show place, not progress.
- The page's main navigation → `Sidebar` / `AppBar`.

## Import

```tsx
import { Breadcrumbs } from "manhart-ui";
```

## Props — `BreadcrumbsProps`

Also accepts any `HTMLAttributes<HTMLElement>`, spread on the `<nav>`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `BreadcrumbItem[]` (`{ label: ReactNode; href?: string }`) | — | **Required.** The trail, root first; the last item is the current page. |
| `maxItems` | `number` | `4` | Past this many, keep the root and the last `maxItems − 2`; the rest go in a "…" menu. |
| `linkAs` | `ElementType` | `"a"` | Link component, e.g. React Router's `Link`. |
| `linkProp` | `string` | `"href"` | Which prop `linkAs` takes the URL in; `"to"` for React Router. |
| `backOnMobile` | `boolean` | `true` | At ≤640px show only "‹ Parent" (the nearest ancestor with an `href`). |
| `size` | `"small" \| "medium"` (`BreadcrumbsSize`) | `"medium"` | Text 13 / 15px. |
| `aria-label` | `string` | `"Breadcrumb"` | Names the landmark. |

## Behavior

- The last item always renders as text with `aria-current="page"`, even if it has an `href`.
- Items without an `href` render as muted text (a level with no page of its own).
- Separators are chevrons (›).
- Collapse: "…" is a button opening a `Popover` (non-sheet) listing the hidden levels as links; following one closes it.
- Phones: the list hides and "‹ {parent label}" links to the nearest earlier item with an `href`. If none has one, the full trail stays.
- The trail wraps onto more lines rather than overflowing; a long current-page label truncates with an ellipsis.

## Accessibility

- `<nav aria-label="Breadcrumb">` around an `<ol>`.
- Separators are `aria-hidden`.
- "…" is named "Show N more levels" and opens a labelled dialog ("Hidden levels").

## Theming

`--text-secondary` (links), `--text-primary` (hover, current page),
`--text-tertiary` (separators, text-only levels), `--surface200` ("…" hover),
`--surface100` (menu hover), `--radius-sm`, `--link` (focus ring),
`--space-1…3`, `--duration-fast`, `--ease-standard`; the menu uses Popover's
tokens.

## Composition

- Docs or file browser header above the page title.
- With React Router: `linkAs={Link} linkProp="to"`.
- In a shop: category levels with `href`, the product as the last item.

## Gotchas

- Pass the current page as the last item; Breadcrumbs doesn't read the URL.
- `maxItems` below 3 disables collapsing (there'd be nothing to show around "…").
- The "…" menu uses Popover → **`"use client"`** in Next.js RSC.

## Example

```tsx
import { Breadcrumbs } from "manhart-ui";

<Breadcrumbs
  items={[
    { label: "Home", href: "/" },
    { label: "Components", href: "/components" },
    { label: "Breadcrumbs" },
  ]}
/>
```
