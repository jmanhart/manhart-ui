<!-- GENERATED from Badge.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Badge` component from manhart-ui (already installed in this project).

The single chip primitive — it consolidates the old Tag and Pill. One component covers plain chips, stat `label`+`value` pairs, status chips, filter buttons, and links. Fully token-driven, so it adapts to every theme.

Import:
```tsx
import { Badge } from "manhart-ui";
```

Example:
```tsx
import { Badge } from "manhart-ui";

function PostCardMeta({ tags, active, onToggle }: {
  tags: string[]; active: string | null; onToggle: (t: string) => void;
}) {
  return (
    <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
      <Badge label="Posts" value={23} interactive={false} />
      {tags.map((t) => (
        <Badge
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
- Interactive (`onClick`, `href` with a client router) → **`"use client"`** in Next.js RSC.
- **A clickable `span` isn't accessible** — use `as="button"` or `href`, not an `onClick` on the default span.
- **`href` overrides `as`** — passing both `as="button"` and `href` still renders an `<a>`.
- `text` and `children` are the same slot (`text` wins); don't pass both.
- Hover styling is suppressed for `interactive={false}` and for icon-only chips — a static stat badge intentionally won't react to the pointer.
- Small `text` is auto-UPPERCASED + letter-spaced; pre-formatted casing will be overridden at `size="small"`.
