<!-- GENERATED from Table.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Table` component from manhart-ui (already installed in this project).

Ruled data tables. `DataTable` builds one from typed `columns` + `rows` — start there; it also does controlled sorting, checkbox row selection and skeleton loading rows. The primitives (`Table`, `TableHead`, `TableBody`, `TableRow`, `TableHeaderCell`, `TableCell`) are thin wrappers over the native elements for layouts DataTable doesn't model. Rows are ruled with `--divider`, the header is a small uppercase tertiary label, body text is secondary.

Import:
```tsx
import { DataTable, type DataTableColumn, type TableSort, Table, TableHead, TableBody, TableRow, TableHeaderCell, TableCell } from "manhart-ui";
```

Props:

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

Example:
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

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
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
