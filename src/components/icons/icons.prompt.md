<!-- GENERATED from icons.md — do not edit. Run `pnpm build:prompts`. -->

Use the `icons` component from manhart-ui (already installed in this project).

Inline SVG icon components. Every icon shares one contract — `IconProps`: `size` (default `"1em"`, so it scales with font size), color from `currentColor`, decorative (`aria-hidden`) by default. All other SVG props pass through.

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
| `aria-hidden` | `boolean \| "true" \| "false"` | `true` | Pass `false` (plus `aria-label` + `role="img"`) for a meaningful standalone icon. |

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
- Icons are `aria-hidden` unless you pass `aria-hidden={false}`; `aria-label` alone is ignored by screen readers.
- Import from `"manhart-ui"`, not from internal `components/icons` paths.
