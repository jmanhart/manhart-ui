<!-- GENERATED from Pill.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Pill` component from manhart-ui (already installed in this project).

The single chip primitive, ported from manhart.io's `Pill.astro`. One component covers plain chips, stat `label`+`value` pairs, status chips, filter buttons, and links. Fully token-driven, so it adapts to every theme.

Import:
```tsx
import { Pill } from "manhart-ui";
```

Props:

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

Example:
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

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- **Renamed from `Badge` in 0.47.0** (props unchanged): `Badge` → `Pill`, `BadgeProps` / `BadgeVariant` / `BadgeSize` / `BadgeTone` → `Pill*`, classes `mui-badge*` → `mui-pill*`.
- Interactive (`onClick`, `href` with a client router) → **`"use client"`** in Next.js RSC.
- **A clickable `span` isn't accessible** — use `as="button"` or `href`, not an `onClick` on the default span.
- **`href` overrides `as`** — passing both `as="button"` and `href` still renders an `<a>`.
- `text` and `children` are the same slot (`text` wins); don't pass both.
- Hover styling is suppressed for `interactive={false}` and for icon-only chips — a static stat pill intentionally won't react to the pointer.
- Small `text` is auto-UPPERCASED + letter-spaced; pre-formatted casing will be overridden at `size="small"`.
- Status colour is `tone`, not `variant` (`variant` is visual weight only). Pair a tone with readable text: colour alone doesn't carry meaning, and the metal theme renders every tone in its single red. Use `Alert` when the status itself is the message.
