# Gaps — kit backlog from real adoption

Running list of things the kit is missing or that fit real usage badly,
surfaced while adopting it in consuming apps. A component/variant **earns
extraction or enhancement once a 2nd app needs it** — so items tagged with
two consumers are the priority.

Format: `[status] title — what's needed · seen in (apps) · notes`.

## Road to 1.0 (agreed 2026-12-19)

Build order: one component at a time, fully (spec, prompt, docs page, all four
themes, a11y), each its own minor release.

1. **Feedback / overlays**
   - ~~**Toast**~~ — shipped 0.53.0, stable in 0.55.0: 3 bottom positions, 6 tones, link or button, undo, countdown, queue. Later: swipe to dismiss, `toast.promise`.
   - ~~**Tooltip**~~ — shipped 0.54.0 (beta): 4 sides × 3 alignments, flip/shift/follow, shortcut hint, toolbar follow-on, WCAG 1.4.13. Used on the docs sidebar buttons.
   - ~~**Popover**~~ — shipped 0.56.0 (beta): title + ✕, footer, 4 sides × 3 alignments, non-modal focus, controlled, bottom sheet on phones.
   - ~~**Drawer**~~ — shipped 0.57.0 (beta): 4 edges, sm/md/lg, modal or non-modal, footer, swipe to close; powers the docs' mobile nav.
2. **Navigation / data**
   - ~~**Pagination**~~ — shipped 0.58.0 (beta). ~~**Combobox**~~ — shipped 0.59.0 (beta). ~~**Breadcrumbs**~~ — shipped 0.60.0. ~~**Avatar**~~ — shipped 0.61.0.
   - ~~**Table**~~ — shipped next minor: `DataTable` controlled sorting (`aria-sort`), checkbox row selection with an indeterminate select-all, `loading` skeleton rows.
3. ~~**Reliability debt**~~ — fixed in 0.62.0: AppBar focus return; TableOfContents
   live re-collect + active-item-on-click bug; Skeleton default height;
   Progress indeterminate; icon `aria-label`; List `role="list"`;
   `package.json` in `exports`. (Shipped as a minor: Progress indeterminate is a feature.)
4. **Trust**: visual regression + axe in CI across all four themes; CI check that
   spec examples compile; then **1.0** once one or two real apps depend on the kit
   (the Changelog rail starts listing major versions).
5. **Nice to have**: promote the docs ⌘K CommandPalette, `Kbd`, `Button` `href`,
   Pirata One consistency in metal headings.

## Open

- **[next] Home page components** — ui.manhart.io's splash (`src/pages/Home.tsx`)
  runs on page-only stand-ins for these. Ship each into the kit, then swap the
  stand-in out. Order:
  1. `Button` `href` (CTA links; today a `Link` with `mui-button` classes).
  2. `Kbd` (⌘K and key hints; today `.home-kbd`).
  3. `CodeBlock` (code panel with Copy; promote the docs' `lib/Example.tsx`
     version, highlighter optional so the kit stays zero-dep).
  4. `Footer` (column links + fine print).
  5. Bento / `Grid` layout (spanning tiles that stack on phones).
  6. `BrowserFrame` (screenshots for "Where it lives").
  7. `CommandPalette` (promote the docs' ⌘K search).
  Also: display type sizes (the hero runs a page-level `clamp()`).
  · seen in: ui.manhart.io home.

- **[watch] ThemeToggle is coupled to the kit's own theme config** — it drives
  the kit's theme list + storage key. A consumer with its own themes / no-FOUC
  script + storage key (e.g. chess's `chess-theme`) can't drop it in without the
  toggle exposing `themes` + `storageKey` (or the consumer aligning to the kit).
  · to confirm when chess tries to adopt ThemeToggle.

- **[todo] Component bugs surfaced while writing LLM specs (0.39.0)** — each
  is also called out in that component's `.md` Gotchas (fixed ones moved to
  Closed → reliability debt):
  - *AppBar*: no hamburger when `links` is empty.
  - *Media*: failed loads still fade in; reduced-motion still plays on hover;
    videos never autoplay without `IntersectionObserver`.
  - *ThemeToggle*: not controllable; `getStoredTheme` doesn't validate names.
  - *icons*: Arrow / Chevron fixed direction; mixed stroke vs fill drawing styles.
  · seen in: spec review, not yet in an app.

- **[watch] Table roadmap** — v1 (0.40.0) is primitives + `DataTable` with
  typed columns, sizes, sticky header, empty state, clickable / selected
  rows; sorting, selection and loading rows shipped (see Closed). Still open
  for `DataTable` (primitives stay as they are):
  - *Density / zebra*: `striped` modifier if a data-heavy app asks for it.
  - *Pagination*: compose the separate `Pagination` component under the
    table, not baked in.
  - *Responsive*: stacked-card layout below a breakpoint (opt-in).
  - *Cell menus*: the scroll wrapper clips `Select` / `Dropdown` menus; needs
    a portal-rendered menu before in-cell pickers work.
  · first consumer: ui.manhart.io PropsTable (every Props section).

## Closed

- **[done] AppBar renders `actions` once** — while the overlay is open the
  actions render only in the overlay (the bar keeps just the hamburger), so
  ids and side effects aren't duplicated. Fixed in 0.63.0. · seen in: spec review.

- **[done] List non-link rows no longer hover** — hover styles apply only to
  `href` rows (`<a>`); `<div>` rows stay static, `active` still highlights.
  Fixed in 0.63.0. · seen in: spec review.

- **[done] Reliability debt (Road to 1.0, step 3)** — AppBar returns focus to
  the hamburger on close; TableOfContents re-collects headings live
  (MutationObserver), follows `items` changes, clears the active item above the
  first heading, and keeps a clicked item active while its scroll runs;
  Skeleton defaults to `1em` tall; `Progress` without `value` is indeterminate
  (sweep, reduced-motion pulse, no `aria-value*`); icons with `aria-label` /
  `aria-labelledby` become `role="img"`; `List` / `ListRow` carry
  `role="list"` / `listitem`; `manhart-ui/package.json` is exported. Fixed in
  0.62.0. · seen in: spec review; chess (version check).

- **[done] DataTable sorting, row selection, loading rows** — `sortable`
  columns + controlled `sort` / `onSortChange` (header buttons, `aria-sort`,
  asc → desc → unsorted); `selection` / `onSelectionChange` add a `Checkbox`
  column with an indeterminate select-all and `rowLabel` names; `loading`
  renders `Skeleton` rows and sets `aria-busy`. Shipped next minor.
  · first consumer: ui.manhart.io Table docs.

- **[done] SearchBar label, CopyField native props, Lightbox focus, Pill
  status tones** — SearchBar passes input attributes through (`id` /
  `aria-label`, unique menu ids, `aria-activedescendant`); CopyField takes
  native input props and announces "Copied"; Lightbox moves / traps /
  restores focus; `Pill tone` (success / warning / error) on a new
  `--warning` token, and `Alert tone="warning"`. Fixed in 0.41.0.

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
