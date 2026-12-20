---
name: List
category: Data display
status: stable
since: 0.27.0
import: 'import { List, ListRow } from "manhart-ui";'
exports: [List, ListRow, ListProps, ListRowProps, ListRowVariant]
related: [Pill, Card, TextLink, ContentLayout]
---

# List

> A ruled vertical stack of rows. `List` is the container (top rule);
> each `ListRow` adds a bottom rule and lays out `start` · `title` /
> `description` · `end`. A row renders as `<a>` when `href` is set, otherwise
> `<div>`. Three variants: `compact` (default), `detailed`, `dense`. Exposed
> as a list (`role="list"` / `listitem`).

## When to use

- Index pages: posts, projects, links, ranked/data rows with trailing meta.

## When not to use

- Rich visual items with media → **`Card`**.
- Selectable options / menus → **`Select`**, **`Dropdown`**.
- Tabular data with many columns → a real `<table>`.

## Import

```tsx
import { List, ListRow } from "manhart-ui";
```

## Props — `ListProps`

Extends `HTMLAttributes<HTMLDivElement>`; spread onto the root `<div>`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | — | `ListRow`s. |

## Props — `ListRowProps`

Extends `HTMLAttributes<HTMLElement>` plus anchor `target`, `rel`,
`download`; spread onto the `<a>` or `<div>` (for link rows, the `<a>`, not
its `listitem` wrapper).

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `ReactNode` | — | **Required.** Main text. |
| `variant` | `"compact" \| "detailed" \| "dense"` (`ListRowVariant`) | `"compact"` | Single line / larger title + description / tight tabular row. |
| `href` | `string` | — | Renders the row as `<a href>`. |
| `start` | `ReactNode` | — | Leading slot (rating, index, pill). |
| `description` | `ReactNode` | — | Secondary line under the title (any variant). |
| `end` | `ReactNode` | — | Trailing slot (date, pills, icons). |
| `active` | `boolean` | `false` | Applies the hover treatment; `aria-current="page"` when `href` is set. |
| `children` | `ReactNode` | — | Appended into the trailing slot after `end`. |

## Behavior

- `List` is `<div role="list">`. A plain row is `<div role="listitem" class="mui-list-row">`; a link row is `<div role="listitem"><a class="mui-list-row">` (a link can't also carry the `listitem` role).
- Row: flex, `space-between`, `--space-6` gap, `--space-2` vertical padding, bottom `--divider` rule.
- `start`/`end` wrappers render only when given; `end` and `children` share one trailing wrapper (nowrap, tabular numerals, 0.875rem).
- Hover/active: `compact` → title `--link` + bold 600, end `--link`; `detailed` → title `--link`, description `--text-secondary`, end `--text-primary`; `dense` → start + title `--link`, end `--text-secondary`.
- `detailed` title uses `--h4-size`. `dense`: `--space-1` padding, `--p-size` title in `--text-primary`, start min-width 3.25rem bold, title/description truncate with ellipsis.
- ≤768px: rows stack vertically (start / text / end); `dense` stays a single truncating row.
- Hover styles apply to `<div>` rows too, though they aren't interactive.

## Accessibility

- `role="list"` on `List`, `role="listitem"` on every row, so screen readers announce "list, N items".
- Link rows: whole row is the link; focus-visible outline `--link`, inset.
- `active` sets `aria-current="page"` only on link rows.

## Theming

`--divider`, `--border-width`, `--text-tertiary` (resting title/description/end),
`--text-secondary`, `--text-primary`, `--link`, `--h4-size`, `--p-size`,
`--space-1/2/4/6`.

## Composition

- `end={<time>Dec 2026</time>}` or `end={<Pill>New</Pill>}`.
- `variant="dense" start={<span>9.2</span>}` for ranked data.

## Gotchas

- `title` is required; content goes in `title`/`description`/`end`, not children (children land in the trailing slot).
- Rows go inside `List`; without it the top rule is missing and each row is an orphan `listitem`.
- Don't pass `role` to `ListRow`: on link rows it lands on the `<a>`, on plain rows it replaces `listitem`.
- Don't nest links/buttons inside an `href` row — the row is already an `<a>`.
- External links: pass `target="_blank" rel="noopener noreferrer"` yourself; nothing is added automatically.
- `onClick` on a non-`href` row gives a clickable `<div>` with no keyboard access; prefer `href`.
- Resting title is `--text-tertiary` (muted) in `compact`/`detailed`; that's by design.
- Style via tokens; don't override `.mui-list*` classes.

## Example

```tsx
import { Pill, List, ListRow } from "manhart-ui";

<List>
  <ListRow
    variant="detailed"
    href="/coding/manhart-ui"
    title="manhart-ui"
    description="Token-driven React component kit."
    end={<Pill>React</Pill>}
    active
  />
  <ListRow href="/words/tokens" title="On design tokens" end="Dec 2026" />
</List>
```
