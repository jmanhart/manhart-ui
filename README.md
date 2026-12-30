# manhart-ui

**Source of truth for shared UI across the manhart.io ecosystem**
(manhart.io, work.manhart.io, records.manhart.io, chess.manhart.io).

- **Tokens** — color, typography, spacing, sizing, motion and themes as plain
  CSS custom properties. Framework-agnostic.
- **React components** — token-driven, zero runtime deps, SSR-safe. Every
  component has a spec (`src/components/<Name>/<Name>.md`) and a drop-in LLM
  prompt (`<Name>.prompt.md`).
- **[`llms.txt`](./llms.txt)** — the agent entry point: setup, rules,
  framework notes, recipes, the component index and every token, in a few
  hundred lines. An agent reads it once, then only the `<Name>.prompt.md`
  files it needs. [`llms-full.txt`](./llms-full.txt) inlines every component
  prompt too, for tools that can't read files.

## Quick start (React)

```bash
pnpm add github:jmanhart/manhart-ui
```

```tsx
// once, at the app root — BOTH stylesheets are required
import "manhart-ui/tokens.css";      // design tokens + themes
import "manhart-ui/components.css";  // component styles (not imported by the JS)

import { FormGroup, Label, Input, Button } from "manhart-ui";
```

The kit doesn't style `body` or reset margins. Add the optional base once,
after `tokens.css` (box-sizing and margin reset, body background / colour /
font from tokens; layered, so your CSS wins):

```tsx
import "manhart-ui/base.css";
```

Headings (`h1`–`h6`) aren't styled by the kit either; use the `--h*-size` /
`--h*-weight` / `--font-heading` tokens for them.

**Themes** are `data-theme` on `<html>`: `"dark"` (the product default — start
here), `"orange"`, `"metal"`, `"nvg"` (night vision), `"light"`. Don't set it by hand: drop in
`<ThemeToggle />`, or call `applyTheme(name)` (sets the attribute, persists to
localStorage) and list choices from `MANHART_THEMES` — an array of
`{ name, label }`. A picker is a `SegmentedControl` (or `Select`) with
`options={MANHART_THEMES.map((t) => ({ value: t.name, label: t.label }))}`,
`value` starting at `getStoredTheme() ?? DEFAULT_THEME` (`getStoredTheme():
string | null`) and `onChange={(name) => { applyTheme(name); setTheme(name); }}`.
Restore before first paint with this inline script in `<head>` (any
framework; the storage key is `"manhart-theme"`):

```html
<script>document.documentElement.dataset.theme = localStorage.getItem("manhart-theme") || "dark";</script>
```

**Fonts** aren't bundled. Add to `<head>`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Work+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;700&family=Pirata+One&family=Chakra+Petch:wght@500;600&family=Share+Tech+Mono&display=swap" rel="stylesheet" />
```

Pirata One is only for the `metal` theme; Chakra Petch and Share Tech Mono only
for `nvg`. Drop the ones you don't ship.

## Building with the kit (humans and LLMs)

- **Use the components first.** Before writing a button, field, menu or card,
  check the index below; read its `<Name>.prompt.md` (props, example, rules).
  The `<Name>.md` specs are for maintaining the kit, not for building with it.
- **Style with tokens, never by overriding `.mui-*` classes.** Layout around
  components with the spacing scale (`--space-1` 4px … `--space-6` 32px),
  colours with the numbered surfaces (`--surface000` page → `--surface500`
  strongest) and `--text-primary` / `--text-secondary`. Every token name is
  real and listed in the token cheat sheet; there is no bare `--surface` or
  `--space` — an unknown `var()` fails silently.
- **Forms:** each text field (`Input`, `Select`, `Textarea`) is a
  `FormGroup` > `Label htmlFor` + field. `Checkbox` / `Switch` use their own
  `label` prop; wrap them in a `FormGroup` only when they need a hint / error.
  A `RadioGroup` goes in a `FormGroup` under `<Label id>` with
  `aria-labelledby`. Hints and errors are `FormGroup`'s `hint` / `error` (shown
  under the field, wired to `aria-describedby`, field turns red; `error`
  replaces `hint` while set). Stack `FormGroup`s directly — each has a 16px
  bottom margin, no wrapper gap needed. For that same rhythm, put a bare
  `Checkbox` / `Switch` row in a `FormGroup` too (no `Label` needed).
- **Sizes:** `Input`, `Select`, `Textarea`, `Checkbox`, `RadioGroup`,
  `Switch`, `Slider`, `Button`, `SegmentedControl` and `Table` / `DataTable` all take
  `size="small" | "medium" | "large"` (default `"medium"`). Use one size
  across a form. `SearchBar` adds `"compact"` for toolbars / filters above a
  table.
- **Required fields:** show it with `<Label required>` (asterisk) and enforce
  it in your own validation. Skip native `required` on inputs.
- **Event vs value:** `Input`, `Textarea`, `Checkbox`, `Switch` `onChange` get
  a native event; `Select`, `RadioGroup`, `SegmentedControl` `onChange` get the
  value string; `Slider` `onChange` gets the value **number**.
- **Validation:** put `noValidate` on the `<form>` and set `FormGroup` `error`
  from your own checks — otherwise native `type="email"` popups block submit
  before your errors render. `Checkbox` and `RadioGroup` inside a `FormGroup`
  pick up `error` too.
- **Form-level result** ("Saved", "Couldn't save"): `<Alert tone="success" |
  "error">` at the top of the form, rendered conditionally. It has no outer
  margin — give it `style={{ marginBottom: "var(--space-4)" }}` (it takes
  `className` / `style`). Validation-failure copy: "Fix the highlighted
  fields, then save again." Custom status styling uses `--success` /
  `--warning` / `--red100`.
- **Status chips** (Shipped / Pending / Failed): `<Pill tone="success" |
  "warning" | "error">`, never a hand-coloured span.
- **Motion:** transitions use `--duration-fast` (180ms, state changes) /
  `--duration-medium` (300ms, enter / exit) / `--duration-slow` (400ms) and
  `--ease-standard` / `--ease-out` (entering) / `--ease-in` (leaving) /
  `--ease-in-out` (moving) / `--ease-spring` (light overshoot). Never hard-code a duration; the tokens drop to 0
  under `prefers-reduced-motion`. Framer Motion is optional and not a kit
  dependency: if the app uses it, pass `motionTokens.enter` / `.exit` /
  `.state` / `.move` / `.spring` (from "manhart-ui") as `transition`, inside
  `<MotionConfig reducedMotion="user">`.
- **Glitch:** `glitch(element, 1 | 2 | 3 | 4)` breaks an element up once: 1
  twitch (selecting), 2 interference (rare news), 3 breakup (something failed),
  4 a dark screen coming alive (an entrance). `glitchPage(update)` does the
  whole screen and runs `update` in the middle; for themes use `<ThemeToggle
  glitch />` or `applyTheme(name, { glitch: true })`. `"lite"` in place of
  `true` (or `glitchPage(update, { strength: "lite" })`) is one quick tear, for
  leaving a theme that glitched in. Import from "manhart-ui",
  or "manhart-ui/glitch" without React. Never on hover, scroll or anything
  frequent. Reduced motion is handled.
- **Long-form content** (Markdown, case studies, release notes): wrap it in
  `<Prose>` (or `class="mui-prose"`) so plain `ul` / `ol` / `blockquote` / `hr`
  get the kit's styles. Bullets default to `disc` (`--list-marker`); pick
  another per block with `marker="circle" | "square" | "dash" | "none"`. Don't
  hand-style list bullets or indents.
- **Tabular data:** `DataTable` with typed `columns` + `rows` — never a
  hand-written `<table>`. It's framed, themed and has hover / selected /
  empty states built in; `onRowClick` gets the row object.
- **Labelling a `RadioGroup`:** `<Label id="plan-label">` + `<RadioGroup
  aria-labelledby="plan-label">` (a `<label>` can't point at a group).
- In Next.js, kit components are client components already; a page that
  holds state or passes event handlers still needs its own `"use client"`.

## Framework notes

- **Next.js App Router:** from 0.63.0 the bundle starts with `"use client"`,
  so Server Components can import from `"manhart-ui"`. On older versions,
  importing it from a Server Component crashes (`createContext` at load):
  re-export what you use from a file that starts with `"use client"`.
- **`next/font`:** the font tokens hold literal family names (`"Work Sans"`)
  and next/font renames families, so they won't match. Keep the Google Fonts
  `<link>` from Setup, or load each font with a `variable` on `<html>` and
  point the tokens at it, after the kit CSS:

  ```css
  :root { --font-sans: var(--font-work-sans), sans-serif; } /* headings follow */
  :root:not([data-theme="metal"], [data-theme="nvg"]) { --font-display: var(--font-space-grotesk), var(--font-sans); }
  [data-theme="metal"] { --font-heading: var(--font-pirata-one), cursive; }
  [data-theme="nvg"] { --font-heading: var(--font-chakra-petch), var(--font-sans); }
  ```
- **No reset by default:** without `manhart-ui/base.css` the page keeps
  browser margins and an unstyled `body`. Headings are never styled by the
  kit; use the `--font-heading` and `--h*-size` / `--h*-weight` tokens.

## Recipes

"I need X → use these." Each names the components and the one gotcha; the
linked prompts have the props and full examples.

- **Next.js app setup** — in `app/layout.tsx`: import `manhart-ui/tokens.css`
  and `manhart-ui/components.css` (both), load fonts with `next/font` and map
  them onto the font tokens (see Framework notes), put the theme-restore
  `<script>` in `<head>` with `suppressHydrationWarning` on `<html>`, and mount
  one [`<Toaster />`](src/components/Toast/Toast.prompt.md) in `<body>`.
- **Settings form with validation** — `<form noValidate>` > a
  [`FormGroup`](src/components/FormGroup/FormGroup.prompt.md) per field
  (`Label htmlFor` + [`Input`](src/components/Input/Input.prompt.md)), a
  [`Switch`](src/components/Switch/Switch.prompt.md) row in its own
  `FormGroup`, a submit [`Button`](src/components/Button/Button.prompt.md)
  with `loading` while saving. Errors go in `FormGroup` `error`; the result is
  an [`Alert`](src/components/Alert/Alert.prompt.md) `tone="success" | "error"`
  at the top (it has no margin; add `--space-4` below it).
- **Confirm dialog** — [`Modal`](src/components/Modal/Modal.prompt.md) with
  `open` / `onClose` / `title` and `footer={<>Cancel + Confirm Buttons</>}`.
  You own `open`; `onClose` fires on Escape, backdrop and ✕, so close there
  and only act on Confirm.
- **Filterable list or library** — a
  [`Sidebar`](src/components/Sidebar/Sidebar.prompt.md) of `SidebarItem`s for
  filters, an [`Input`](src/components/Input/Input.prompt.md) (or
  [`SearchBar`](src/components/SearchBar/SearchBar.prompt.md)
  `size="compact"`) to search, a
  [`Dropdown`](src/components/Dropdown/Dropdown.prompt.md) to sort, then
  [`List`](src/components/List/List.prompt.md) > `ListRow` with a
  [`Pill tone`](src/components/Pill/Pill.prompt.md) in `end` for status. While
  loading, render [`Skeleton`](src/components/Skeleton/Skeleton.prompt.md)
  rows with an explicit `height`. Sidebar does no route matching: compute
  `active` yourself, and give it a bounded height or nothing pins.
- **Data table** — [`DataTable`](src/components/Table/Table.prompt.md) with
  typed `columns` + `rows` and a unique `rowKey`. Sorting is controlled:
  `sortable` columns plus `sort` / `onSortChange`, and you reorder `rows`
  yourself. `loading` shows skeleton rows; `empty` replaces the empty row.
- **Notifications after an action** — mount one
  [`<Toaster />`](src/components/Toast/Toast.prompt.md) near the root, then
  call `toast.success("Saved")` / `toast.error(…)` from handlers (or
  `toast.loading` then `toast.update(id, …)`). Undo is an `action`; never
  render toasts inline.
- **Site header with nav and theme toggle** —
  [`AppBar`](src/components/AppBar/AppBar.prompt.md) with `brand`,
  `links={[{ label, href, active }]}` and
  [`<ThemeToggle />`](src/components/ThemeToggle/ThemeToggle.prompt.md) in
  `actions`. Links are plain `<a href>` (no router `Link`), and `active` is
  yours to set from the current path.
- **Icon toolbar** — icon-only
  [`Button`](src/components/Button/Button.prompt.md)s, each with an
  `aria-label`, each wrapped in a
  [`Tooltip`](src/components/Tooltip/Tooltip.prompt.md) (exactly one child).
  A disabled button gets no pointer or focus events, so its tooltip never
  shows: put the `Tooltip` on a `<span tabIndex={0}>` around it.
- **Long-form content page** — wrap the content in
  [`Prose`](src/components/Prose/Prose.prompt.md). It styles `ul` / `ol` /
  `li` / `blockquote` / `hr` (and ignores lists that have a class); headings
  and paragraph rhythm come from your base styles and the `--h*` / `--p-*`
  tokens.

## Components

<!-- components:start (generated from src/index.ts — run `pnpm build:llms`) -->

| Folder | Exports | Use it for | Prompt |
|---|---|---|---|
| **Forms** | | | |
| Input | Input | The shared text-field primitive — a single-line `<input>` with a token-driven border, background and focus treatment ported from manhart.io's form fields. | src/components/Input/Input.prompt.md |
| Textarea | Textarea | The multi-line sibling of `Input` — a native `<textarea>` with the same border, focus, invalid and size treatment, so the two sit together in a form without drift. | src/components/Textarea/Textarea.prompt.md |
| Label | Label | The form-field title — a native `<label>` in the secondary text colour, with an optional required asterisk. | src/components/Label/Label.prompt.md |
| FormGroup | FormGroup | The labelled form row. | src/components/FormGroup/FormGroup.prompt.md |
| Select | Select | The single-choice form field. | src/components/Select/Select.prompt.md |
| Slider | Slider | Pick a number in a range by dragging a knob, clicking the track or using the keyboard. | src/components/Slider/Slider.prompt.md |
| Checkbox | Checkbox | A boolean (or mixed) choice with its own label. | src/components/Checkbox/Checkbox.prompt.md |
| Radio | Radio, RadioGroup | One choice from a small, always-visible set. | src/components/Radio/Radio.prompt.md |
| Switch | Switch | An on/off toggle with its own label. | src/components/Switch/Switch.prompt.md |
| SearchBar | SearchBar, SuggestionMenu, useSuggestionNav, SuggestionItem, sampleSuggestions | A combobox search field with a grouped, keyboard-navigable suggestions menu (artists → shops → locations). | src/components/SearchBar/SearchBar.prompt.md |
| SegmentedControl | SegmentedControl | A single-select control styled as a row of chips. | src/components/SegmentedControl/SegmentedControl.prompt.md |
| Combobox | Combobox | A select you can type into: filter a long list as you type, then pick with the arrow keys and Enter or a click. | src/components/Combobox/Combobox.prompt.md |
| Calendar | Calendar | A month grid for picking a day or a range, right on the page: a booking sidebar, an availability panel, a filter. | src/components/Calendar/Calendar.prompt.md |
| DatePicker | DatePicker | A date field: type a date, or open a calendar from the button and click one. | src/components/DatePicker/DatePicker.prompt.md |
| MonthPicker | MonthPicker | A compact button that opens a 3 × 4 grid of months, for billing periods, monthly reports and card expiry. | src/components/MonthPicker/MonthPicker.prompt.md |
| TimePicker | TimePicker | A time field: type a time ("2:30 pm", "1430", "noon") or pick from a list every `step` minutes. | src/components/TimePicker/TimePicker.prompt.md |
| **Actions** | | | |
| Button | Button | The shared action primitive. | src/components/Button/Button.prompt.md |
| Dropdown | Dropdown | A menu primitive: a trigger button toggles an absolutely-positioned popover of selectable items. | src/components/Dropdown/Dropdown.prompt.md |
| TextLink | TextLink | The shared inline link primitive, matching manhart.io's `.internal-link`: a tertiary-coloured link with an animated underline that thickens and darkens on hover/active while the text shifts tertiary → primary. | src/components/TextLink/TextLink.prompt.md |
| CopyField | CopyField, CopyButton | Copy-to-clipboard primitives. | src/components/CopyField/CopyField.prompt.md |
| **Navigation** | | | |
| Tabs | Tabs | The shared tablist primitive — an accessible, roving-tabindex row (or column) of tabs. | src/components/Tabs/Tabs.prompt.md |
| AppBar | AppBar | The sticky site header. | src/components/AppBar/AppBar.prompt.md |
| TableOfContents | TableOfContents | Scroll-spy in-page navigation. | src/components/TableOfContents/TableOfContents.prompt.md |
| Sidebar | Sidebar, SidebarGroup, SidebarItem | The shared vertical navigation shell. | src/components/Sidebar/Sidebar.prompt.md |
| Pagination | Pagination, paginationRange | Moves through pages of a list or table. | src/components/Pagination/Pagination.prompt.md |
| Breadcrumbs | Breadcrumbs | Where the current page sits: Home › Components › Combobox. | src/components/Breadcrumbs/Breadcrumbs.prompt.md |
| **Layout** | | | |
| Card | Card | The shared surface primitive — a plain, token-driven container with a background, border, radius and padding. | src/components/Card/Card.prompt.md |
| Background | Background | A decorative texture behind its children: a dot grid, paper grain, or a diagonal cross-hatch, at three intensities. | src/components/Background/Background.prompt.md |
| Section | Section | A full-width band of the page: a surface colour, vertical padding and an optional rule above and below. | src/components/Section/Section.prompt.md |
| Container | Container | Centres content at a max width with a side gutter. | src/components/Container/Container.prompt.md |
| Split | Split | Two columns side by side at a ratio, stacking into one column on narrow screens. | src/components/Split/Split.prompt.md |
| Grid | Grid | Equal-width responsive columns for a set of like items: cards, tiles, thumbnails. | src/components/Grid/Grid.prompt.md |
| ContentLayout | ContentLayout | The page-body shell. | src/components/ContentLayout/ContentLayout.prompt.md |
| List | List, ListRow | A ruled vertical stack of rows. | src/components/List/List.prompt.md |
| **Data** | | | |
| Table | Table, TableHead, TableBody, TableRow, TableHeaderCell, TableCell, DataTable | Ruled data tables. | src/components/Table/Table.prompt.md |
| Timeline | Timeline, TimelineItem | A vertical line of dated events, ported from manhart.io. | src/components/Timeline/Timeline.prompt.md |
| **Overlays** | | | |
| Modal | Modal | A headless, dependency-free dialog primitive. | src/components/Modal/Modal.prompt.md |
| Tooltip | Tooltip | A short label for the element it wraps, shown on hover (after a short delay) and on keyboard focus. | src/components/Tooltip/Tooltip.prompt.md |
| Popover | Popover | A click-opened panel anchored to its trigger, for filters, small forms and settings: richer than a `Dropdown` menu, lighter than a `Modal`. | src/components/Popover/Popover.prompt.md |
| Drawer | Drawer | A panel that slides in from an edge of the screen: navigation, a record's details, settings, a cart. | src/components/Drawer/Drawer.prompt.md |
| **Feedback** | | | |
| Pill | Pill | The single chip primitive, ported from manhart.io's `Pill.astro`. | src/components/Pill/Pill.prompt.md |
| Progress | Progress | A slim meter: a pill track with a fill whose width is `value / max` as a percentage. | src/components/Progress/Progress.prompt.md |
| Skeleton | Skeleton | A shimmering placeholder block shown in place of content while it loads. | src/components/Skeleton/Skeleton.prompt.md |
| Alert | Alert | An inline status message: "Settings saved.", "Couldn't save.", a heads-up. | src/components/Alert/Alert.prompt.md |
| Toast | Toaster, toast | Short-lived notifications that rise from the bottom of the screen: "Saved", "Link copied", "Upload failed — Retry", "Deleted 3 items — Undo". | src/components/Toast/Toast.prompt.md |
| **Typography** | | | |
| Typewriter | Typewriter, useTypewriter | Text that types itself out, with a block cursor that blinks once it's done. | src/components/Typewriter/Typewriter.prompt.md |
| CodeBlock | CodeBlock, prismCodeTheme | A block of code on a themed well with a copy button, as on manhart.io. | src/components/CodeBlock/CodeBlock.prompt.md |
| Prose | Prose | Typographic styles for long-form content whose markup you don't control — Markdown, CMS output, case studies, release notes. | src/components/Prose/Prose.prompt.md |
| **Media** | | | |
| Media | Media | The image/video primitive. | src/components/Media/Media.prompt.md |
| Lightbox | Lightbox | Click-to-zoom image. | src/components/Lightbox/Lightbox.prompt.md |
| Figure | Figure | An image sized against the text column it sits in: fill the column, keep its own width, or break out to `big`, `wide` or full-bleed. | src/components/Figure/Figure.prompt.md |
| MaskedIcon | MaskedIcon | Renders any SVG/image **URL** as a CSS mask filled with `currentColor`, so an external icon file tints to the surrounding text color. | src/components/MaskedIcon/MaskedIcon.prompt.md |
| icons | ArrowIcon, ChevronIcon, MenuIcon, CloseIcon, GithubIcon, GlobeIcon, SearchIcon, CheckIcon, CopyIcon, CalendarIcon, ClockIcon, ReactIcon, TypeScriptIcon, SupabaseIcon, AstroIcon, SassIcon, NodeIcon, SwiftIcon, BlueskyIcon, DiscordIcon, XIcon, LockIcon, SunIcon, MoonIcon, MetalIcon, OrangeIcon, NvgIcon, SentryIcon, AndurilIcon, GarminIcon, MarlinIcon | Inline SVG icon components. | src/components/icons/icons.prompt.md |
| Avatar | Avatar, AvatarGroup, avatarInitials | A person's or organisation's picture. | src/components/Avatar/Avatar.prompt.md |
| **Theme** | | | |
| ThemeToggle | ThemeToggle, MANHART_THEMES, DEFAULT_THEME, THEME_STORAGE_KEY, applyTheme, getStoredTheme, MANHART_THEME_ICONS | A button that cycles the document through themes by setting `data-theme` on `<html>` and persisting the choice to `localStorage`. | src/components/ThemeToggle/ThemeToggle.prompt.md |

<!-- components:end -->

Live docs and examples: https://ui.manhart.io

## Tokens only (any framework)

Drop-in compiled CSS:

```ts
import "manhart-ui/tokens.css";
```

Or pull the SCSS source (to compose with your own):

```scss
@use "manhart-ui/scss" as *;
```

Then apply the tokens in your own base styles, e.g.:

```css
body { background: var(--surface000); color: var(--text-primary); }
h1   { font-family: var(--font-heading); font-size: var(--h1-size); }
.card{ border-radius: var(--radius-lg); padding: var(--space-5); }
```

Set the theme with `data-theme="dark" | "orange" | "metal" | "nvg"` on `<html>`
(light is the base `:root`). The legacy `.dark-theme` / `.orange-theme` /
`.metal-theme` / `.nvg-theme` body classes still work for non-React sites. Load fonts as in
the quick start.

## Shared theme registry

`themes.json` lists `{ name, label, className }` so app theme-togglers can
stay in sync with the package instead of hardcoding the list.

## Token reference

Every token with its value in every theme: **[`TOKENS.md`](./TOKENS.md)**
(generated from `dist/tokens.css` on build).

## Token categories

- **color** — `--surface000..500`, `--text-*`, `--divider`, `--link*`,
  `--card-*`, `--shadow-100..300`, `--red*`, `--media-filter` (per theme)
- **type** — `--font-sans/-mono/-heading`, `--h1..h6-*`, `--p-*`, `--label-*`
- **spacing** — `--space-0..12`
- **sizing** — `--radius-*`, `--icon-*`, `--container-*`, `--border-width`

Spacing/sizing are a starting scale — extend as real usage lands.

## Add a theme (one file)

1. Add `src/themes/_<name>.scss` with a `.<name>-theme, [data-theme="<name>"]`
   block overriding whatever tokens the theme changes (+ its `--sb-*`).
2. `@use "themes/<name>"` in `src/index.scss`.
3. Add it to `themes.json`.
4. `pnpm build` to regenerate `dist/tokens.css`.

## Build

```bash
pnpm build   # src/index.scss -> dist/tokens.css (committed, so installs need no build)
```
