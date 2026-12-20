<!-- GENERATED from icons.md — do not edit. Run `pnpm build:prompts`. -->

Use the `icons` component from manhart-ui (already installed in this project).

Inline SVG icon components. Every icon shares one contract — `IconProps`: `size` (default `"1em"`, so it scales with font size), color from `currentColor`, decorative (`aria-hidden`) unless given an `aria-label`. All other SVG props pass through.

Import:
```tsx
import { GithubIcon } from "manhart-ui";
```

Props:

Extends `SVGProps<SVGSVGElement>`; everything else (`className`, `style`,
`color`, `strokeWidth`, `aria-label`, `role`, …) is spread onto the `<svg>`
last and overrides defaults.

| Prop | Type | Default | Description |
|---|---|---|---|
| `size` | `number \| string` | `"1em"` | Sets both `width` and `height`. Number = px. |
| `aria-label` | `string` | — | Names a meaningful standalone icon: it is then exposed as `role="img"` instead of `aria-hidden`. `aria-labelledby` works the same. |
| `aria-hidden` | `boolean \| "true" \| "false"` | `true` unless labelled | Explicit value always wins over the default. |

Example:
```tsx
import { GithubIcon, SearchIcon } from "manhart-ui";

<>
  <a href="https://github.com/manhart" aria-label="GitHub" style={{ color: "var(--text-secondary)" }}>
    <GithubIcon size={20} />
  </a>
  <span style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>
    <SearchIcon />
    Search
  </span>
</>
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- `ArrowIcon` and `ChevronIcon` point **left**; rotate with `style={{ transform: "rotate(180deg)" }}` (etc.) for other directions — there is no `direction` prop.
- Color via `color`/`currentColor`, not `fill` — overriding `fill` on stroke icons fills their shapes.
- `size` sets width and height together; don't pass both `width`/`height` unless you want non-square.
- Don't label an icon that sits inside an already-labelled button or link — it would be announced twice.
- Import from `"manhart-ui"`, not from internal `components/icons` paths.
