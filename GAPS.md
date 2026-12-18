# Gaps — kit backlog from real adoption

Running list of things the kit is missing or that fit real usage badly,
surfaced while adopting it in consuming apps. A component/variant **earns
extraction or enhancement once a 2nd app needs it** — so items tagged with
two consumers are the priority.

Format: `[status] title — what's needed · seen in (apps) · notes`.

## Open

- **[todo] Expose `package.json` in `exports`** — consumers can't
  `require('manhart-ui/package.json')` to read the version (only `.`,
  `./tokens.css`, `./components.css`, `./scss`, `./themes.json` are exported).
  · seen in: chess (version check in adoption script).

- **[watch] ThemeToggle is coupled to the kit's own theme config** — it drives
  the kit's theme list + storage key. A consumer with its own themes / no-FOUC
  script + storage key (e.g. chess's `chess-theme`) can't drop it in without the
  toggle exposing `themes` + `storageKey` (or the consumer aligning to the kit).
  · to confirm when chess tries to adopt ThemeToggle.

- **[todo] Component bugs surfaced while writing LLM specs (0.39.0)** — each
  is also called out in that component's `.md` Gotchas:
  - *Lightbox*: no focus move / trap / restore despite `aria-modal`; thumbnail
    `aria-label` hides the image alt.
  - *AppBar*: focus not returned to the hamburger on close; `actions`
    rendered twice while the overlay is open; no hamburger when `links` is empty.
  - *TableOfContents*: `items` only read on mount; headings collected once;
    active section never clears.
  - *Media*: failed loads still fade in; reduced-motion still plays on hover;
    videos never autoplay without `IntersectionObserver`.
  - *CopyField*: no `id` / native props (Label can't target it); "Copied"
    likely not announced (aria-label overrides text); `readOnly={false}` is a
    frozen controlled input.
  - *Skeleton*: 0px tall without `height`. *Progress*: no indeterminate mode.
  - *ThemeToggle*: not controllable; `getStoredTheme` doesn't validate names.
  - *List*: no `role="list"`; non-link rows get hover styles.
  - *icons*: `aria-label` alone ignored (always `aria-hidden`); Arrow /
    Chevron fixed direction; mixed stroke vs fill drawing styles.
  · seen in: spec review, not yet in an app.

- **[todo] SearchBar can't be labelled** — `SearchBarProps` doesn't extend
  input attributes, so there's no `id` / `aria-label` / `Label htmlFor`;
  the field's only accessible name is "Search". Pass through input
  attributes (or an `aria-label` prop). · surfaced by a blind LLM build
  (table filter).

- **[next] Table roadmap** — v1 (0.40.0) is primitives + `DataTable` with
  typed columns, sizes, sticky header, empty state, clickable / selected
  rows. Grow `DataTable` (primitives stay as they are):
  - *Sorting*: `sortable` per column + `sort` / `onSortChange` (controlled),
    header button with `aria-sort`; `key` is already the sort key.
  - *Row selection*: checkbox column via `selection` / `onSelectionChange`,
    reusing `Checkbox` (incl. indeterminate header).
  - *Density / zebra*: `striped` modifier if a data-heavy app asks for it.
  - *Loading*: `loading` → `Skeleton` rows. *Pagination*: a separate
    `Pagination` component composed under the table, not baked in.
  - *Responsive*: stacked-card layout below a breakpoint (opt-in).
  - *Cell menus*: the scroll wrapper clips `Select` / `Dropdown` menus; needs
    a portal-rendered menu before in-cell pickers work.
  · first consumer: ui.manhart.io PropsTable (every Props section).

## Closed

- **[done] Success colour + status message** — `--success` token per theme
  and `Alert` (info / success / error). Added in 0.39.0. · surfaced by a blind
  LLM build (no way to show "Saved").

- **[done] Accent / CTA Button variant** — `Button variant="accent"`, driven by
  new `--accent` / `--accent-text` tokens (light + dark: `--orange100` with
  white text; orange theme flips to white; metal uses its red). Added in 0.36.0
  together with a `--font-display` token (Space Grotesk) for hero headlines.
  · surfaced by chess (Play button) and the Reachy Radio landing page.

- **[done] `SegmentedControl` `fullWidth`** — stretch to fill the container,
  options share width equally. Added in 0.34.0. · surfaced by chess (setup rows).
