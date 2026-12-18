---
name: MaskedIcon
category: Media
status: stable
since: 0.19.0
import: 'import { MaskedIcon } from "manhart-ui";'
exports: [MaskedIcon, MaskedIconProps]
related: [icons, Media]
---

# MaskedIcon

> Renders any SVG/image **URL** as a CSS mask filled with `currentColor`, so
> an external icon file tints to the surrounding text color. Optional circular
> badge.

## When to use

- Icons you only have as files/URLs (CMS uploads, `/public/*.svg`) that must follow text color and theme.

## When not to use

- The icon exists in the kit → the **icon components** (`GithubIcon`, …).
- Multi-color logos or photos → `<img>` / **`Media`** (masking flattens to one color).

## Import

```tsx
import { MaskedIcon } from "manhart-ui";
```

## Props — `MaskedIconProps`

Extends `HTMLAttributes<HTMLSpanElement>`; rest props go to the outer `<span>`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `src` | `string` | — | Required. URL used as `mask-image`. |
| `size` | `number \| string` | `24` | Glyph width/height; a number means px, a string is any CSS length. |
| `badge` | `boolean` | `false` | Wrap the glyph in a bordered pill/circle; badge grows around the `size` glyph. |
| `label` | `string` | — | Accessible name. Set ⇒ `role="img"` + `aria-label`; unset ⇒ `aria-hidden`. |

## Behavior

- Markup: `<span class="mui-masked-icon">` > `<span class="mui-masked-icon__glyph">`, inline-flex, centered.
- Glyph `background-color: currentColor` masked by `src` (`contain`, centered, no-repeat). Only the alpha of the source matters.
- Your `style` is merged first; the size/src CSS variables are applied after it.
- With `badge`, outer box becomes `auto` sized: glyph `size` + `--space-2` padding + border.

## Accessibility

- Decorative by default (`aria-hidden`). Pass `label` when it conveys meaning without adjacent text.
- Not focusable by itself; has a `--link` focus ring if you add `tabIndex`.

## Theming

Color = inherited `color` (set `color` on it or a parent, e.g. `var(--text-secondary)`).
Badge: `--surface100` background, `--border-width` solid `--divider`,
`--radius-pill`, `--space-2` padding. Focus `--link`.

## Composition

- Inline in buttons/links next to text; it inherits the link/button color.

## Gotchas

- `src` is a URL, not a React component or SVG markup.
- Cross-origin `src` needs CORS headers or the mask won't render.
- Always single-color; source colors are discarded.
- `aria-hidden` is the default — pass `label` for standalone meaningful icons.
- Don't override `.mui-masked-icon*` classes; tint via `color`, theme via tokens.

## Example

```tsx
import { MaskedIcon } from "manhart-ui";

<a href="https://figma.com/@manhart" style={{ color: "var(--text-secondary)" }}>
  <MaskedIcon src="/icons/figma.svg" size={20} badge label="Figma" />
</a>
```
