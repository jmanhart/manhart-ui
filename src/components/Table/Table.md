---
name: Table
category: Data display
status: stable
since: 0.40.0
import: 'import { DataTable, type DataTableColumn, Table, TableHead, TableBody, TableRow, TableHeaderCell, TableCell } from "manhart-ui";'
exports: [Table, TableHead, TableBody, TableRow, TableHeaderCell, TableCell, DataTable, TableProps, TableSize, TableCellAlign, TableCellTone, TableRowProps, TableHeaderCellProps, TableCellProps, DataTableColumn, DataTableProps]
related: [List, Card, Badge]
---

# Table

> Ruled data tables. `DataTable` builds one from typed `columns` + `rows` —
> start there. The primitives (`Table`, `TableHead`, `TableBody`, `TableRow`,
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
import { DataTable, type DataTableColumn } from "manhart-ui";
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

`DataTableColumn<T>`:

| Field | Type | Default | Description |
|---|---|---|---|
| `key` | `string` | — | Column id; also the field read when there's no `cell`. |
| `header` | `ReactNode` | — | Header content. |
| `cell` | `(row: T, index: number) => ReactNode` | `row[key]` | Custom cell content. |
| `width` | `string \| number` | — | Column width (on the header cell). |
| `align` | `"start" \| "center" \| "end"` | `"start"` | `end` for numbers (also tabular figures). |
| `tone` | `"default" \| "strong" \| "muted"` | `"default"` | `strong` = primary text (identifiers), `muted` = tertiary. |
| `mono` | `boolean` | `false` | Monospace — code, ids, versions. |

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

## Accessibility

- Real `<table>` semantics; header cells are `scope="col"`.
- `onRowClick` rows are focusable (Tab) and activate with Enter / Space.
- Give the table a `caption` or an `aria-label` when there's no heading above it.

## Theming

Frame + rules `--divider`, frame radius `--radius-md`; header `--text-tertiary`, uppercase, 700; body
`--text-secondary`; `strong` `--text-primary`; `muted` `--text-tertiary`;
mono `--font-mono`; table background `--surface000`; header background
`--surface100`; hover / selected = `--text-primary` at 6 / 10%;
focus `--link`.

## Composition

- On the page or in a section. The table brings its own frame, so don't wrap it in a `Card`.
- Cells take any component: `Badge` for status, `TextLink` for links,
  `Button size="small"` for row actions.

## Gotchas

- Start with `DataTable`; drop to the primitives only for layouts it can't express (row groups, spans).
- Pass `rowKey` with a unique field; the index default breaks when rows reorder.
- `onRowClick` receives the row object, not an event. There is no `selectedKey`: highlight with `isRowSelected={(row) => row.id === selectedId}`.
- Don't put a `Select` / `Dropdown` in a cell — the scroll wrapper clips its menu.
- `stickyHeader` only sticks when the table itself scrolls: set `maxHeight` too.
- Don't put a Table inside a `Card` — the borders double up.
- `TableRow interactive` is visual only; add your own keyboard handling (DataTable's `onRowClick` already does).

## Example

```tsx
import { useState } from "react";
import { Badge, DataTable, type DataTableColumn } from "manhart-ui";

interface Member { id: string; name: string; role: string; seats: number }

const columns: DataTableColumn<Member>[] = [
  { key: "name", header: "Name", tone: "strong" },
  { key: "role", header: "Role", cell: (m) => <Badge text={m.role} size="small" /> },
  { key: "seats", header: "Seats", align: "end" },
];

const [selectedId, setSelectedId] = useState<string | null>(null);

<DataTable
  columns={columns}
  rows={members}
  rowKey="id"
  empty="No members yet."
  maxHeight="20rem"
  stickyHeader
  onRowClick={(m) => setSelectedId(m.id)}
  isRowSelected={(m) => m.id === selectedId}
/>
```
