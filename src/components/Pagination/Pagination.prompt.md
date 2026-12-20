<!-- GENERATED from Pagination.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Pagination` component from manhart-ui (already installed in this project).

Moves through pages of a list or table. Buttons that call `onPageChange`, or real links from `href(page)` (with `linkAs` for a router). Three layouts: numbered (collapses to compact on narrow screens), compact ("Page 5 of 20") and simple (previous / next only). Optional First / Last, a "Showing x–y of n" summary and a rows-per-page Select. Pages are 1-based; you own `page`.

Import:
```tsx
import { Pagination } from "manhart-ui";
```

Props:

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

Example:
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

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- Controlled: it renders `page`; it never changes it. Update `page` in `onPageChange` (or from the URL in link mode).
- Changing the page size should reset to page 1, or the current page may not exist any more.
- `numbered` and `compact` need `pageCount`; without it only Previous / Next render.
- `status: beta`.
