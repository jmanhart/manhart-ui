---
name: Prose
category: Typography
status: beta
since: 0.48.0
import: 'import { Prose } from "manhart-ui";'
exports: [Prose, ProseProps, ProseMarker]
related: [List, Card, ContentLayout]
---

# Prose

> Typographic styles for long-form content whose markup you don't control —
> Markdown, CMS output, case studies, release notes. Wrap it and plain `ul`,
> `ol`, `li`, nested lists, `blockquote` and `hr` pick up the kit's styles
> (borrowed from manhart.io): hanging markers, tokenised spacing, tertiary
> markers. Also available as the `mui-prose` class for non-React apps.

## When to use

- Rendered Markdown / MDX, a CMS rich-text field, a case-study body, a
  docs page.
- Any block where bullets, numbers or quotes come from plain HTML.

## When not to use

- A list of items with titles, links and trailing meta → **`List`** /
  **`ListRow`**.
- Tabular data → **`DataTable`**.
- A single status → **`Pill`**.

## Import

```tsx
import { Prose } from "manhart-ui";
```

Non-React (Astro, plain HTML): load `manhart-ui/components.css` and add
`class="mui-prose"` to the wrapper.

## Props — `ProseProps`

Extends `HTMLAttributes<HTMLElement>` (`id`, `className`, `style`…).

| Prop | Type | Default | Description |
|---|---|---|---|
| `as` | `ElementType` | `"div"` | Element to render (`"article"`, `"section"`…). |
| `marker` | `"disc" \| "circle" \| "square" \| "dash" \| "none"` | — (token: disc) | Bullet style for this block's top-level `ul`s. |

## Behavior

- **Only unclassed elements are styled.** `ul`, `ol`, `blockquote`, `hr`
  with no `class` attribute. Kit components that render lists (Select,
  Dropdown, Sidebar, TableOfContents) keep their own styles inside Prose.
- **Lists:** markers sit outside the text (wrapped lines align with the first
  line), `--list-indent` from the edge, `--list-item-gap` between items, no gap
  after the last item, `--space-4` after the list.
- **Nested lists:** a `ul` inside a `li` uses `--list-marker-nested`
  (circle) and sits `--list-item-gap` under its parent item.
- **Ordered lists:** `--list-marker-ordered` (decimal), tabular numbers.
- **Blockquote:** 4px `--divider` left rule, `--text-secondary`.
- **Rule (`hr`):** 1px `--divider`, `--space-6` above and below.
- `p` and headings are not restyled; they keep the app's base styles.

## Accessibility

- Markers are CSS `list-style-type`, so `ul` / `ol` semantics and the item
  count are announced normally. `marker="none"` keeps list semantics.
- Prose adds no ARIA; pick a meaningful `as` (`article`, `section`).

## Theming

| Part | Token |
|---|---|
| Bullet / nested bullet / numbering | `--list-marker` (disc) / `--list-marker-nested` (circle) / `--list-marker-ordered` (decimal) |
| Indent / item gap | `--list-indent` (1.5em) / `--list-item-gap` (0.5em) |
| Marker colour | `--list-marker-color` (optional; falls back to `--text-tertiary`) |
| Item text | inherits colour; `--p-size`, `--body-line-height` |
| Line length | `--measure` (60ch; set kit-wide in `tokens.css` on `p`, `dd`, `blockquote` and plain list items; `none` lifts it) |
| Blockquote | `--divider` rule, `--text-secondary`, `--space-4` |
| Rule | `--divider`, `--border-width`, `--space-6` |

Markers take any CSS `list-style-type` value: keywords (`disc`, `square`,
`lower-alpha`, `upper-roman`…) or a quoted string (`"– "`). Set the token to
change it everywhere, or `marker` per block.

## Gotchas

- A list **with a class** is ignored on purpose. To style your own classed
  list like prose, drop the class or style it yourself.
- `marker` only changes top-level bullets; nested ones still use
  `--list-marker-nested`.
- `status: beta`: more bullet styles (custom glyphs, icons) are planned; the
  `marker` prop and tokens above won't change.

## Example

```tsx
import { Prose } from "manhart-ui";

function ReleaseNotes() {
  return (
    <Prose as="article">
      <h2>0.48.0</h2>
      <ul>
        <li>New: Prose for long-form content.</li>
        <li>
          Lists:
          <ul>
            <li>hanging disc markers</li>
            <li>nested circles</li>
          </ul>
        </li>
      </ul>
      <blockquote>
        <p>Make it work, make it right, make it fast.</p>
      </blockquote>
    </Prose>
  );
}
```
