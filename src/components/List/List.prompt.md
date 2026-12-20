<!-- GENERATED from List.md — do not edit. Run `pnpm build:prompts`. -->

Use the `List` component from manhart-ui (already installed in this project).

A ruled vertical stack of rows. `List` is the container (top rule); each `ListRow` adds a bottom rule and lays out `start` · `title` / `description` · `end`. A row renders as `<a>` when `href` is set, otherwise `<div>`. Three variants: `compact` (default), `detailed`, `dense`. Exposed as a list (`role="list"` / `listitem`).

Import:
```tsx
import { List, ListRow } from "manhart-ui";
```

Props:

Extends `HTMLAttributes<HTMLDivElement>`; spread onto the root `<div>`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | — | `ListRow`s. |

Example:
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

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- `title` is required; content goes in `title`/`description`/`end`, not children (children land in the trailing slot).
- Rows go inside `List`; without it the top rule is missing and each row is an orphan `listitem`.
- Don't pass `role` to `ListRow`: on link rows it lands on the `<a>`, on plain rows it replaces `listitem`.
- Don't nest links/buttons inside an `href` row — the row is already an `<a>`.
- External links: pass `target="_blank" rel="noopener noreferrer"` yourself; nothing is added automatically.
- `onClick` on a non-`href` row gives a clickable `<div>` with no keyboard access; prefer `href`.
- Resting title is `--text-tertiary` (muted) in `compact`/`detailed`; that's by design.
- Style via tokens; don't override `.mui-list*` classes.
