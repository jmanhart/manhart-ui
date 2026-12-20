---
name: Pill
category: Data
status: stable
since: 0.1.0
import: 'import { Pill } from "manhart-ui";'
exports: [Pill, PillProps, PillVariant, PillSize, PillTone]
related: [Button, TextLink, Card]
---

# Pill

> The single chip primitive, ported from manhart.io's `Pill.astro`. One component
> covers plain chips, stat `label`+`value` pairs, status chips, filter buttons,
> and links. Fully token-driven, so it adapts to every theme.

## When to use

- A compact label, tag, category, or status chip.
- A stat pair — a `label` ("Posts") next to a `value` (23).
- A filter button that toggles a `selected` (filled) state.
- A linkable tag (`href`) that routes to a filtered view.

## When not to use

- A full action (submit, open a dialog) → use **`Button`**.
- Standalone navigation text → use **`TextLink`**.
- A container for arbitrary content → use **`Card`**.

## Import

```tsx
import { Pill } from "manhart-ui";
```

## Props — `PillProps`

Extends `HTMLAttributes<HTMLElement>`, so `onClick`, `aria-*`, `title`, etc. pass
through to the rendered element.

| Prop | Type | Default | Description |
|---|---|---|---|
| `text` | `string` | — | Plain chip text. Alias for `children`. |
| `label` | `string` | — | Stat label, e.g. `"Posts"` — pair with `value`. |
| `value` | `string \| number` | — | Stat value, e.g. `23`. |
| `valueKey` | `string` | — | Sets `data-stat-key` on the value span (live re-count hook). |
| `icon` | `ReactNode` | — | Leading icon node. |
| `variant` | `"default" \| "primary" \| "secondary" \| "tertiary"` | `"default"` | Visual weight. |
| `tone` | `"neutral" \| "success" \| "warning" \| "error"` | `"neutral"` | Status colour (Shipped / Pending / Failed), the same tokens as `Alert`. Overrides the variant's colours; tone chips don't hover-restyle. |
| `size` | `"small" \| "medium"` | `"small"` | Visual size. |
| `interactive` | `boolean` | `true` | When `false`, renders a static, non-hoverable chip (stats, status). |
| `selected` | `boolean` | `false` | Filled/active state — selected filter or active status. |
| `href` | `string` | — | Renders the pill as an `<a>`. |
| `external` | `boolean` | `false` | Open the link in a new tab (adds `target="_blank"` + `rel`). |
| `as` | `"span" \| "a" \| "button"` | `"span"` | Element override. `href` always wins to `"a"`. |
| `children` | `ReactNode` | — | Same as `text`. |
| `className` | `string` | `""` | Extra class on the root. |

## Variants

| `variant` | Look |
|---|---|
| `default` *(default)* | `--surface200` fill, `--divider` border, secondary text. |
| `primary` | `--surface300` fill, primary text. |
| `secondary` | Transparent fill, `--divider` border. |
| `tertiary` | `--surface100` fill, borderless, tertiary text. |

## Sizes

| `size` | Padding | Font | Notes |
|---|---|---|---|
| `small` *(default)* | `0.25rem 0.5rem` | 11px | plain `text` is UPPERCASED + letter-spaced. |
| `medium` | `0.375rem 0.75rem` | 12px | |

## Behavior

- **Content resolution:** `content = text ?? children`. The chip renders (in order)
  `icon`, `label`, `value`, then `content` — any combination is valid.
- **Element:** `href` → `<a>`; otherwise the `as` value (`span` default). A `button`
  gets `type="button"`. `external` adds `target="_blank"` + `rel="noopener noreferrer"`.
- **Hover** only fires on interactive, text-bearing chips. A `--static` or
  `--icon-only` chip has `cursor: default` and no hover response. `tertiary` lifts
  `translateY(-1px)`; all variants gain a soft shadow (deeper on dark themes).
- **`selected`** renders the filled/active look (`--surface200`, bold, primary text).
- **Icon-only** (no `label` / `value` / text) shrinks the icon and drops hover.

## Accessibility

- Picks the right element: a `span` chip is decorative; use `href`/`as="a"` for a
  link or `as="button"` for an action, so semantics match behavior.
- `:focus-visible` draws a 2px `--link` ring (via box-shadow).
- **Known gap:** a `span` with an `onClick` is **not** keyboard-focusable or
  operable. For a clickable chip use `as="button"` (or `href`), not a bare `span`.
- Icon-only chips carry no accessible name — pass `aria-label` or a `title`.

## Theming

Token-driven — adapts across light/dark/orange/metal.

| Part | Token |
|---|---|
| Radius / border width | `--radius-sm` / `--border-width` |
| Default fill / border | `--surface200` / `--divider` |
| Primary / secondary / tertiary fill | `--surface300` / transparent / `--surface100` |
| Stat label / value color | `--text-tertiary` / `--text-secondary` |
| Hover borders | `--text-tertiary` / `--text-secondary` |
| Selected fill / border | `--surface200` / `--text-secondary` |
| Tone (success / warning / error) | `--success` / `--warning` / `--red100` (dark: `--red200`): 12% tint, 45% border, text mixed toward `--text-primary`; orange theme sits on `--inverse` |
| Focus ring | `--link` |

Dark themes deepen the hover shadow. Change the look via tokens, never by
overriding `.mui-*` classes.

## Composition

- A single component — internal spans (`mui-pill__icon`, `__label`, `__value`,
  `__text`) are layout only, not exported.
- **Four shapes, one component:** plain chip (`text`), stat pair (`label`+`value`),
  link (`href`), and filter button (`as="button"` + `selected`).
- `valueKey` sets `data-stat-key` on the value span so an app-level script can live
  re-count a stat without re-rendering the pill.

## Gotchas

- **Renamed from `Badge` in 0.47.0** (props unchanged): `Badge` → `Pill`,
  `BadgeProps` / `BadgeVariant` / `BadgeSize` / `BadgeTone` → `Pill*`, classes
  `mui-badge*` → `mui-pill*`.
- Interactive (`onClick`, `href` with a client router) → **`"use client"`** in
  Next.js RSC.
- **A clickable `span` isn't accessible** — use `as="button"` or `href`, not an
  `onClick` on the default span.
- **`href` overrides `as`** — passing both `as="button"` and `href` still renders
  an `<a>`.
- `text` and `children` are the same slot (`text` wins); don't pass both.
- Hover styling is suppressed for `interactive={false}` and for icon-only chips —
  a static stat pill intentionally won't react to the pointer.
- Small `text` is auto-UPPERCASED + letter-spaced; pre-formatted casing will be
  overridden at `size="small"`.
- Status colour is `tone`, not `variant` (`variant` is visual weight only). Pair a tone with readable text: colour alone doesn't carry meaning, and the metal theme renders every tone in its single red. Use `Alert` when the status itself is the message.

## Example

```tsx
import { Pill } from "manhart-ui";

function PostCardMeta({ tags, active, onToggle }: {
  tags: string[]; active: string | null; onToggle: (t: string) => void;
}) {
  return (
    <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
      <Pill label="Posts" value={23} interactive={false} />
      <Pill tone="success" interactive={false}>Published</Pill>
      {tags.map((t) => (
        <Pill
          key={t}
          as="button"
          text={t}
          selected={t === active}
          onClick={() => onToggle(t)}
        />
      ))}
    </div>
  );
}
```
