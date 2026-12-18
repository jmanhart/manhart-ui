<!-- GENERATED from Table.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Table` component from manhart-ui (already installed in this project).

Ruled data tables. `DataTable` builds one from typed `columns` + `rows` — start there. The primitives (`Table`, `TableHead`, `TableBody`, `TableRow`, `TableHeaderCell`, `TableCell`) are thin wrappers over the native elements for layouts DataTable doesn't model. Rows are ruled with `--divider`, the header is a small uppercase tertiary label, body text is secondary.

Import:
```tsx
import { DataTable, type DataTableColumn } from "manhart-ui";
```

Example:
```tsx
import { Badge, DataTable, type DataTableColumn } from "manhart-ui";

interface Member { id: string; name: string; role: string; seats: number }

const columns: DataTableColumn<Member>[] = [
  { key: "name", header: "Name", tone: "strong" },
  { key: "role", header: "Role", cell: (m) => <Badge text={m.role} size="small" /> },
  { key: "seats", header: "Seats", align: "end" },
];

<DataTable columns={columns} rows={members} rowKey="id" empty="No members yet." />
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- Start with `DataTable`; drop to the primitives only for layouts it can't express (row groups, spans).
- Pass `rowKey` with a unique field; the index default breaks when rows reorder.
- `onRowClick` receives the row object, not an event.
- Don't put a `Select` / `Dropdown` in a cell — the scroll wrapper clips its menu.
- `stickyHeader` only sticks when the table itself scrolls: set `maxHeight` too. The sticky header background is `--surface000`.
- Use `variant="flush"` inside a `Card`, or the two borders double up.
- `TableRow interactive` is visual only; add your own keyboard handling (DataTable's `onRowClick` already does).
