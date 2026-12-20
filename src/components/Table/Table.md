---
name: Table
category: Data display
status: stable
since: 0.40.0
import: 'import { DataTable, type DataTableColumn, type TableSort, Table, TableHead, TableBody, TableRow, TableHeaderCell, TableCell } from "manhart-ui";'
exports: [Table, TableHead, TableBody, TableRow, TableHeaderCell, TableCell, DataTable, TableProps, TableSize, TableCellAlign, TableCellTone, TableRowProps, TableHeaderCellProps, TableCellProps, DataTableColumn, DataTableProps, TableSort, TableSortDirection]
related: [List, Card, Pill, Checkbox, Skeleton, Pagination]
---

# Table

> Ruled data tables. `DataTable` builds one from typed `columns` + `rows` —
> start there; it also does controlled sorting, checkbox row selection and
> skeleton loading rows. The primitives (`Table`, `TableHead`, `TableBody`, `TableRow`,
> `TableHeaderCell`, `TableCell`) are thin wrappers over the native elements
> for layouts DataTable doesn't model. Rows are ruled with `--divider`, the
> header is a small uppercase tertiary label, body text is secondary.

## When to use

- Tabular data with columns that line up: props, settings, records, stats.

## When not to use

- A single-column list of links / items → **`List`**.
- Key–value pairs in a card → a definition list or **`List`** dense rows.
- A layout grid — tables are for data only.

## Import

```tsx
import { DataTable, type DataTableColumn, type TableSort } from "manhart-ui";
// primitives:
import { Table, TableHead, TableBody, TableRow, TableHeaderCell, TableCell } from "manhart-ui";
```

## Props — `DataTableProps<T>`

Plus every `TableProps` prop below (`size`, `maxHeight`, `stickyHeader`, `caption`) and `<table>` attributes such as `aria-label` — all passed to `Table`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `columns` | `DataTableColumn<T>[]` | — | Column definitions (below). |
| `rows` | `T[]` | — | The data. |
| `rowKey` | `keyof T \| (row, index) => Key` | index | Row identity — pass a unique field. |
| `empty` | `ReactNode` | `"Nothing to show."` | Shown in one full-width row when `rows` is empty. |
| `onRowClick` | `(row: T, index: number) => void` | — | Rows become interactive: hover, focusable, Enter / Space / click call it with the **row**. |
| `isRowSelected` | `(row: T, index: number) => boolean` | — | Highlights matching rows; sets `aria-selected`. |
| `sort` | `TableSort \| null` | — | Current sort, `{ key, direction: "asc" \| "desc" }` (controlled). Sets `aria-sort` on that column's header. Rows are **not** reordered for you. |
| `onSortChange` | `(sort: TableSort \| null) => void` | — | A `sortable` header was activated. Cycles a column asc → desc → `null`; another column starts at asc. |
| `selection` | `readonly Key[]` | — | Selected row keys (the `rowKey` values, controlled). Passing it adds a leading checkbox column. |
| `onSelectionChange` | `(selection: Key[]) => void` | — | The next selection after a row checkbox or the select-all header toggles. |
| `rowLabel` | `(row: T, index: number) => string` | `"Select row N"` | Accessible name of each row's checkbox — name the row (`` `Select ${row.name}` ``). |
| `loading` | `boolean` | `false` | Renders `loadingRows` `Skeleton` rows instead of `rows`; sets `aria-busy` and disables select-all. |
| `loadingRows` | `number` | `5` | How many placeholder rows `loading` shows. |

`DataTableColumn<T>`:

| Field | Type | Default | Description |
|---|---|---|---|
| `key` | `string` | — | Column id; the field read when there's no `cell`, and the sort key reported to `onSortChange`. |
| `header` | `ReactNode` | — | Header content. |
| `cell` | `(row: T, index: number) => ReactNode` | `row[key]` | Custom cell content. |
| `width` | `string \| number` | — | Column width (on the header cell). |
| `align` | `"start" \| "center" \| "end"` | `"start"` | `end` for numbers (also tabular figures). |
| `tone` | `"default" \| "strong" \| "muted"` | `"default"` | `strong` = primary text (identifiers), `muted` = tertiary. |
| `mono` | `boolean` | `false` | Monospace — code, ids, versions. |
| `sortable` | `boolean` | `false` | Header becomes a sort button (needs `sort` + `onSortChange`). |

`TableProps` (extends `<table>` attributes):

| Prop | Type | Default | Description |
|---|---|---|---|
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Cell padding + type (13 / 14 / 16px). |
| `maxHeight` | `string \| number` | — | Caps the height: a CSS length (`"20rem"`) or a number of px (`320`). The table scrolls vertically past it. |
| `stickyHeader` | `boolean` | `false` | Header stays visible while the table scrolls. Needs `maxHeight`. |
| `caption` | `ReactNode` | — | Visible caption above; names the table. |

`TableRow`: `selected`, `interactive` (hover + pointer only). `TableHeaderCell`:
`align` (`scope="col"` by default). `TableCell`: `align`, `tone`, `mono`. All
accept their native element's attributes (`colSpan`, `style`, …).

## Behavior

- Always framed: one `--divider` border with rounded corners around the
  whole table; the last row's rule is dropped so the bottom edge isn't doubled.
- The table sits in a scroll wrapper; wide tables scroll sideways instead of
  breaking the layout, and `maxHeight` makes it scroll vertically.
- Every table has a `--surface000` background and an opaque `--surface100`
  header (so a sticky header covers rows scrolling under it).
- Wide tables scroll sideways inside the frame at any viewport; the sticky
  header keeps its opaque `--surface100` background in every theme.
- Dates: plain columns (default `align`); use `align: "end"` only for
  numbers you compare (counts, amounts).
- Cell content is vertically centred; a tall cell grows the row and the
  rest of the row stays centred against it.
- Hover / selected tint the row with `--text-primary` (6% / 10%), so they
  read in every theme.
- **Sorting** is controlled and presentational: a `sortable` header renders
  its label as a button with a two-chevron indicator (both faint when
  unsorted, only the active direction when sorted). Activating it calls
  `onSortChange` with the next state; you sort `rows` (client- or server-side).
- **Selection**: `selection` adds a shrink-to-fit first column of small
  `Checkbox`es (medium in `size="large"`). Selected rows get the selected
  tint. The header checkbox is checked when every visible row is selected,
  indeterminate when some are; activating it adds all visible rows (keeping
  keys not on screen, e.g. other pages) or, when all are selected, removes
  just the visible ones. Clicking the checkbox cell's padding toggles too,
  and never counts as an `onRowClick`.
- **Loading**: placeholder bars are one text line tall (1em + line-height
  slack), with ragged widths, aligned like the column (`end` bars hug the
  right edge). The checkbox column shows a box-sized placeholder. The header
  stays real so the layout doesn't shift.

## Accessibility

- Real `<table>` semantics; header cells are `scope="col"`.
- While the frame scrolls (wide table, or `maxHeight`), it takes focus (Tab) so
  the keyboard can scroll it.
- `onRowClick` rows are focusable (Tab) and activate with Enter / Space.
  Keys pressed on a control inside the row (a checkbox, a button) stay with
  that control.
- Sortable headers are native `<button>`s (Tab, Enter / Space). The sorted
  column's `<th>` has `aria-sort="ascending" | "descending"`; other columns
  have none (one sorted column at a time).
- Row checkboxes are named by `rowLabel` (default "Select row N"); the
  header checkbox is "Select all rows" and exposes the native mixed state.
- `loading` sets `aria-busy="true"` on the table; placeholder rows are
  `aria-hidden`.
- Give the table a `caption` or an `aria-label` when there's no heading above it.

## Theming

Frame + rules `--divider`, frame radius `--radius-md`; header `--text-tertiary`, uppercase, 700; body
`--text-secondary`; `strong` `--text-primary`; sortable header hover / sorted
`--text-primary`, unsorted indicator at 45%; checkboxes per `Checkbox`;
loading bars per `Skeleton`; `muted` `--text-tertiary`;
mono `--font-mono`; table background `--surface000`; header background
`--surface100`; hover / selected = `--text-primary` at 6 / 10%;
focus `--link`.

## Composition

- On the page or in a section. The table brings its own frame, so don't wrap it in a `Card`.
- Cells take any component: `Pill` for status, `TextLink` for links,
  `Button size="small"` for row actions.

## Gotchas

- Start with `DataTable`; drop to the primitives only for layouts it can't express (row groups, spans).
- Pass `rowKey` with a unique field; the index default breaks when rows reorder.
- `onRowClick` receives the row object, not an event. There is no `selectedKey`: highlight with `isRowSelected={(row) => row.id === selectedId}`.
- `sort` doesn't reorder anything — pass the rows already sorted (`useMemo` on `sort`). Setting `sortable` without `onSortChange` gives a button that does nothing.
- `selection` holds `rowKey` values with their original type (`rowKey="id"` with numeric ids → numbers). With the index default, keys shift when rows sort or page — always pass `rowKey` with `selection`.
- Multi-row checkbox selection (`selection`) and single "current row" highlight (`isRowSelected`) are separate; both use the selected tint.
- Don't put a `Select` / `Dropdown` in a cell — the scroll wrapper clips its menu.
- `stickyHeader` only sticks when the table itself scrolls: set `maxHeight` too.
- Don't put a Table inside a `Card` — the borders double up.
- `TableRow interactive` is visual only; add your own keyboard handling (DataTable's `onRowClick` already does).

## Example

```tsx
import { useMemo, useState, type Key } from "react";
import { Pill, DataTable, type DataTableColumn, type TableSort } from "manhart-ui";

interface Member { id: string; name: string; role: string; seats: number }
// From your data hook: `members` is [] until loaded, `isLoading` while fetching.
declare const members: Member[];
declare const isLoading: boolean;

const columns: DataTableColumn<Member>[] = [
  { key: "name", header: "Name", tone: "strong", sortable: true },
  { key: "role", header: "Role", cell: (m) => <Pill text={m.role} size="small" /> },
  { key: "seats", header: "Seats", align: "end", sortable: true },
];

const [sort, setSort] = useState<TableSort | null>({ key: "name", direction: "asc" });
const [selection, setSelection] = useState<Key[]>([]);

const sorted = useMemo(() => {
  if (!sort) return members;
  const k = sort.key as "name" | "seats";
  const sign = sort.direction === "asc" ? 1 : -1;
  return [...members].sort((a, b) =>
    sign * (k === "seats" ? a.seats - b.seats : a.name.localeCompare(b.name)),
  );
}, [members, sort]);

<DataTable
  columns={columns}
  rows={sorted}
  rowKey="id"
  empty="No members yet."
  loading={isLoading}
  maxHeight="20rem"
  stickyHeader
  sort={sort}
  onSortChange={setSort}
  selection={selection}
  onSelectionChange={setSelection}
  rowLabel={(m) => `Select ${m.name}`}
/>
```
