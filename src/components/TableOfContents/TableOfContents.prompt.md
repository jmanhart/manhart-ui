<!-- GENERATED from TableOfContents.md — do not edit. Run `pnpm build:prompts`. -->

Use the `TableOfContents` component from manhart-ui (already installed in this project).

Scroll-spy in-page navigation. Takes explicit `items` or auto-collects elements matching `selector` (default `[data-toc-title]`) that have an `id`, highlights the section in view via IntersectionObserver, and smooth-scrolls on click. Renders `null` when there are no items. Positioning is the layout's job.

Import:
```tsx
import { TableOfContents } from "manhart-ui";
```

Props:

Extends `HTMLAttributes<HTMLElement>`; spread onto the root `<nav>`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `TocItem[]` | — | `{ id: string; label: string }[]`. Omit to auto-collect from the DOM. |
| `selector` | `string` | `"[data-toc-title]"` | CSS selector for auto-collection (only when `items` is omitted). |
| `rootMargin` | `string` | `"-20% 0px -60% 0px"` | IntersectionObserver `rootMargin` for active-section detection. |
| `smooth` | `boolean` | `true` | Smooth vs instant scroll on click. |
| `ariaLabel` | `string` | `"Table of contents"` | `aria-label` of the `<nav>`. |

Example:
```tsx
import { ContentLayout, TableOfContents } from "manhart-ui";

<ContentLayout sidebar={<TableOfContents smooth />} stickyLeft>
  <h2 id="install" data-toc-title="Install">Installation</h2>
  <p>…</p>
  <h2 id="usage" data-toc-title="Usage">Using the kit</h2>
  <p>…</p>
</ContentLayout>
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- Auto-collected targets need an `id`; `data-toc-title` alone is silently skipped.
- Default selector is `[data-toc-title]`, not `h2`; pass `selector="h2[id]"` to collect plain headings.
- `items` is read only as initial state; changing it later doesn't update the list — remount with a `key` to refresh.
- It is not sticky by itself; put it in a sticky container.
- Sticky header covering targets? Add `scroll-margin-top` to the headings.
- Uses effects → `"use client"` in Next.js RSC.
- Style via tokens; don't override `.mui-toc*` classes.
