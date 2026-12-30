<!-- GENERATED from dist/tokens.css — do not edit. Run `pnpm build`. -->

# Token reference

Every design token, its base value (`:root`, which is the **light** theme)
and each theme's override (blank = inherits the base). Themes: `data-theme` on `<html>`.
Use them as `var(--token)`; never hard-code a colour, size or font the kit has a token for.

## Surfaces & text

| Token | light (base) | dark | orange | metal | nvg |
|---|---|---|---|---|---|
| `--media-filter` | `none` | `grayscale(100%) contrast(1.1)` | `sepia(0.5) saturate(3) hue-rotate(350deg) brightness(1.1)` | `grayscale(100%) contrast(1.3) brightness(0.9)` | `grayscale(100%) sepia(100%) hue-rotate(118deg) saturate(1.8) brightness(0.85) contrast(1.15)` |
| `--surface000` | `#ffffff` | `#0b0b0b` | `#ff6b35` | `#000000` | `#020e0b` |
| `--surface100` | `#f6f6f6` | `#171717` | `#ff7a4a` | `#1a0000` | `#051a15` |
| `--surface200` | `#eeeeee` | `#221b28` | `#ff8a5f` | `#2d0000` | `#09261f` |
| `--surface300` | `#e9e8e8` | `#29232f` | `#ff9a74` | `#3d0000` | `#0e352b` |
| `--surface400` | `#c4c4c4` | `#4e3f58` | `#ffaa89` | `#5c0000` | `#174d40` |
| `--surface500` | `#acacac` | `#929292` | `#8f2900` | `#8b0000` | `#2c7a66` |
| `--text-primary` | `#222222` | `#ededed` | `#ffffff` | `#ff0000` | `#8ff5d2` |
| `--text-secondary` | `#4c4c4c` | `#b3b3b3` | `#ffffff` | `#cc0000` | `#62cfae` |
| `--text-tertiary` | `#7c7c7c` | `#747474` | `#ffffff` | `#990000` | `#3f9a80` |
| `--inverse` | `#000000` | `#ffffff` | `#ffffff` | `#ffffff` | `#e6fff6` |
| `--divider` | `#d1d1d1` | `#444444` | `#cc4400` | `#4d0000` | `#1b4a3e` |
| `--link` | `#444444` | `#d1d1d1` | `#aa3300` | `#ff3333` | `#b4ffe6` |
| `--link-hover` | `#000000` | `#ffffff` | `#aa3300` | `#ff6666` | `#e0fff4` |
| `--card-text` | `#222222` | `#f3f3f3` | `#ffffff` | `#ff0000` | `#8ff5d2` |
| `--card-shadow` | `0 0 1px rgba(0, 0, 0, 0.04)` | `0 2px 8px rgba(255, 255, 255, 0.12)` | `0 2px 8px rgba(204, 68, 0, 0.3)` | `0 2px 8px rgba(255, 0, 0, 0.3)` | `0 2px 8px rgba(143, 245, 210, 0.16)` |
| `--card-shadow-hover` | `0 4px 16px rgba(0, 0, 0, 0.08)` | `0 4px 16px rgba(255, 255, 255, 0.22)` | `0 4px 16px rgba(204, 68, 0, 0.4)` | `0 4px 16px rgba(255, 0, 0, 0.5)` | `0 4px 16px rgba(143, 245, 210, 0.3)` |
| `--knob-surface` | `initial` | `var(--surface400)` |  | `var(--surface400)` | `var(--surface400)` |
| `--knob-track` | `initial` | `var(--surface300)` |  | `var(--surface300)` | `var(--surface300)` |
| `--knob-shadow` | `initial` | `0 1px 2px rgba(0, 0, 0, 0.6), 0 2px 6px rgba(0, 0, 0, 0.45)` |  | `0 1px 2px rgba(0, 0, 0, 0.6), 0 2px 6px rgba(0, 0, 0, 0.45)` | `0 1px 2px rgba(0, 0, 0, 0.6), 0 2px 6px rgba(0, 0, 0, 0.45)` |
| `--knob-border-hover` | `initial` | `var(--surface500)` |  | `var(--surface500)` | `var(--surface500)` |
| `--surface010` | `initial` | `#eeeeee` | `#401100` |  |  |

## Code

| Token | light (base) | dark | orange | metal | nvg |
|---|---|---|---|---|---|
| `--astro-code-background` | `var(--code-bg)` |  |  |  |  |
| `--astro-code-foreground` | `var(--code-fg)` |  |  |  |  |
| `--astro-code-border` | `var(--code-border)` |  |  |  |  |
| `--astro-code-token-comment` | `var(--code-comment)` |  |  |  |  |
| `--astro-code-token-keyword` | `var(--code-keyword)` |  |  |  |  |
| `--astro-code-token-string` | `var(--code-string)` |  |  |  |  |
| `--astro-code-token-string-expression` | `var(--code-string-expression)` |  |  |  |  |
| `--astro-code-token-constant` | `var(--code-constant)` |  |  |  |  |
| `--astro-code-token-function` | `var(--code-function)` |  |  |  |  |
| `--astro-code-token-parameter` | `var(--code-parameter)` |  |  |  |  |
| `--astro-code-token-punctuation` | `var(--code-punctuation)` |  |  |  |  |
| `--astro-code-token-link` | `var(--code-link)` |  |  |  |  |
| `--astro-code-token-inserted` | `var(--code-inserted)` |  |  |  |  |
| `--astro-code-token-deleted` | `var(--code-deleted)` |  |  |  |  |
| `--astro-code-token-changed` | `var(--code-changed)` |  |  |  |  |
| `--code-bg` | `#f6f8fa` | `#24292e` | `#2b0c00` | `#0d0000` | `#010907` |
| `--code-fg` | `#24292e` | `#e1e4e8` | `#ffe0cc` | `#ff6666` | `#8ff5d2` |
| `--code-border` | `transparent` | `transparent` | `transparent` | `#8b0000` | `#174d40` |
| `--code-comment` | `#6a737d` | `#6a737d` | `#b3663d` | `#8a2020` | `#3f7a68` |
| `--code-keyword` | `#d73a49` | `#f97583` | `#ffb37a` | `#ff1a1a` | `#d6fff1` |
| `--code-string` | `#032f62` | `#9ecbff` | `#ffd9b3` | `#ff9999` | `#b4ffe6` |
| `--code-string-expression` | `#032f62` | `#85e89d` | `#ffd9b3` | `#ff9999` | `#b4ffe6` |
| `--code-constant` | `#005cc5` | `#79b8ff` | `#ffaa70` | `#ff3b3b` | `#e0fff4` |
| `--code-function` | `#6f42c1` | `#b392f0` | `#ff9a5f` | `#ff5252` | `#c2ffea` |
| `--code-parameter` | `#24292e` | `#e1e4e8` | `#ffccaa` | `#d96666` | `#72dcb9` |
| `--code-punctuation` | `#24292e` | `#e1e4e8` | `#ff8a5f` | `#cc4444` | `#55b396` |
| `--code-link` | `#032f62` | `#9ecbff` | `#ffb37a` | `#ff8080` | `#b4ffe6` |
| `--code-inserted` | `#22863a` | `#85e89d` | `#ffcc99` | `#ff8080` | `#b4ffe6` |
| `--code-deleted` | `#b31d28` | `#fdaeb7` | `#cc4400` | `#990000` | `#3f7a68` |
| `--code-changed` | `#e36209` | `#ffab70` | `#ff9a5f` | `#ff5252` | `#d6fff1` |

## Accent & status

| Token | light (base) | dark | orange | metal | nvg |
|---|---|---|---|---|---|
| `--red100` | `#c60202` | `#c60202` | `#c60202` | `#ff0000` | `#d6fff1` |
| `--red200` | `#ff8484` | `#ff8484` | `#ff8484` | `#ff3333` | `#b4ffe6` |
| `--red300` | `#ffb3b3` | `#ffb3b3` | `#ffb3b3` | `#ff6666` | `#e0fff4` |
| `--success` | `var(--green100)` | `var(--green200)` | `#0b5d2a` | `var(--text-primary)` | `var(--text-primary)` |
| `--warning` | `var(--amber100)` | `var(--amber200)` | `#6b3d00` | `var(--text-primary)` | `var(--text-primary)` |
| `--accent` | `var(--orange100)` |  | `var(--inverse)` | `var(--red100)` | `var(--text-primary)` |
| `--accent-text` | `#ffffff` |  | `var(--surface000)` | `#000000` | `#021410` |

## Utility palette (theme-agnostic)

| Token | light (base) | dark | orange | metal | nvg |
|---|---|---|---|---|---|
| `--orange100` | `#ea580c` |  |  |  |  |
| `--orange200` | `#fb923c` |  |  |  |  |
| `--orange300` | `#fdba74` |  |  |  |  |
| `--amber100` | `#d97706` |  |  |  |  |
| `--amber200` | `#fbbf24` |  |  |  |  |
| `--amber300` | `#fcd34d` |  |  |  |  |
| `--yellow100` | `#ca8a04` |  |  |  |  |
| `--yellow200` | `#facc15` |  |  |  |  |
| `--yellow300` | `#fde047` |  |  |  |  |
| `--lime100` | `#65a30d` |  |  |  |  |
| `--lime200` | `#a3e635` |  |  |  |  |
| `--lime300` | `#bef264` |  |  |  |  |
| `--green100` | `#16a34a` |  |  |  |  |
| `--green200` | `#4ade80` |  |  |  |  |
| `--green300` | `#86efac` |  |  |  |  |
| `--emerald100` | `#059669` |  |  |  |  |
| `--emerald200` | `#34d399` |  |  |  |  |
| `--emerald300` | `#6ee7b7` |  |  |  |  |
| `--teal100` | `#0d9488` |  |  |  |  |
| `--teal200` | `#2dd4bf` |  |  |  |  |
| `--teal300` | `#5eead4` |  |  |  |  |
| `--cyan100` | `#0891b2` |  |  |  |  |
| `--cyan200` | `#22d3ee` |  |  |  |  |
| `--cyan300` | `#67e8f9` |  |  |  |  |
| `--sky100` | `#0284c7` |  |  |  |  |
| `--sky200` | `#38bdf8` |  |  |  |  |
| `--sky300` | `#7dd3fc` |  |  |  |  |
| `--blue100` | `#2563eb` |  |  |  |  |
| `--blue200` | `#60a5fa` |  |  |  |  |
| `--blue300` | `#93c5fd` |  |  |  |  |
| `--indigo100` | `#4f46e5` |  |  |  |  |
| `--indigo200` | `#818cf8` |  |  |  |  |
| `--indigo300` | `#a5b4fc` |  |  |  |  |
| `--violet100` | `#7c3aed` |  |  |  |  |
| `--violet200` | `#a78bfa` |  |  |  |  |
| `--violet300` | `#c4b5fd` |  |  |  |  |
| `--purple100` | `#9333ea` |  |  |  |  |
| `--purple200` | `#c084fc` |  |  |  |  |
| `--purple300` | `#d8b4fe` |  |  |  |  |
| `--fuchsia100` | `#c026d3` |  |  |  |  |
| `--fuchsia200` | `#e879f9` |  |  |  |  |
| `--fuchsia300` | `#f0abfc` |  |  |  |  |
| `--pink100` | `#db2777` |  |  |  |  |
| `--pink200` | `#f472b6` |  |  |  |  |
| `--pink300` | `#f9a8d4` |  |  |  |  |
| `--rose100` | `#e11d48` |  |  |  |  |
| `--rose200` | `#fb7185` |  |  |  |  |
| `--rose300` | `#fda4af` |  |  |  |  |
| `--brown100` | `#7c4a2d` |  |  |  |  |
| `--brown200` | `#a9714b` |  |  |  |  |
| `--brown300` | `#cfa07a` |  |  |  |  |

## Typography

| Token | light (base) | dark | orange | metal | nvg |
|---|---|---|---|---|---|
| `--font-sans` | `"Work Sans", sans-serif` |  |  |  |  |
| `--font-mono` | `ui-monospace, "SFMono-Regular", Menlo, monospace` |  |  |  |  |
| `--font-heading` | `var(--font-sans)` |  |  | `"Pirata One", cursive` | `"Chakra Petch", var(--font-sans)` |
| `--font-display` | `"Space Grotesk", var(--font-sans)` |  |  | `var(--font-heading)` | `var(--font-heading)` |
| `--h1-size` | `2.5rem` |  |  | `3.5rem` |  |
| `--h1-weight` | `400` |  | `500` | `600` |  |
| `--h2-size` | `2rem` |  |  | `2.5rem` |  |
| `--h2-weight` | `400` |  | `500` | `400` |  |
| `--h2-line-height` | `2.75rem` |  |  | `2.75rem` |  |
| `--h3-size` | `1.5rem` |  |  | `2em` |  |
| `--h3-weight` | `400` |  | `500` |  |  |
| `--h3-line-height` | `2rem` |  |  |  |  |
| `--h4-size` | `1.25rem` |  |  | `1.375rem` |  |
| `--h4-weight` | `400` |  | `500` |  |  |
| `--h4-line-height` | `2rem` |  |  |  |  |
| `--h5-size` | `1rem` |  |  |  |  |
| `--h5-weight` | `400` |  | `500` |  |  |
| `--h5-line-height` | `2rem` |  |  |  |  |
| `--h6-size` | `1rem` |  |  |  |  |
| `--h6-weight` | `400` |  | `500` |  |  |
| `--h6-line-height` | `2rem` |  |  |  |  |
| `--p-size` | `1rem` |  |  |  |  |
| `--p-weight` | `400` |  | `500` |  |  |
| `--body-line-height` | `1.5` |  |  |  |  |
| `--label-size` | `0.75rem` |  |  |  |  |
| `--label-tracking` | `0.05em` |  |  |  |  |
| `--list-marker` | `disc` |  |  |  |  |
| `--list-marker-nested` | `circle` |  |  |  |  |
| `--list-marker-ordered` | `decimal` |  |  |  |  |
| `--list-indent` | `1.5em` |  |  |  |  |
| `--list-item-gap` | `0.5em` |  |  |  |  |

## Spacing

| Token | light (base) | dark | orange | metal | nvg |
|---|---|---|---|---|---|
| `--space-0` | `0` |  |  |  |  |
| `--space-1` | `0.25rem` |  |  |  |  |
| `--space-2` | `0.5rem` |  |  |  |  |
| `--space-3` | `0.75rem` |  |  |  |  |
| `--space-4` | `1rem` |  |  |  |  |
| `--space-5` | `1.5rem` |  |  |  |  |
| `--space-6` | `2rem` |  |  |  |  |
| `--space-7` | `2.5rem` |  |  |  |  |
| `--space-8` | `3rem` |  |  |  |  |
| `--space-10` | `4rem` |  |  |  |  |
| `--space-12` | `6rem` |  |  |  |  |

## Radius, borders, shadows

| Token | light (base) | dark | orange | metal | nvg |
|---|---|---|---|---|---|
| `--radius-sm` | `4px` |  |  |  |  |
| `--radius-md` | `8px` |  |  |  |  |
| `--radius-lg` | `12px` |  |  |  |  |
| `--radius-pill` | `999px` |  |  |  |  |
| `--radius-full` | `50%` |  |  |  |  |
| `--border-width` | `1px` |  |  |  |  |
| `--border-width-thick` | `2px` |  |  |  |  |
| `--focus-width` | `2px` |  |  |  |  |
| `--focus-offset` | `2px` |  |  |  |  |
| `--shadow-100` | `0 1px 2px rgba(0, 0, 0, 0.04), 0 1px 1px rgba(0, 0, 0, 0.03)` | `0 1px 3px rgba(255, 255, 255, 0.07), 0 1px 1px rgba(255, 255, 255, 0.05)` | `0 1px 3px rgba(204, 68, 0, 0.2), 0 1px 1px rgba(204, 68, 0, 0.15)` | `0 1px 3px rgba(255, 0, 0, 0.2), 0 1px 1px rgba(255, 0, 0, 0.15)` | `0 1px 3px rgba(143, 245, 210, 0.12), 0 1px 1px rgba(143, 245, 210, 0.09)` |
| `--shadow-200` | `0 2px 6px rgba(0, 0, 0, 0.07), 0 1px 2px rgba(0, 0, 0, 0.05)` | `0 3px 8px rgba(255, 255, 255, 0.14), 0 1px 3px rgba(255, 255, 255, 0.1)` | `0 3px 8px rgba(204, 68, 0, 0.3), 0 1px 3px rgba(204, 68, 0, 0.2)` | `0 3px 8px rgba(255, 0, 0, 0.35), 0 1px 3px rgba(255, 0, 0, 0.25)` | `0 3px 8px rgba(143, 245, 210, 0.2), 0 1px 3px rgba(143, 245, 210, 0.14)` |
| `--shadow-300` | `0 6px 16px rgba(0, 0, 0, 0.1), 0 2px 4px rgba(0, 0, 0, 0.06)` | `0 6px 16px rgba(255, 255, 255, 0.22), 0 2px 5px rgba(255, 255, 255, 0.12)` | `0 6px 16px rgba(204, 68, 0, 0.45), 0 2px 5px rgba(204, 68, 0, 0.25)` | `0 6px 16px rgba(255, 0, 0, 0.5), 0 2px 5px rgba(255, 0, 0, 0.3)` | `0 6px 16px rgba(143, 245, 210, 0.28), 0 2px 5px rgba(143, 245, 210, 0.16)` |

## Sizing

| Token | light (base) | dark | orange | metal | nvg |
|---|---|---|---|---|---|
| `--icon-sm` | `12px` |  |  |  |  |
| `--icon-md` | `16px` |  |  |  |  |
| `--icon-lg` | `24px` |  |  |  |  |
| `--control-sm` | `1rem` |  |  |  |  |
| `--control-md` | `1.375rem` |  |  |  |  |
| `--control-lg` | `1.75rem` |  |  |  |  |
| `--container-sm` | `640px` |  |  |  |  |
| `--container-md` | `820px` |  |  |  |  |
| `--container-lg` | `1024px` |  |  |  |  |
| `--container-wide` | `1200px` |  |  |  |  |
| `--drawer-sm` | `260px` |  |  |  |  |
| `--drawer-md` | `448px` |  |  |  |  |
| `--drawer-lg` | `640px` |  |  |  |  |

## Elevation (z-index)

| Token | light (base) | dark | orange | metal | nvg |
|---|---|---|---|---|---|
| `--z-sticky` | `50` |  |  |  |  |
| `--z-dropdown` | `100` |  |  |  |  |
| `--z-overlay` | `1000` |  |  |  |  |
| `--z-popover` | `1050` |  |  |  |  |
| `--z-toast` | `1100` |  |  |  |  |
| `--z-tooltip` | `1200` |  |  |  |  |

## State

| Token | light (base) | dark | orange | metal | nvg |
|---|---|---|---|---|---|
| `--opacity-disabled` | `0.6` |  |  |  |  |

## Motion (durations drop to 0ms under prefers-reduced-motion)

| Token | light (base) | dark | orange | metal | nvg |
|---|---|---|---|---|---|
| `--duration-fast` | `180ms` |  |  |  |  |
| `--duration-medium` | `300ms` |  |  |  |  |
| `--duration-slow` | `400ms` |  |  |  |  |
| `--duration-spin` | `0.8s` |  |  |  |  |
| `--duration-shimmer` | `1.5s` |  |  |  |  |
| `--ease-standard` | `ease` |  |  |  |  |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` |  |  |  |  |
| `--ease-in` | `cubic-bezier(0.7, 0, 0.84, 0)` |  |  |  |  |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` |  |  |  |  |
| `--ease-spring` | `cubic-bezier(0.34, 1.4, 0.64, 1)` |  |  |  |  |
| `--duration-stagger` | `40ms` |  |  |  |  |

## Glitch

| Token | light (base) | dark | orange | metal | nvg |
|---|---|---|---|---|---|
| `--glitch-ghost` | `color-mix(in srgb, var(--text-primary) 45%, transparent)` |  |  |  |  |
| `--glitch-alarm` | `var(--red100)` |  |  |  |  |

## Scrollbar

| Token | light (base) | dark | orange | metal | nvg |
|---|---|---|---|---|---|
| `--sb-track` | `#f6f6f6` | `#171717` | `#ff8a5f` | `#1a0000` | `#051a15` |
| `--sb-thumb` | `#c4c4c4` | `#4e3f58` | `#aa3300` | `#5c0000` | `#174d40` |
| `--sb-hover` | `#444444` | `#d1d1d1` | `#8f2900` | `#ff3333` | `#8ff5d2` |

## Other

| Token | light (base) | dark | orange | metal | nvg |
|---|---|---|---|---|---|
| `--measure` | `60ch` |  |  |  |  |
| `--theme-glow-text` | `none` |  |  |  | `0 0 4px rgba(143, 245, 210, 0.55), 0 0 12px rgba(143, 245, 210, 0.25)` |
| `--theme-glow-icon` | `none` |  |  |  | `drop-shadow(0 0 3px rgba(143, 245, 210, 0.6))` |
| `--theme-exit-duration` | `0ms` |  |  |  | `450ms` |
| `--timeline-card-bg` | `var(--surface000)` | `var(--surface200)` | `var(--surface200)` | `var(--surface200)` | `var(--surface200)` |
| `--toast-bg` | `var(--surface000)` | `var(--surface200)` | `var(--surface200)` | `var(--surface200)` | `var(--surface200)` |
| `--tooltip-bg` | `var(--surface000)` | `var(--surface200)` | `var(--surface200)` | `var(--surface200)` | `var(--surface200)` |
| `--popover-bg` | `var(--surface000)` | `var(--surface200)` | `var(--surface200)` | `var(--surface200)` | `var(--surface200)` |
| `--avatar-1` | `var(--blue100)` | `var(--blue200)` | `var(--text-primary)` | `var(--text-primary)` | `var(--text-primary)` |
| `--avatar-2` | `var(--green100)` | `var(--green200)` | `var(--text-primary)` | `var(--text-primary)` | `var(--text-primary)` |
| `--avatar-3` | `var(--violet100)` | `var(--violet200)` | `var(--text-primary)` | `var(--text-primary)` | `var(--text-primary)` |
| `--avatar-4` | `var(--amber100)` | `var(--amber200)` | `var(--text-primary)` | `var(--text-primary)` | `var(--text-primary)` |
| `--avatar-5` | `var(--rose100)` | `var(--rose200)` | `var(--text-primary)` | `var(--text-primary)` | `var(--text-primary)` |
| `--avatar-6` | `var(--teal100)` | `var(--teal200)` | `var(--text-primary)` | `var(--text-primary)` | `var(--text-primary)` |
| `--scroll-shade` | `initial` | `rgba(0, 0, 0, 0.35)` |  | `rgba(0, 0, 0, 0.45)` | `rgba(0, 0, 0, 0.45)` |
