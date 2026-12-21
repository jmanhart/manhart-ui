<!-- GENERATED from Grid.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Grid` component from manhart-ui (already installed in this project).

Equal-width responsive columns for a set of like items: cards, tiles, thumbnails. Either a fixed column count that steps down on narrow screens, or as many columns as fit a minimum item width.

Import:
```tsx
import { Grid } from "manhart-ui";
```

Props:

`GridProps` extends the native element attributes, so `className`, `style`,
`id` and `aria-*` pass straight through.

| Prop | Type | Default | Description |
|---|---|---|---|
| `cols` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `3` | Columns at full width. Steps down to 2 at ≤64rem and 1 at ≤40rem. Ignored when `minItemWidth` is set. |
| `minItemWidth` | `string` | — | Fit as many columns as hold items at least this wide, e.g. `"16rem"`. Overrides `cols`. |
| `gap` | `"sm" \| "md" \| "lg"` | `"md"` | Space between items: 16 / 24 / 32px. |
| `as` | `"div" \| "ul" \| "ol" \| "section"` | `"div"` | The element to render. Use `ul`/`ol` for a list of items. |
| `children` | `ReactNode` | — | The items, one per cell. |

Example:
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

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- Steps follow the viewport, not the Grid's own width.
- `minItemWidth` takes a CSS length string (`"16rem"`), not a number.
- With `as="ul"`, the children must be `<li>`.
