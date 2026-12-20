---
name: TableOfContents
category: Navigation
status: stable
since: 0.17.0
import: 'import { TableOfContents } from "manhart-ui";'
exports: [TableOfContents, TableOfContentsProps, TocItem]
related: [ContentLayout, Tabs, AppBar]
---

# TableOfContents

> Scroll-spy in-page navigation. Takes explicit `items` or auto-collects
> elements matching `selector` (default `[data-toc-title]`) that have an `id`,
> highlights the section in view via IntersectionObserver, and smooth-scrolls
> on click. Renders `null` when there are no items. Positioning is the
> layout's job.

## When to use

- Long pages with anchored sections (docs, articles, specs).

## When not to use

- Switching between views/panels → **`Tabs`**.
- Site-level navigation → **`AppBar`** / **`Sidebar`**.

## Import

```tsx
import { TableOfContents } from "manhart-ui";
```

## Props — `TableOfContentsProps`

Extends `HTMLAttributes<HTMLElement>`; spread onto the root `<nav>`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `TocItem[]` | — | `{ id: string; label: string }[]`. Omit to auto-collect from the DOM. |
| `selector` | `string` | `"[data-toc-title]"` | CSS selector for auto-collection (only when `items` is omitted). |
| `rootMargin` | `string` | `"-20% 0px -60% 0px"` | IntersectionObserver `rootMargin` for active-section detection. |
| `smooth` | `boolean` | `true` | Smooth vs instant scroll on click. |
| `ariaLabel` | `string` | `"Table of contents"` | `aria-label` of the `<nav>`. |

## Behavior

- Auto-collect runs once after mount (and when `items`/`selector` change) via `document.querySelectorAll(selector)`. Elements without an `id` are skipped. Label = `data-toc-title`, else `textContent`, else `id`.
- Content added after mount is not picked up unless `selector` changes or the component remounts.
- Active item: the first intersecting entry in an observer callback becomes active; it stays active until another target intersects (nothing is cleared on scroll-out). Initially none is active until a callback fires.
- Click: if `#id` exists, prevents default, `scrollIntoView({ block: "start" })`, and sets it active immediately. URL hash is **not** updated. If the target is missing, the native anchor jump happens.
- Renders `null` with zero items (including during SSR and first render when auto-collecting).

## Accessibility

- `<nav aria-label={ariaLabel}>` > `<ul>` > `<li>` > `<a href="#id">`.
- Active link gets `aria-current="true"`.

## Theming

Same look as vertical **`Tabs`**: a 1px `--divider` rail down the left of the
list; each link has a 2px left bar sitting on the rail — `--surface400` on
hover, `--link` when active. Links `--text-secondary`, hover / active
`--text-primary` (active weight 500); focus ring `--link`; spacing
`--space-1/3`. It stays a list of links (not a tablist), so screen readers
announce page navigation, not tabs.

## Composition

- `ContentLayout sidebar={<TableOfContents />} stickyLeft` — the layout handles stickiness.
- Mark headings with `id` + `data-toc-title="Short label"`.

## Gotchas

- Auto-collected targets need an `id`; `data-toc-title` alone is silently skipped.
- Default selector is `[data-toc-title]`, not `h2`; pass `selector="h2[id]"` to collect plain headings.
- `items` is read only as initial state; changing it later doesn't update the list — remount with a `key` to refresh.
- It is not sticky by itself; put it in a sticky container.
- Sticky header covering targets? Add `scroll-margin-top` to the headings.
- Uses effects → `"use client"` in Next.js RSC.
- Style via tokens; don't override `.mui-toc*` classes.

## Example

```tsx
import { ContentLayout, TableOfContents } from "manhart-ui";

<ContentLayout sidebar={<TableOfContents smooth />} stickyLeft>
  <h2 id="install" data-toc-title="Install">Installation</h2>
  <p>…</p>
  <h2 id="usage" data-toc-title="Usage">Using the kit</h2>
  <p>…</p>
</ContentLayout>
```
