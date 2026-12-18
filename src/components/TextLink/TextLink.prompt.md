<!-- GENERATED from TextLink.md — do not edit. Run `pnpm build:prompts`. -->

Use the `TextLink` component from manhart-ui (already installed in this project).

The shared inline link primitive, matching manhart.io's `.internal-link`: a tertiary-coloured link with an animated underline that thickens and darkens on hover/active while the text shifts tertiary → primary. It's a plain `<a>`, so every native anchor attribute passes straight through.

Import:
```tsx
import { TextLink } from "manhart-ui";
```

Props:

Extends `AnchorHTMLAttributes<HTMLAnchorElement>` — `href`, `target`, `rel`,
`onClick`, `aria-*`, etc. all pass through to the underlying `<a>`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `active` | `boolean` | `false` | Marks the current/selected link — applies the hover treatment and sets `aria-current="page"`. |
| `size` | `"small" \| "medium" \| "large"` | — | Type-scale size. Omit to inherit the surrounding font-size. |
| `arrow` | `boolean` | `false` | Add a trailing arrow glyph that slides on hover. |
| `arrowDirection` | `"right" \| "up-right"` | `"right"` | Which arrow — `→` (same page) or `↗` (external / new context). |
| `className` | `string` | — | Extra class on the anchor for parent overrides. |
| `children` | `ReactNode` | — | Link text. |

Example:
```tsx
import { TextLink } from "manhart-ui";

function Nav({ pathname }: { pathname: string }) {
  return (
    <nav>
      <TextLink size="medium" href="/" active={pathname === "/"}>
        Home
      </TextLink>
      <TextLink size="medium" href="/work" active={pathname === "/work"}>
        Work
      </TextLink>
      <TextLink size="medium" href="https://github.com/manhart" target="_blank"
        rel="noopener" arrow arrowDirection="up-right">
        GitHub
      </TextLink>
    </nav>
  );
}
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- Has an `onClick`/interactive surface → **`"use client"`** in Next.js RSC if you attach handlers.
- **No `href` → not keyboard-focusable.** For a button-like action, prefer **`Button`**; use `TextLink` for real navigation.
- Omitting `size` inherits the parent font-size **on purpose** — set it only when you want to break from the surrounding scale.
- The arrow is `aria-hidden`; `arrowDirection="up-right"` is a visual hint, not an accessible "opens in new tab" announcement. Add `rel="noopener"` + context yourself for external links.
- `active` is cosmetic + `aria-current`; it does not stop navigation or change `href`.
