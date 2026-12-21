<!-- GENERATED from dist/tokens.css — do not edit. Run `pnpm build`. -->

# Token reference

Every design token, its base value (`:root`, which is the **light** theme)
and each theme's override (blank = inherits the base). Themes: `data-theme` on `<html>`.
Use them as `var(--token)`; never hard-code a colour, size or font the kit has a token for.

## Surfaces & text

| Token | light (base) | dark | orange | metal |
|---|---|---|---|---|
| `--media-filter` |  | `grayscale(100%) contrast(1.1)` | `sepia(0.5) saturate(3) hue-rotate(350deg) brightness(1.1)` | `grayscale(100%) contrast(1.3) brightness(0.9)` |
| `--surface010` |  | `#eeeeee` | `#401100` |  |
| `--surface000` |  | `#0b0b0b` | `#ff6b35` | `#000000` |
| `--surface100` |  | `#171717` | `#ff7a4a` | `#1a0000` |
| `--surface200` |  | `#221b28` | `#ff8a5f` | `#2d0000` |
| `--surface300` |  | `#29232f` | `#ff9a74` | `#3d0000` |
| `--surface400` |  | `#4e3f58` | `#ffaa89` | `#5c0000` |
| `--surface500` |  | `#929292` | `#8f2900` | `#8b0000` |
| `--text-primary` |  | `#ededed` | `#ffffff` | `#ff0000` |
| `--text-secondary` |  | `#b3b3b3` | `#ffffff` | `#cc0000` |
| `--text-tertiary` |  | `#747474` | `#ffffff` | `#990000` |
| `--inverse` |  | `#ffffff` | `#ffffff` | `#ffffff` |
| `--divider` |  | `#444444` | `#cc4400` | `#4d0000` |
| `--link` |  | `#d1d1d1` | `#aa3300` | `#ff3333` |
| `--link-hover` |  | `#ffffff` | `#aa3300` | `#ff6666` |
| `--card-text` |  | `#f3f3f3` | `#ffffff` | `#ff0000` |
| `--card-shadow` |  | `0 2px 8px rgba(0, 0, 0, 0.4)` | `0 2px 8px rgba(204, 68, 0, 0.3)` | `0 2px 8px rgba(255, 0, 0, 0.3)` |
| `--card-shadow-hover` |  | `0 4px 16px rgba(0, 0, 0, 0.6)` | `0 4px 16px rgba(204, 68, 0, 0.4)` | `0 4px 16px rgba(255, 0, 0, 0.5)` |
| `--knob-surface` |  | `var(--surface400)` |  | `var(--surface400)` |
| `--knob-track` |  | `var(--surface300)` |  | `var(--surface300)` |
| `--knob-shadow` |  | `0 1px 2px rgba(0, 0, 0, 0.6), 0 2px 6px rgba(0, 0, 0, 0.45)` |  | `0 1px 2px rgba(0, 0, 0, 0.6), 0 2px 6px rgba(0, 0, 0, 0.45)` |
| `--knob-border-hover` |  | `var(--surface500)` |  | `var(--surface500)` |

## Accent & status

| Token | light (base) | dark | orange | metal |
|---|---|---|---|---|
| `--red100` |  | `#c60202` | `#c60202` | `#ff0000` |
| `--red200` |  | `#ff8484` | `#ff8484` | `#ff3333` |
| `--red300` |  | `#ffb3b3` | `#ffb3b3` | `#ff6666` |
| `--success` |  | `var(--green200)` | `#0b5d2a` | `var(--text-primary)` |
| `--warning` |  | `var(--amber200)` | `#6b3d00` | `var(--text-primary)` |
| `--accent` |  |  | `var(--inverse)` | `var(--red100)` |
| `--accent-text` |  |  | `var(--surface000)` | `#000000` |

## Typography

| Token | light (base) | dark | orange | metal |
|---|---|---|---|---|
| `--h1-weight` |  |  | `500` | `600` |
| `--h2-weight` |  |  | `500` | `400` |
| `--h3-weight` |  |  | `500` |  |
| `--h4-weight` |  |  | `500` |  |
| `--h5-weight` |  |  | `500` |  |
| `--h6-weight` |  |  | `500` |  |
| `--p-weight` |  |  | `500` |  |
| `--font-heading` |  |  |  | `"Pirata One", cursive` |
| `--font-display` |  |  |  | `var(--font-heading)` |
| `--h1-size` |  |  |  | `3.5rem` |
| `--h2-size` |  |  |  | `2.5rem` |
| `--h2-line-height` |  |  |  | `2.75rem` |
| `--h3-size` |  |  |  | `2em` |
| `--h4-size` |  |  |  | `1.375rem` |

## Spacing

| Token | light (base) | dark | orange | metal |
|---|---|---|---|---|
| `--space-0` | `0` |  |  |  |
| `--space-1` | `0.25rem` |  |  |  |
| `--space-2` | `0.5rem` |  |  |  |
| `--space-3` | `0.75rem` |  |  |  |
| `--space-4` | `1rem` |  |  |  |
| `--space-5` | `1.5rem` |  |  |  |
| `--space-6` | `2rem` |  |  |  |
| `--space-7` | `2.5rem` |  |  |  |
| `--space-8` | `3rem` |  |  |  |
| `--space-10` | `4rem` |  |  |  |
| `--space-12` | `6rem` |  |  |  |

## Radius, borders, shadows

| Token | light (base) | dark | orange | metal |
|---|---|---|---|---|
| `--radius-sm` | `4px` |  |  |  |
| `--radius-md` | `8px` |  |  |  |
| `--radius-lg` | `12px` |  |  |  |
| `--radius-pill` | `999px` |  |  |  |
| `--border-width` | `1px` |  |  |  |
| `--shadow-100` |  | `0 1px 3px rgba(0, 0, 0, 0.35), 0 1px 1px rgba(0, 0, 0, 0.3)` | `0 1px 3px rgba(204, 68, 0, 0.2), 0 1px 1px rgba(204, 68, 0, 0.15)` | `0 1px 3px rgba(255, 0, 0, 0.2), 0 1px 1px rgba(255, 0, 0, 0.15)` |
| `--shadow-200` |  | `0 3px 8px rgba(0, 0, 0, 0.5), 0 1px 3px rgba(0, 0, 0, 0.4)` | `0 3px 8px rgba(204, 68, 0, 0.3), 0 1px 3px rgba(204, 68, 0, 0.2)` | `0 3px 8px rgba(255, 0, 0, 0.35), 0 1px 3px rgba(255, 0, 0, 0.25)` |
| `--shadow-300` |  | `0 6px 18px rgba(0, 0, 0, 0.65), 0 2px 5px rgba(0, 0, 0, 0.45)` | `0 6px 16px rgba(204, 68, 0, 0.45), 0 2px 5px rgba(204, 68, 0, 0.25)` | `0 6px 16px rgba(255, 0, 0, 0.5), 0 2px 5px rgba(255, 0, 0, 0.3)` |

## Sizing

| Token | light (base) | dark | orange | metal |
|---|---|---|---|---|
| `--icon-sm` | `12px` |  |  |  |
| `--icon-md` | `16px` |  |  |  |
| `--icon-lg` | `24px` |  |  |  |
| `--container-sm` | `640px` |  |  |  |
| `--container-md` | `820px` |  |  |  |
| `--container-lg` | `1024px` |  |  |  |

## Motion (durations drop to 0ms under prefers-reduced-motion)

| Token | light (base) | dark | orange | metal |
|---|---|---|---|---|
| `--duration-fast` | `180ms` |  |  |  |
| `--duration-medium` | `300ms` |  |  |  |
| `--duration-slow` | `400ms` |  |  |  |
| `--duration-spin` | `0.8s` |  |  |  |
| `--duration-shimmer` | `1.5s` |  |  |  |
| `--ease-standard` | `ease` |  |  |  |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` |  |  |  |
| `--ease-in` | `cubic-bezier(0.7, 0, 0.84, 0)` |  |  |  |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` |  |  |  |
| `--ease-spring` | `cubic-bezier(0.34, 1.4, 0.64, 1)` |  |  |  |

## Scrollbar

| Token | light (base) | dark | orange | metal |
|---|---|---|---|---|
| `--sb-track` |  | `#171717` | `#ff8a5f` | `#1a0000` |
| `--sb-thumb` |  | `#4e3f58` | `#aa3300` | `#5c0000` |
| `--sb-hover` |  | `#d1d1d1` | `#8f2900` | `#ff3333` |

## Other

| Token | light (base) | dark | orange | metal |
|---|---|---|---|---|
| `--drawer-sm` | `260px` |  |  |  |
| `--drawer-md` | `448px` |  |  |  |
| `--drawer-lg` | `640px` |  |  |  |
| `--timeline-card-bg` |  | `var(--surface200)` | `var(--surface200)` | `var(--surface200)` |
| `--toast-bg` |  | `var(--surface200)` | `var(--surface200)` | `var(--surface200)` |
| `--tooltip-bg` |  | `var(--surface200)` | `var(--surface200)` | `var(--surface200)` |
| `--popover-bg` |  | `var(--surface200)` | `var(--surface200)` | `var(--surface200)` |
| `--avatar-1` |  | `var(--blue200)` | `var(--text-primary)` | `var(--text-primary)` |
| `--avatar-2` |  | `var(--green200)` | `var(--text-primary)` | `var(--text-primary)` |
| `--avatar-3` |  | `var(--violet200)` | `var(--text-primary)` | `var(--text-primary)` |
| `--avatar-4` |  | `var(--amber200)` | `var(--text-primary)` | `var(--text-primary)` |
| `--avatar-5` |  | `var(--rose200)` | `var(--text-primary)` | `var(--text-primary)` |
| `--avatar-6` |  | `var(--teal200)` | `var(--text-primary)` | `var(--text-primary)` |
| `--scroll-shade` |  | `rgba(0, 0, 0, 0.35)` |  | `rgba(0, 0, 0, 0.45)` |
