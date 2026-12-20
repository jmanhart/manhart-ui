---
name: Pagination
category: Navigation
status: beta
since: 0.58.0
import: 'import { Pagination } from "manhart-ui";'
exports: [Pagination, paginationRange, PaginationProps, PaginationVariant, PaginationSize]
related: [DataTable, Table, Select]
---

# Pagination

> Moves through pages of a list or table. Buttons that call `onPageChange`,
> or real links from `href(page)` (with `linkAs` for a router). Three layouts:
> numbered (collapses to compact on narrow screens), compact ("Page 5 of 20")
> and simple (previous / next only). Optional First / Last, a "Showing x–y of
> n" summary and a rows-per-page Select. Pages are 1-based; you own `page`.

## When to use

- Under a `DataTable` or list with more rows than fit on a page.
- Blog or feed archives: `variant="simple"` with "Newer" / "Older" links.
- Search results with a known total.

## When not to use

- Infinite feeds where users don't need to return to a position → load more on scroll.
- Moving between steps of a form → a stepper or plain Back / Continue buttons.
- Fewer than two pages → render nothing.

## Import

```tsx
import { Pagination } from "manhart-ui";
```

## Props — `PaginationProps`

Also accepts any `HTMLAttributes<HTMLElement>`, spread on the `<nav>`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `page` | `number` | — | **Required.** The current page, 1-based. Clamped to `1…pageCount`. |
| `pageCount` | `number` | — | Total pages. Required for `numbered` / `compact`; optional for `simple`. |
| `onPageChange` | `(page: number) => void` | — | Button mode: called with the page to go to. |
| `href` | `(page: number) => string` | — | Link mode: every control is a link to `href(page)`. |
| `linkAs` | `ElementType` | `"a"` | Link component in link mode, e.g. React Router's `Link`. |
| `linkProp` | `string` | `"href"` | Which prop `linkAs` takes the URL in; `"to"` for React Router. |
| `variant` | `"numbered" \| "compact" \| "simple"` (`PaginationVariant`) | `"numbered"` | Layout; see Behavior. |
| `siblings` | `number` | `1` | Pages either side of the current one (numbered). |
| `showFirstLast` | `boolean` | `false` | Add « First and Last » controls (needs `pageCount`). |
| `hasNext` | `boolean` | — | `simple` without `pageCount`: whether Next is enabled. |
| `prevLabel` / `nextLabel` | `ReactNode` | `"Previous"` / `"Next"` | Step labels, e.g. `"Newer"` / `"Older"`. |
| `total` | `number` | — | Total items; with `pageSize` shows "Showing 41–50 of 312" ("No results" at 0). |
| `pageSize` | `number` | — | Items per page, for the summary and the size Select. |
| `pageSizeOptions` | `number[]` | — | With `onPageSizeChange`, adds a "Rows per page" Select. |
| `onPageSizeChange` | `(size: number) => void` | — | Called with the new page size. Reset `page` to 1 in it. |
| `size` | `"small" \| "medium"` (`PaginationSize`) | `"medium"` | Control height 30 / 36px. |
| `aria-label` | `string` | `"Pagination"` | Names the nav landmark; change it when a page has two. |

`paginationRange(page, pageCount, siblings?)` is exported too: the page
numbers and ellipses the numbered layout shows, for custom renderings.

## Behavior

- **Numbered:** ‹ Previous · 1 … 4 **5** 6 … 20 · Next ›. Always the first and last page, `siblings` either side of the current one, an ellipsis per gap. Past 7 pages the count of slots stays constant, so the control never changes width while you page.
- **Compact:** ‹ Previous · Page 5 of 20 · Next ›.
- **Simple:** ‹ Previous · Next › only. Without `pageCount`, Next is enabled by `hasNext`.
- **Narrow screens (≤480px):** numbered collapses to compact; step labels hide visually (kept for screen readers), leaving the chevrons.
- At the ends, Previous / First (page 1) and Next / Last (last page) are disabled: `disabled` buttons, or `aria-disabled` spans in link mode.
- Clicking the current page does nothing.
- The summary, list and size Select wrap onto separate lines when space runs out.

## Accessibility

- `<nav aria-label="Pagination">` landmark wrapping a `<ul>`.
- Current page: `aria-current="page"`. Page controls are named "Page 4"; First / Last are named "First page" / "Last page".
- The compact "Page x of n" status is `aria-live="polite"`, so page changes are announced.
- Ellipses are `aria-hidden`.
- Two paginations on one page (above and below a table)? Give them different `aria-label`s.

## Theming

`--surface100` (hover), `--surface300` (current page), `--divider` (hover
border), `--text-primary` / `--text-secondary` / `--text-tertiary`,
`--radius-sm`, `--link` (focus ring), `--space-1…5`, `--duration-fast`,
`--ease-standard`. Tunable on `.mui-pagination`: `--mui-pagination-h`
(control height).

## Composition

- Under a `DataTable`: slice the rows yourself (`rows.slice((page - 1) * size, page * size)`), pass `total`, `pageSize`, `pageSizeOptions`.
- Blog archive: `variant="simple" prevLabel="Newer" nextLabel="Older" href={(p) => \`/blog/page/${p}\`}`.
- React Router: `linkAs={Link} linkProp="to" href={(p) => \`?page=${p}\`}`.

## Gotchas

- Controlled: it renders `page`; it never changes it. Update `page` in `onPageChange` (or from the URL in link mode).
- Changing the page size should reset to page 1, or the current page may not exist any more.
- `numbered` and `compact` need `pageCount`; without it only Previous / Next render.
- `status: beta`.

## Example

```tsx
import { Pagination } from "manhart-ui";

const [page, setPage] = useState(1);
const [size, setSize] = useState(10);

<Pagination
  page={page}
  pageCount={Math.ceil(rows.length / size)}
  onPageChange={setPage}
  total={rows.length}
  pageSize={size}
  pageSizeOptions={[10, 25, 50]}
  onPageSizeChange={(n) => {
    setSize(n);
    setPage(1);
  }}
/>
```
