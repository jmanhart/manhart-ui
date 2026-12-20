<!-- GENERATED from SearchBar.md — do not edit. Run `pnpm build:prompts`. -->

Use the `SearchBar` component from manhart-ui (already installed in this project).

A combobox search field with a grouped, keyboard-navigable suggestions menu (artists → shops → locations). Works uncontrolled (typeahead) or controlled (live filter). Ported 1:1 from the manhart.io / trad-directory search; every value is a manhart-ui token, so it adapts to every theme.

Import:
```tsx
import { SearchBar } from "manhart-ui";
```

Props:

| Prop | Type | Default | Description |
|---|---|---|---|
| `suggestions` | `Suggestion[]` | `[]` | List to filter + group. Build these in your app. |
| `onSearch` | `(query: string) => void` | — | Fired on Enter with no selected row, or on a selection when `onSelectSuggestion` is unset. |
| `onSelectSuggestion` | `(s: Suggestion) => void` | — | Fired when a suggestion row is chosen. Takes precedence over `onSearch` for selections. |
| `value` | `string` | — | Controlled value. When set, the field is a controlled filter input. |
| `onValueChange` | `(query: string) => void` | — | Fires on every keystroke, and on clear/select. Use for live filtering. |
| `size` | `"small" \| "medium" \| "large" \| "compact"` | `"medium"` | Visual size. |
| `placeholder` | `string` | `"Search by artist, shop, city, or country…"` | Input placeholder. |
| `debug` | `boolean` | `false` | Show the per-row type badge (Artist / Shop / Location). |
| `keepOpen` | `boolean` | `false` | Keep the menu open for styling/testing; disables auto-close. Not for production. |
| `className` | `string` | — | Extra class on the root for parent overrides. |
| `id`, `aria-label`, `aria-labelledby`, `name`, … | input attributes | — | Passed to the `<input>`. Give it an `id` + `<Label htmlFor>` or an `aria-label`; otherwise its accessible name falls back to "Search". |

### `Suggestion`

| Field | Type | Notes |
|---|---|---|
| `label` | `string` | The row's main text; matched against the query. |
| `type` | `"artist" \| "shop" \| "location"` | Drives the row icon + grouping order. |
| `detail` | `string?` | Secondary text (e.g. an @handle or city); also matched against the query. |
| `id` | `number?` | Stable key. |
| `artistCount` | `number?` | Rendered on `location` rows as "N artists". |

Example:
```tsx
import { useState } from "react";
import { SearchBar, type Suggestion } from "manhart-ui";

// Your router's navigate.
declare function navigate(to: string): void;

// Typeahead — pass suggestions, react to a pick.
function HeaderSearch({ suggestions }: { suggestions: Suggestion[] }) {
  return (
    <SearchBar
      size="large"
      suggestions={suggestions}
      onSelectSuggestion={(s) => navigate(`/${s.type}/${s.id}`)}
      onSearch={(q) => navigate(`/search?q=${encodeURIComponent(q)}`)}
    />
  );
}

// Filter mode — controlled value, no suggestions, named for screen readers.
function TableFilter() {
  const [q, setQ] = useState("");
  return (
    <SearchBar
      size="compact"
      value={q}
      onValueChange={setQ}
      placeholder="Filter…"
      aria-label="Filter releases"
    />
  );
}
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- Interactive → **`"use client"`** in Next.js RSC.
- **Location rows use `artistCount`, not `detail`.** Giving a location a long `detail` plus a 3-digit count can starve the (ellipsizing) label in a narrow menu — the shipped sample data gives locations `label` + `artistCount` only.
- A long `label` next to a long `detail` truncates: the label ellipsizes; `detail` does not shrink.
- The query **strips a leading `@`**, so `@handle` and `handle` match the same.
- **`keepOpen` is a styling/testing aid, not a production flag** — when uncontrolled it seeds the query with `"test"`.
- `onSelectSuggestion` **wins over** `onSearch` for selections; `onSearch` still fires for a bare Enter with no highlighted row.
