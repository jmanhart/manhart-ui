---
name: SearchBar
category: Forms
status: stable
since: 0.26.0
import: 'import { SearchBar } from "manhart-ui";'
exports: [SearchBar, SuggestionMenu, SuggestionItem, useSuggestionNav, Suggestion, sampleSuggestions]
related: [Input, Dropdown, Select]
---

# SearchBar

> A combobox search field with a grouped, keyboard-navigable suggestions menu
> (artists → shops → locations). Works uncontrolled (typeahead) or controlled
> (live filter). Ported 1:1 from the manhart.io / trad-directory search; every
> value is a manhart-ui token, so it adapts to every theme.

## When to use

- Public site search with typeahead suggestions (home hero, header, map overlay).
- A live filter over a dense table or list — controlled `value`, no `suggestions`.
- Anywhere you want the ecosystem's search look + keyboard behavior for free.

## When not to use

- A plain text field with no search semantics → use **`Input`**.
- Picking from a fixed set of options → use **`Select`** or **`Dropdown`**.
- A command palette / global action launcher → different pattern; not this.

> The `Suggestion.type` union is domain-shaped (`artist | shop | location`) — a
> faithful port from the directory it came from, not a generic taxonomy. Treat it
> as the current contract, not a finished abstraction.

## Import

```tsx
import { SearchBar, type Suggestion, sampleSuggestions } from "manhart-ui";
```

## Props — `SearchBarProps`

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

## Variants & sizes

| `size` | Use | Font | Notes |
|---|---|---|---|
| `small` | dense UIs | 14px | tightest padding |
| `medium` *(default)* | general | 16px | |
| `large` | home hero | 18–19px | wider wrapper (max 840px) |
| `compact` | app bars / toolbars | 16px | 44px min-height touch target |

## Behavior

### Controlled vs. uncontrolled
- **Uncontrolled** (omit `value`): holds its own query; read results via `onSearch`
  / `onSelectSuggestion`.
- **Controlled** (`value` + `onValueChange`): you own the string; `onValueChange`
  fires on every keystroke and on clear/select. This is "filter mode."

### Filtering & grouping
- The query is lowercased, trimmed, and a leading `@` is stripped.
- A suggestion matches when its `label` **or** `detail` contains the query.
- Matches are grouped and flattened **artists → shops → locations**.
- Empty query → no menu (unless `keepOpen`, which shows the first 20 suggestions).

### Keyboard (focus in the input)
| Key | Action |
|---|---|
| `↓` | Highlight next row (wraps to the first). |
| `↑` | Highlight previous row (wraps to the last). |
| `Enter` | Select the highlighted row (or the first). With no suggestions but a non-empty query → `onSearch(query)`. |
| `Esc` | Close the menu, clear the highlight, blur the input. No-op when `keepOpen`. |

The highlighted row auto-scrolls into view (`block: "nearest"`), and the highlight
resets to the first row whenever the filtered list changes.

### Pointer / touch
- Clicking or tapping a row selects it. Rows fire on **`mousedown` / `touchend`**
  (with `preventDefault`) **on purpose** — selection must land before the input's
  blur would otherwise close the menu first.
- Clicking/tapping outside closes the menu (mouse + touch listeners). Disabled under
  `keepOpen`.
- A clear (✕) button appears when the query is non-empty: it clears the value,
  closes the menu, and refocuses the input.

### Selection resolution
On select, the input is set to the suggestion's `label`, the menu closes (unless
`keepOpen`), then **`onSelectSuggestion` is called if provided, otherwise
`onSearch(label)`**.

## Accessibility

- Input: named by your `id` + `<Label htmlFor>`, `aria-label` or
  `aria-labelledby`; falls back to `aria-label="Search"` when none is given.
  `role="combobox"`, `aria-autocomplete="list"`, `aria-expanded` reflects the
  menu state, `aria-controls` points at the listbox, and `aria-activedescendant` tracks the
  highlighted row so screen readers announce it.
- Menu: `<ul role="listbox">`; rows: `<li role="option" aria-selected>`. Menu
  and row ids are unique per instance, so several SearchBars can share a page.
- Clear button: `aria-label="Clear search"`.

## Theming

Fully token-driven — adapts across `light` / `dark` / `orange` / `metal` with no
per-theme code. Key tokens:

| Part | Token |
|---|---|
| Magnifier + type icons | `--text-secondary` (grey on light/dark, red on metal, white on orange) |
| Input border (3px pill, `border-radius: 9999px`) | `--divider` |
| Focus | border `--link` + a soft `--link` ring |
| Menu surface / border / radius | `--surface000` / `--divider` / `--radius-lg` |
| Row hover + keyboard-active | `--surface200` (pressed: `--surface300`) |
| Label / detail / count | `--text-primary` / `--text-tertiary` / `--text-tertiary` |

Change the look by changing tokens — never by overriding `.mui-*` classes.

## Composition

- **Suggestion builders stay in your app.** The component only renders a
  `Suggestion[]`; turning domain data (artists, shops, cities) into suggestions is
  app-specific and intentionally not shipped.
- **Two shapes, one component:** typeahead (pass `suggestions`) and filter
  (controlled `value` + `onValueChange`, no `suggestions`).
- **Lower-level parts are exported** for building your own autocompletes:
  `SuggestionMenu` (a presentational `role="listbox"` of rows) and `useSuggestionNav`
  (the ↓/↑/Enter/Esc hook — parent owns the active index).
- **`sampleSuggestions`** ships for demos, stories, and empty-state previews.

## Gotchas

- Interactive → **`"use client"`** in Next.js RSC.
- **Location rows use `artistCount`, not `detail`.** Giving a location a long
  `detail` plus a 3-digit count can starve the (ellipsizing) label in a narrow
  menu — the shipped sample data gives locations `label` + `artistCount` only.
- A long `label` next to a long `detail` truncates: the label ellipsizes; `detail`
  does not shrink.
- The query **strips a leading `@`**, so `@handle` and `handle` match the same.
- **`keepOpen` is a styling/testing aid, not a production flag** — when uncontrolled
  it seeds the query with `"test"`.
- `onSelectSuggestion` **wins over** `onSearch` for selections; `onSearch` still
  fires for a bare Enter with no highlighted row.

## Example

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
