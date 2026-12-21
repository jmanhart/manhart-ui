---
name: Grid
category: Layout
status: stable
since: 0.65.0
import: 'import { Grid } from "manhart-ui";'
exports: [Grid, GridProps, GridCols, GridGap, GridElement]
related: [Split, Card, Container, Section]
---

# Grid

> Equal-width responsive columns for a set of like items: cards, tiles,
> thumbnails. Either a fixed column count that steps down on narrow screens,
> or as many columns as fit a minimum item width.

## When to use

- A row of cards or tiles that should wrap evenly.
- A gallery where the column count should follow the available width.

## When not to use

- Two columns of different content → use **`Split`**.
- Rows of data with headers → use **`Table`**.

## Import

```tsx
import { Grid } from "manhart-ui";
```

## Props — `GridProps`

`GridProps` extends the native element attributes, so `className`, `style`,
`id` and `aria-*` pass straight through.

| Prop | Type | Default | Description |
|---|---|---|---|
| `cols` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `3` | Columns at full width. Steps down to 2 at ≤64rem and 1 at ≤40rem. Ignored when `minItemWidth` is set. |
| `minItemWidth` | `string` | — | Fit as many columns as hold items at least this wide, e.g. `"16rem"`. Overrides `cols`. |
| `gap` | `"sm" \| "md" \| "lg"` | `"md"` | Space between items: 16 / 24 / 32px. |
| `as` | `"div" \| "ul" \| "ol" \| "section"` | `"div"` | The element to render. Use `ul`/`ol` for a list of items. |
| `children` | `ReactNode` | — | The items, one per cell. |

## Behavior

- Every column is `minmax(0, 1fr)`, so a long word can't widen one cell.
- `cols` steps down: 3 to 6 columns become 2 at ≤64rem; everything becomes 1
  at ≤40rem. `cols={2}` stays 2 until 40rem.
- `minItemWidth` uses `auto-fill`, so a short last row keeps the same cell
  width instead of stretching.
- As a `ul`/`ol`, list markers and padding are reset.

## Accessibility

- Use `as="ul"` with `<li>` children when the items are a list (search
  results, a collection), so screen readers announce the count.

## Theming

| Part | Token |
|---|---|
| Gap | `--space-4` / `--space-5` / `--space-6` |

`--grid-min` holds `minItemWidth`; `--grid-cols` holds the column count.

## Composition

- `Grid` › `Card` is the standard card row.
- Put it inside a `Container` so the grid shares the page's content width.

## Gotchas

- Steps follow the viewport, not the Grid's own width.
- `minItemWidth` takes a CSS length string (`"16rem"`), not a number.
- With `as="ul"`, the children must be `<li>`.

## Example

```tsx
import { Card, Grid } from "manhart-ui";

function Collection({ records }: { records: { id: string; title: string }[] }) {
  return (
    <Grid as="ul" cols={4}>
      {records.map((r) => (
        <li key={r.id}>
          <Card>{r.title}</Card>
        </li>
      ))}
    </Grid>
  );
}
```
