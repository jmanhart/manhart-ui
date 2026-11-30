<!-- GENERATED from SearchBar.md — do not edit. Run `pnpm build:prompts`. -->

Use the `SearchBar` component from manhart-ui (already installed in this project).

A combobox search field with a grouped, keyboard-navigable suggestions menu (artists → shops → locations). Works uncontrolled (typeahead) or controlled (live filter). Ported 1:1 from the manhart.io / trad-directory search; every value is a manhart-ui token, so it adapts to every theme.

Import:
```tsx
import { SearchBar } from "manhart-ui";
```

Example:
```tsx
import { useState } from "react";
import { SearchBar, type Suggestion } from "manhart-ui";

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

// Filter mode — controlled value, no suggestions.
function TableFilter() {
  const [q, setQ] = useState("");
  return (
    <SearchBar size="compact" value={q} onValueChange={setQ} placeholder="Filter…" />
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
