---
name: icons
category: Media
status: stable
since: 0.19.0
import: 'import { GithubIcon } from "manhart-ui";'
exports: [IconProps, ArrowIcon, ChevronIcon, MenuIcon, CloseIcon, GithubIcon, GlobeIcon, SearchIcon, CheckIcon, CopyIcon, CalendarIcon, ClockIcon, ReactIcon, TypeScriptIcon, SupabaseIcon, AstroIcon, SassIcon, NodeIcon, SwiftIcon, BlueskyIcon, DiscordIcon, XIcon, LockIcon, SunIcon, MoonIcon, MetalIcon, OrangeIcon, SentryIcon, AndurilIcon, GarminIcon, MarlinIcon]
related: [MaskedIcon, ThemeToggle, Button]
---

# icons

> Inline SVG icon components. Every icon shares one contract — `IconProps`:
> `size` (default `"1em"`, so it scales with font size), color from
> `currentColor`, decorative (`aria-hidden`) unless given an `aria-label`.
> All other SVG props pass through.

## When to use

- UI glyphs (arrows, menu, close, search, check, lock), social/tech/company marks, theme glyphs.

## When not to use

- Icon not in the set, available as an SVG file → **`MaskedIcon`**.
- Multi-color brand logos → `<img>`.

## Import

```tsx
import { GithubIcon } from "manhart-ui";
```

## Props — `IconProps`

Extends `SVGProps<SVGSVGElement>`; everything else (`className`, `style`,
`color`, `strokeWidth`, `aria-label`, `role`, …) is spread onto the `<svg>`
last and overrides defaults.

| Prop | Type | Default | Description |
|---|---|---|---|
| `size` | `number \| string` | `"1em"` | Sets both `width` and `height`. Number = px. |
| `aria-label` | `string` | — | Names a meaningful standalone icon: it is then exposed as `role="img"` instead of `aria-hidden`. `aria-labelledby` works the same. |
| `aria-hidden` | `boolean \| "true" \| "false"` | `true` unless labelled | Explicit value always wins over the default. |

## Exported icons

- UI: `ArrowIcon` (points left), `ChevronIcon` (points left), `MenuIcon`, `CloseIcon`, `SearchIcon`, `CheckIcon`, `CopyIcon`, `CalendarIcon`, `ClockIcon`, `LockIcon`, `GlobeIcon`.
- Social: `GithubIcon`, `BlueskyIcon`, `DiscordIcon`, `XIcon`.
- Tech: `ReactIcon`, `TypeScriptIcon`, `SupabaseIcon`, `AstroIcon`, `SassIcon`, `NodeIcon`, `SwiftIcon`.
- Theme glyphs (pair with `ThemeToggle`): `SunIcon`, `MoonIcon`, `MetalIcon`, `OrangeIcon`.
- Company marks: `SentryIcon`, `AndurilIcon`, `GarminIcon`, `MarlinIcon`.

## Behavior

- Each renders one `<svg>` with `width={size} height={size}` and a fixed `viewBox`.
- Unlabelled → `aria-hidden="true"`. With `aria-label` or `aria-labelledby` → `role="img"` and no `aria-hidden`. Explicit `aria-hidden` / `role` props override either default.
- Stroke icons (`fill="none" stroke="currentColor" strokeWidth="2"`): `ArrowIcon`, `CalendarIcon`, `CheckIcon`, `ClockIcon`, `CloseIcon`, `CopyIcon`, `GithubIcon`, `GlobeIcon`, `LockIcon`, `SearchIcon`, `SunIcon`; `OrangeIcon` mixes a stroked circle with paths. All others are `fill="currentColor"`.
- No CSS file, no state — safe in server components.

## Accessibility

- Decorative by default. Inside a labeled `Button`/link, leave as is.
- Icon-only control: put `aria-label` on the button, not the icon.
- Standalone meaningful icon (e.g. a lock marking a private item): `<LockIcon aria-label="Private" />` → `role="img"` with that name.

## Theming

No tokens; color is `currentColor` — set `color` on the icon or a parent
(e.g. `style={{ color: "var(--text-secondary)" }}`).

## Composition

- Inline beside text: default `1em` matches the font size.
- Inside `Button` / icon buttons, nav links, `ThemeToggle` options.

## Gotchas

- `ArrowIcon` and `ChevronIcon` point **left**; rotate with `style={{ transform: "rotate(180deg)" }}` (etc.) for other directions — there is no `direction` prop.
- Color via `color`/`currentColor`, not `fill` — overriding `fill` on stroke icons fills their shapes.
- `size` sets width and height together; don't pass both `width`/`height` unless you want non-square.
- Don't label an icon that sits inside an already-labelled button or link — it would be announced twice.
- Import from `"manhart-ui"`, not from internal `components/icons` paths.

## Example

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
