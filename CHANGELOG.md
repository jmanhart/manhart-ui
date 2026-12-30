# Changelog

All notable changes to manhart-ui. Versions follow [semver](https://semver.org);
while the kit is 0.x, **minor** releases add components, props, tokens or
features (and carry any breaking change, listed under **Breaking**), and
**patch** releases are fixes and visual or docs tweaks. Each version links to
its GitHub Release.

## [0.65.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.65.0) — 2026-12-30

### Added

- **theme-toggle:** pick a glitch per switch, full or lite ([9e71cf4](https://github.com/jmanhart/manhart-ui/commit/9e71cf4))
- **glitch:** glitchPage strength "lite", one quick tear for the way out ([c1b4cf9](https://github.com/jmanhart/manhart-ui/commit/c1b4cf9))
- **theme-toggle:** glitch prop, and applyTheme(name, { glitch: true }) ([291dabc](https://github.com/jmanhart/manhart-ui/commit/291dabc))
- **glitch:** glitch() breaks up an element, glitchPage() the whole screen ([a805abf](https://github.com/jmanhart/manhart-ui/commit/a805abf))

### Changed

- **glitch:** the lite page glitch ([aa8d372](https://github.com/jmanhart/manhart-ui/commit/aa8d372))
- **glitch:** when to use it, in the README and llms.txt ([aeaa58d](https://github.com/jmanhart/manhart-ui/commit/aeaa58d))

### Fixed

- **glitch:** page backdrop follows a theme set as a body class ([2d48208](https://github.com/jmanhart/manhart-ui/commit/2d48208))


## [0.64.1](https://github.com/jmanhart/manhart-ui/releases/tag/v0.64.1) — 2026-12-26

### Fixed

- **forms:** Input and Textarea accept ref in TypeScript ([96cb78f](https://github.com/jmanhart/manhart-ui/commit/96cb78f))



## [0.64.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.64.0) — 2026-12-24

### Added

- **metal:** dagger cursor, horns over clickable things ([3f07830](https://github.com/jmanhart/manhart-ui/commit/3f07830))
- **nvg:** Chakra Petch headings, Share Tech Mono labels ([5b23fab](https://github.com/jmanhart/manhart-ui/commit/5b23fab))
- **nvg:** every image and video seen through the tube (--media-filter) ([27e0afc](https://github.com/jmanhart/manhart-ui/commit/27e0afc))
- **nvg:** crosshair cursor; a ring locks on over clickable things ([5861b21](https://github.com/jmanhart/manhart-ui/commit/5861b21))
- **nvg:** random-feeling jitter on headings and controls ([e80df31](https://github.com/jmanhart/manhart-ui/commit/e80df31))
- **nvg:** teal phosphor, glow, grain, vignette and power on/off ([3daf31d](https://github.com/jmanhart/manhart-ui/commit/3daf31d))
- **themes:** NVG, a night-vision preview theme ([fa3ba1b](https://github.com/jmanhart/manhart-ui/commit/fa3ba1b))

### Changed

- **metal:** horns by default, dagger over clickable things ([4e1bcab](https://github.com/jmanhart/manhart-ui/commit/4e1bcab))
- **llms:** NVG in the theme list, its fonts in Setup and the next/font recipe ([328de14](https://github.com/jmanhart/manhart-ui/commit/328de14))
- **nvg:** drop the vignette; keep scanlines, flicker and grain ([6156c66](https://github.com/jmanhart/manhart-ui/commit/6156c66))
- **nvg:** vignette smaller, sharper and darker at the very corners ([9db7afb](https://github.com/jmanhart/manhart-ui/commit/9db7afb))
- **nvg:** softer vignette, blended into the corners ([b0f4633](https://github.com/jmanhart/manhart-ui/commit/b0f4633))
- **nvg:** H1–H4 burn brighter than body text ([b017424](https://github.com/jmanhart/manhart-ui/commit/b017424))
- **nvg:** grain, scanlines and vignette behind the content, not over it ([7226432](https://github.com/jmanhart/manhart-ui/commit/7226432))
- **nvg:** high-contrast text selection, phosphor block with dark text ([e2f0409](https://github.com/jmanhart/manhart-ui/commit/e2f0409))
- **nvg:** vignette band cut by two thirds ([83a0263](https://github.com/jmanhart/manhart-ui/commit/83a0263))
- **nvg:** smaller vignette, black held to the corners ([adba3f2](https://github.com/jmanhart/manhart-ui/commit/adba3f2))
- **nvg:** hard black edge on the vignette, drawn above the grain ([0c82402](https://github.com/jmanhart/manhart-ui/commit/0c82402))
- **nvg:** bigger, heavier grain; CRT scanlines and a faint flicker ([6f938d3](https://github.com/jmanhart/manhart-ui/commit/6f938d3))
- **nvg:** more grain, steeper centre-to-edge falloff ([7d2d003](https://github.com/jmanhart/manhart-ui/commit/7d2d003))
- **nvg:** heavier grain, darker tube vignette in the corners ([6974fb8](https://github.com/jmanhart/manhart-ui/commit/6974fb8))

### Fixed

- **nvg:** tube over the page but under menus, drawers, modals and toasts ([87479b1](https://github.com/jmanhart/manhart-ui/commit/87479b1))




## [0.63.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.63.0) — 2026-12-24

### Added

- **figure:** Figure, an image sized against its text column ([1858a7e](https://github.com/jmanhart/manhart-ui/commit/1858a7e))
- **tokens:** radius-full, thick border, focus ring, control sizes, disabled opacity and z-index scale ([23621ee](https://github.com/jmanhart/manhart-ui/commit/23621ee))
- **code-block:** CodeBlock, a themed code well with a copy button, and prismCodeTheme ([2f033ca](https://github.com/jmanhart/manhart-ui/commit/2f033ca))
- **tokens:** --code-* palette per theme, from manhart.io, with --astro-code-* aliases for Shiki ([8a0b62f](https://github.com/jmanhart/manhart-ui/commit/8a0b62f))
- **tokens:** dist/tokens.json, base values and per-theme overrides, exported as manhart-ui/tokens.json ([d4461c8](https://github.com/jmanhart/manhart-ui/commit/d4461c8))
- **type:** --measure reading width, applied kit-wide to p, dd, blockquote and plain list items ([fc36454](https://github.com/jmanhart/manhart-ui/commit/fc36454))
- **motion:** scroll reveal (data-enter="view" + revealOnScroll) and tunable distance / scale ([528fedb](https://github.com/jmanhart/manhart-ui/commit/528fedb))
- **typewriter:** Typewriter + useTypewriter, text that types itself out with a cursor ([0693851](https://github.com/jmanhart/manhart-ui/commit/0693851))
- **motion:** mui-enter entrance classes (fade, pop, rise) with stagger ([ea6538e](https://github.com/jmanhart/manhart-ui/commit/ea6538e))
- **time-picker:** clock keeps to the step grid, typed digits, Now, sweep motion ([3023cf8](https://github.com/jmanhart/manhart-ui/commit/3023cf8))
- **time-picker:** picker="clock", an analog clock face ([32d9e5a](https://github.com/jmanhart/manhart-ui/commit/32d9e5a))
- **time-picker:** TimePicker, a typeable time field with a list, ranges and a trigger ([375bec8](https://github.com/jmanhart/manhart-ui/commit/375bec8))
- **time:** time-of-day helpers with tests ([17fdb1b](https://github.com/jmanhart/manhart-ui/commit/17fdb1b))
- **icons:** ClockIcon ([ecde6e3](https://github.com/jmanhart/manhart-ui/commit/ecde6e3))
- **month-picker:** MonthPicker, a compact month and year picker ([d0e6027](https://github.com/jmanhart/manhart-ui/commit/d0e6027))
- **date-picker:** presets, clear, Today, relative trigger labels, align, typedYear ([920b10c](https://github.com/jmanhart/manhart-ui/commit/920b10c))
- **calendar:** month/year jump, week numbers, day content, range rules ([7ce5309](https://github.com/jmanhart/manhart-ui/commit/7ce5309))
- **dates:** ISO weeks, month ends, day diffs, upcoming-year parsing, a public dates helper ([e5ce075](https://github.com/jmanhart/manhart-ui/commit/e5ce075))
- **date-picker:** trigger variant, a compact button that opens the calendar ([c875e8b](https://github.com/jmanhart/manhart-ui/commit/c875e8b))
- **date-picker:** DatePicker, a date field with a popover calendar ([62185e5](https://github.com/jmanhart/manhart-ui/commit/62185e5))
- **calendar:** Calendar, an inline month grid for a day or a range ([7bc8e5b](https://github.com/jmanhart/manhart-ui/commit/7bc8e5b))
- **popover:** anchor prop to position against another element ([a703a8c](https://github.com/jmanhart/manhart-ui/commit/a703a8c))
- **icons:** CalendarIcon ([6bf8f75](https://github.com/jmanhart/manhart-ui/commit/6bf8f75))
- export the layout components and list them under Layout ([e2826e1](https://github.com/jmanhart/manhart-ui/commit/e2826e1))
- Grid layout component ([5ebe411](https://github.com/jmanhart/manhart-ui/commit/5ebe411))
- Split layout component ([bd922e6](https://github.com/jmanhart/manhart-ui/commit/bd922e6))
- Section layout component ([365c19a](https://github.com/jmanhart/manhart-ui/commit/365c19a))
- Container layout component ([6368480](https://github.com/jmanhart/manhart-ui/commit/6368480))
- **tokens:** --container-wide for the xl layout width ([2a4601e](https://github.com/jmanhart/manhart-ui/commit/2a4601e))
- Background component ([c365847](https://github.com/jmanhart/manhart-ui/commit/c365847))
- **build:** "use client" bundle, optional base.css, framework notes ([823a806](https://github.com/jmanhart/manhart-ui/commit/823a806))
- **icons:** CopyIcon ([93cbbd6](https://github.com/jmanhart/manhart-ui/commit/93cbbd6))

### Changed

- **dark:** shadows glow white instead of black, following metal's ladder ([bf15728](https://github.com/jmanhart/manhart-ui/commit/bf15728))
- **components:** use the new size, focus, border, opacity and z-index tokens where the value matches ([7426fe7](https://github.com/jmanhart/manhart-ui/commit/7426fe7))
- **motion:** bolder pop (from 0.8) and rise (16px) so the entrances read ([30ca53f](https://github.com/jmanhart/manhart-ui/commit/30ca53f))
- **split:** call the hero's second column its visual, not a demo ([c05e7d6](https://github.com/jmanhart/manhart-ui/commit/c05e7d6))
- build ContentLayout's split variant on Split ([53e6173](https://github.com/jmanhart/manhart-ui/commit/53e6173))
- **bench:** eight v1 benchmark task briefs ([fab0208](https://github.com/jmanhart/manhart-ui/commit/fab0208))
- **readme:** recipes — which components for common jobs ([f2144c1](https://github.com/jmanhart/manhart-ui/commit/f2144c1))
- **llms:** split into a small core llms.txt and llms-full.txt ([ff7eee5](https://github.com/jmanhart/manhart-ui/commit/ff7eee5))
- **drawer:** size tokens --drawer-sm/md/lg; sm matches the docs sidebar (260px) ([9a3a26b](https://github.com/jmanhart/manhart-ui/commit/9a3a26b))

### Fixed

- **theme-toggle:** follow data-theme changes made elsewhere ([23c46e8](https://github.com/jmanhart/manhart-ui/commit/23c46e8))
- **bench:** scorer false positives from the first real run ([b570f83](https://github.com/jmanhart/manhart-ui/commit/b570f83))
- **tokens:** read :root base from comma-separated selectors ([d44c403](https://github.com/jmanhart/manhart-ui/commit/d44c403))
- **themes:** data-theme="light" re-themes a subtree inside another theme ([2b6cdbd](https://github.com/jmanhart/manhart-ui/commit/2b6cdbd))





## [0.62.1](https://github.com/jmanhart/manhart-ui/releases/tag/v0.62.1) — 2026-12-20

### Changed

- **specs:** declare app-side names in examples so they typecheck ([6618cbf](https://github.com/jmanhart/manhart-ui/commit/6618cbf))

### Fixed

- **table:** scroll frame takes focus while it overflows ([5d3c26e](https://github.com/jmanhart/manhart-ui/commit/5d3c26e))
- **search-bar:** combobox role on the input, named suggestions listbox ([12e02d0](https://github.com/jmanhart/manhart-ui/commit/12e02d0))
- **button:** loading label keeps the accessible name ([62dc3c6](https://github.com/jmanhart/manhart-ui/commit/62dc3c6))
- **app-bar:** render actions only once while the menu is open ([db2685a](https://github.com/jmanhart/manhart-ui/commit/db2685a))
- **list:** limit hover styles to link rows ([a69bc93](https://github.com/jmanhart/manhart-ui/commit/a69bc93))






## [0.62.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.62.0) — 2026-12-20

### Added

- **progress:** indeterminate mode when value is omitted ([40ffdac](https://github.com/jmanhart/manhart-ui/commit/40ffdac))
- **table:** DataTable sorting, row selection and loading rows ([ba0f730](https://github.com/jmanhart/manhart-ui/commit/ba0f730))

### Changed

- **table:** spec for sorting, selection and loading ([eb12355](https://github.com/jmanhart/manhart-ui/commit/eb12355))

### Fixed

- expose package.json in exports ([69dbb9f](https://github.com/jmanhart/manhart-ui/commit/69dbb9f))
- **list:** list semantics — role=list on List, listitem on each row ([25ddb3c](https://github.com/jmanhart/manhart-ui/commit/25ddb3c))
- **icons:** aria-label exposes the icon as role=img instead of hiding it ([214be3f](https://github.com/jmanhart/manhart-ui/commit/214be3f))
- **skeleton:** default to 1em tall instead of 0px ([27f7a66](https://github.com/jmanhart/manhart-ui/commit/27f7a66))
- **app-bar:** return focus to the hamburger when the menu closes ([1dc9573](https://github.com/jmanhart/manhart-ui/commit/1dc9573))
- **toc:** live heading re-collect, items updates, stable active item on click ([0cdaf74](https://github.com/jmanhart/manhart-ui/commit/0cdaf74))







## [0.61.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.61.0) — 2026-12-20

### Added

- **avatar:** Avatar + AvatarGroup ([57474bd](https://github.com/jmanhart/manhart-ui/commit/57474bd))
- **tokens:** --avatar-1…6 initials hues ([c981699](https://github.com/jmanhart/manhart-ui/commit/c981699))

### Changed

- **avatar:** spec ([e8c2e0d](https://github.com/jmanhart/manhart-ui/commit/e8c2e0d))








## [0.60.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.60.0) — 2026-12-20

### Added

- **breadcrumbs:** Breadcrumbs — chevron trail, collapsing menu, back link on phones ([e9814af](https://github.com/jmanhart/manhart-ui/commit/e9814af))

### Changed

- **breadcrumbs:** spec ([1ba99f0](https://github.com/jmanhart/manhart-ui/commit/1ba99f0))
- mark Tooltip, Popover, Drawer, Pagination and Combobox stable ([f544399](https://github.com/jmanhart/manhart-ui/commit/f544399))









## [0.59.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.59.0) — 2026-12-20

### Added

- **combobox:** Combobox — type to filter, single or multiple ([3b124c1](https://github.com/jmanhart/manhart-ui/commit/3b124c1))

### Changed

- **combobox:** spec ([d46735f](https://github.com/jmanhart/manhart-ui/commit/d46735f))










## [0.58.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.58.0) — 2026-12-20

### Added

- **pagination:** Pagination — numbered, compact, simple ([055b6d8](https://github.com/jmanhart/manhart-ui/commit/055b6d8))

### Changed

- **pagination:** spec ([2c79f3f](https://github.com/jmanhart/manhart-ui/commit/2c79f3f))











## [0.57.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.57.0) — 2026-12-20

### Added

- **drawer:** Drawer — edge panel, modal or non-modal, swipe to close ([3bf3f09](https://github.com/jmanhart/manhart-ui/commit/3bf3f09))

### Changed

- **drawer:** spec ([757e093](https://github.com/jmanhart/manhart-ui/commit/757e093))
- **modal, popover:** share focusables() from src/lib/focus ([9ebfd2b](https://github.com/jmanhart/manhart-ui/commit/9ebfd2b))












## [0.56.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.56.0) — 2026-12-20

### Added

- **popover:** Popover — click-opened anchored panel ([2a4b44c](https://github.com/jmanhart/manhart-ui/commit/2a4b44c))
- **tokens:** --popover-bg ([88ee1d6](https://github.com/jmanhart/manhart-ui/commit/88ee1d6))

### Changed

- **popover:** spec ([a2d0cba](https://github.com/jmanhart/manhart-ui/commit/a2d0cba))
- **tooltip:** move placement into a shared src/lib/anchor ([04942d8](https://github.com/jmanhart/manhart-ui/commit/04942d8))













## [0.55.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.55.0) — 2026-12-20

### Added

- **motion:** --duration-spin / --duration-shimmer loop tokens ([6adf958](https://github.com/jmanhart/manhart-ui/commit/6adf958))

### Changed

- **toast:** mark Toast stable ([b82e383](https://github.com/jmanhart/manhart-ui/commit/b82e383))

### Fixed

- **button:** loading spinner was invisible ([79941ee](https://github.com/jmanhart/manhart-ui/commit/79941ee))














## [0.54.1](https://github.com/jmanhart/manhart-ui/releases/tag/v0.54.1) — 2026-12-20

### Changed

- GAPS — Tooltip shipped in 0.54.0; Popover next ([44306f2](https://github.com/jmanhart/manhart-ui/commit/44306f2))

### Fixed

- **toast:** one store on globalThis, so toast() reaches the mounted Toaster after a hot reload or with two copies of manhart-ui ([561a84e](https://github.com/jmanhart/manhart-ui/commit/561a84e))















## [0.54.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.54.0) — 2026-12-20

### Added

- **tooltip:** Tooltip — hover (300ms) + keyboard focus, top/right/bottom/left with start/center/end, flip + shift + follow on scroll, shortcut hint, one at a time with toolbar follow-on, Escape, hoverable, never on touch ([31beca2](https://github.com/jmanhart/manhart-ui/commit/31beca2))
- **tokens:** --tooltip-bg — Tooltip surface, page white in light, raised in dark / orange / metal ([22c76f3](https://github.com/jmanhart/manhart-ui/commit/22c76f3))

### Changed

- **tooltip:** spec ([0d06f0c](https://github.com/jmanhart/manhart-ui/commit/0d06f0c))
- GAPS — Toast shipped in 0.53.0; Tooltip next ([9666dea](https://github.com/jmanhart/manhart-ui/commit/9666dea))
















## [0.53.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.53.0) — 2026-12-20

### Added

- **toast:** Toaster + toast() — bottom-left/center/right, neutral/info/success/warning/error/loading tones, icon + message + link or button, undo via onDismiss reasons, countdown, pause on hover/focus/hidden tab, queue, Alt+T, one stack on phones ([3778049](https://github.com/jmanhart/manhart-ui/commit/3778049))
- **tokens:** --toast-bg — Toast surface, page white in light, raised in dark / orange / metal ([eba329f](https://github.com/jmanhart/manhart-ui/commit/eba329f))

### Changed

- **toast:** spec ([59f90a4](https://github.com/jmanhart/manhart-ui/commit/59f90a4))
- **alert:** status glyphs move to a shared internal ToneIcon (used by Alert and Toast) ([2faa78e](https://github.com/jmanhart/manhart-ui/commit/2faa78e))

















## [0.52.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.52.0) — 2026-12-20

### Added

- **tokens:** --timeline-card-bg — Timeline cards are page white in light, raised surface in dark / orange / metal ([e032448](https://github.com/jmanhart/manhart-ui/commit/e032448))
- **timeline:** card option — each item's content on a Card surface, dots still centred on the titles ([b18e6bc](https://github.com/jmanhart/manhart-ui/commit/b18e6bc))
- **timeline:** Timeline + TimelineItem — rail (resume) and alternating (main page) variants from manhart.io, micro/minor/major dots with icons, end cap, scroll-linked progress fill, reveal ([d271dbb](https://github.com/jmanhart/manhart-ui/commit/d271dbb))

### Changed

- GAPS — road to 1.0 (feedback/overlays → nav/data → reliability → CI trust → 1.0) ([f381c3d](https://github.com/jmanhart/manhart-ui/commit/f381c3d))
- **timeline:** spec example uses dummy filmography content ([abdbabf](https://github.com/jmanhart/manhart-ui/commit/abdbabf))
- CHANGELOG backfilled — all 53 versions, 0.1.0 → 0.51.1 ([d0586de](https://github.com/jmanhart/manhart-ui/commit/d0586de))
- AGENTS.md — versioning rules + release flow ([f226b1a](https://github.com/jmanhart/manhart-ui/commit/f226b1a))

### Fixed

- **prose:** nested-list styles only inside prose lists (a list inside a component's list item stays top-level) ([5dcf4ec](https://github.com/jmanhart/manhart-ui/commit/5dcf4ec))


















## [0.51.1](https://github.com/jmanhart/manhart-ui/releases/tag/v0.51.1) — 2026-12-19

Softer Sidebar scroll shades.

### Fixed

- **Sidebar:** softer scroll shades, a header divider, and more space between the dividers and nav items ([c53e4c5](https://github.com/jmanhart/manhart-ui/commit/c53e4c5))


















## [0.51.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.51.0) — 2026-12-19

Sidebar scroll shades.

### Added

- **Sidebar:** shades under the pinned header and above the footer while nav content is scrolled past them; `--scroll-shade` token ([c591dc4](https://github.com/jmanhart/manhart-ui/commit/c591dc4))


















## [0.50.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.50.0) — 2026-12-19

TableOfContents restyled.

### Changed

- **TableOfContents:** matches vertical Tabs — continuous rail with an accent bar on the active link ([66de178](https://github.com/jmanhart/manhart-ui/commit/66de178))


















## [0.49.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.49.0) — 2026-12-19

Spring easing.

### Added

- **Motion:** `--ease-spring` (light ~5% overshoot), plus `motionTokens.ease.spring` and a physics `motionTokens.spring` for Framer Motion ([c92bfef](https://github.com/jmanhart/manhart-ui/commit/c92bfef), [3303dda](https://github.com/jmanhart/manhart-ui/commit/3303dda))


















## [0.48.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.48.0) — 2026-12-19

Prose.

### Added

- **Prose:** `Prose` / `.mui-prose` styles long-form lists (nested), blockquotes and rules, ported from manhart.io; `marker` prop; `--list-*` tokens ([c076c76](https://github.com/jmanhart/manhart-ui/commit/c076c76), [88fb48a](https://github.com/jmanhart/manhart-ui/commit/88fb48a))


















## [0.47.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.47.0) — 2026-12-19

Badge renamed to Pill.

### Breaking

- **Pill:** `Badge` is renamed `Pill` to match manhart.io — component, types and `mui-pill` classes. No alias: replace `Badge` imports with `Pill` ([2c25fac](https://github.com/jmanhart/manhart-ui/commit/2c25fac))


















## [0.46.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.46.0) — 2026-12-19

Motion tokens.

### Added

- **Tokens:** `--duration-*` and `--ease-*` motion tokens, zeroed under reduced motion; every component transition now uses them ([8b21b4c](https://github.com/jmanhart/manhart-ui/commit/8b21b4c))
- **motionTokens:** the motion tokens as JS values for Framer Motion ([91c750b](https://github.com/jmanhart/manhart-ui/commit/91c750b))

### Fixed

- **TOKENS.md:** generator skips `@media` blocks; adds a Motion group ([97b7aa5](https://github.com/jmanhart/manhart-ui/commit/97b7aa5))


















## [0.45.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.45.0) — 2026-12-19

Knob contrast in dark and metal.

### Added

- **Tokens:** `--knob-*` tokens; in dark and metal the Switch and Slider knob is lighter than its track, with a deeper shadow ([362a384](https://github.com/jmanhart/manhart-ui/commit/362a384))


















## [0.44.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.44.0) — 2026-12-19

Slider.

### Added

- **Slider:** single-value slider with a Switch-style knob, themed track and fill, drag / click / keyboard, three sizes and FormGroup wiring ([78958a6](https://github.com/jmanhart/manhart-ui/commit/78958a6), [719055a](https://github.com/jmanhart/manhart-ui/commit/719055a))


















## [0.43.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.43.0) — 2026-12-19

Scrolling Modal; Select flips up.

### Added

- **Modal:** pinned header and footer with a scrolling body, divider rules appear when it overflows ([1ea17f8](https://github.com/jmanhart/manhart-ui/commit/1ea17f8))

### Fixed

- **Select:** the menu opens upward when it would be clipped below ([2c282f4](https://github.com/jmanhart/manhart-ui/commit/2c282f4))


















## [0.42.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.42.0) — 2026-12-19

Modal focus management.

### Added

- **Modal:** traps focus, restores it to the opener, `footer` action row, `data-autofocus` ([e55f9ad](https://github.com/jmanhart/manhart-ui/commit/e55f9ad))

### Fixed

- **Switch:** white tick when on in the orange theme ([adfaef9](https://github.com/jmanhart/manhart-ui/commit/adfaef9))


















## [0.41.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.41.0) — 2026-12-19

Table polish and accessibility fixes.

### Breaking

- **Table:** always framed — the `variant` / `flush` option is removed; the frame carries the background ([cf883a0](https://github.com/jmanhart/manhart-ui/commit/cf883a0))

### Added

- **Badge:** status tones; `--warning` token; Alert `warning` tone ([61c3e7e](https://github.com/jmanhart/manhart-ui/commit/61c3e7e))
- **Prompts:** generated prompts and `llms.txt` include each spec's full props tables ([fd2e804](https://github.com/jmanhart/manhart-ui/commit/fd2e804))

### Changed

- **Table:** background on every table, opaque tinted header, vertically centred cells ([e78a3d7](https://github.com/jmanhart/manhart-ui/commit/e78a3d7), [553ae67](https://github.com/jmanhart/manhart-ui/commit/553ae67))

### Fixed

- **Table:** sticky header keeps its bottom rule while scrolling ([f6291bc](https://github.com/jmanhart/manhart-ui/commit/f6291bc))
- **SearchBar:** accepts a label and input attributes ([5e41396](https://github.com/jmanhart/manhart-ui/commit/5e41396))
- **CopyField:** accepts native input props and announces "Copied" ([9287abc](https://github.com/jmanhart/manhart-ui/commit/9287abc))
- **Lightbox:** moves, traps and restores focus ([a3ca465](https://github.com/jmanhart/manhart-ui/commit/a3ca465))


















## [0.40.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.40.0) — 2026-12-17

Table and llms.txt.

### Added

- **Table:** Table primitives plus `DataTable` — framed, sticky header with `maxHeight`, selection ([835ad78](https://github.com/jmanhart/manhart-ui/commit/835ad78), [18592a3](https://github.com/jmanhart/manhart-ui/commit/18592a3), [edaaf33](https://github.com/jmanhart/manhart-ui/commit/edaaf33))
- **llms.txt:** one drop-in prompt for the whole kit — setup, rules, token cheat sheet and every component prompt ([fba2e15](https://github.com/jmanhart/manhart-ui/commit/fba2e15), [a8462bb](https://github.com/jmanhart/manhart-ui/commit/a8462bb), [bfde97a](https://github.com/jmanhart/manhart-ui/commit/bfde97a))

### Fixed

- **TOKENS.md:** includes the first `:root` block (12 base tokens were missing, [bf30103](https://github.com/jmanhart/manhart-ui/commit/bf30103))
- **Docs:** Modal example used a nonexistent `variant="danger"`; Label and ThemeToggle docs agree with the kit rules ([cff384b](https://github.com/jmanhart/manhart-ui/commit/cff384b), [5e03801](https://github.com/jmanhart/manhart-ui/commit/5e03801))


















## [0.39.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.39.0) — 2026-12-17

Alert, success colour, full spec coverage.

### Added

- **Alert:** inline info / success / error status message ([e1077b1](https://github.com/jmanhart/manhart-ui/commit/e1077b1), [4435570](https://github.com/jmanhart/manhart-ui/commit/4435570))
- **Tokens:** `--success` status colour per theme ([7179b11](https://github.com/jmanhart/manhart-ui/commit/7179b11))
- **TOKENS.md:** generated reference of every token in every theme, shipped with the package ([9777959](https://github.com/jmanhart/manhart-ui/commit/9777959))
- **Docs:** specs and prompts for every remaining component ([25a4894](https://github.com/jmanhart/manhart-ui/commit/25a4894), [e646ec8](https://github.com/jmanhart/manhart-ui/commit/e646ec8), [2c3582c](https://github.com/jmanhart/manhart-ui/commit/2c3582c))


















## [0.38.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.38.0) — 2026-12-17

Form controls overhaul.

### Breaking

- **Select:** a custom token-styled listbox replaces the OS menu; `onChange` receives the value ([041d039](https://github.com/jmanhart/manhart-ui/commit/041d039))

### Added

- **Input, Textarea, Select:** small / medium / large sizes ([16ab9ae](https://github.com/jmanhart/manhart-ui/commit/16ab9ae))
- **FormGroup:** hint and error below the field, tighter label spacing; Checkbox and RadioGroup wire into errors ([84a0f2f](https://github.com/jmanhart/manhart-ui/commit/84a0f2f), [4d06d1c](https://github.com/jmanhart/manhart-ui/commit/4d06d1c))
- **Switch:** × / ✓ glyph in the knob ([291f635](https://github.com/jmanhart/manhart-ui/commit/291f635))
- **Docs:** specs and prompts for every form control; README quick start ([c0b057a](https://github.com/jmanhart/manhart-ui/commit/c0b057a), [eaaf52d](https://github.com/jmanhart/manhart-ui/commit/eaaf52d), [3d39fd7](https://github.com/jmanhart/manhart-ui/commit/3d39fd7), [7a95d4b](https://github.com/jmanhart/manhart-ui/commit/7a95d4b))

### Changed

- **Checkbox:** larger tick ([06d2125](https://github.com/jmanhart/manhart-ui/commit/06d2125))

### Fixed

- **Input, Textarea, Select:** invalid border no longer loses to the hover / filled state ([1b91c19](https://github.com/jmanhart/manhart-ui/commit/1b91c19))
- **Select:** matches Input height, border, focus and placeholder ([4c5f1b1](https://github.com/jmanhart/manhart-ui/commit/4c5f1b1))
- **Docs:** contradictions a blind LLM build hit (theme setup, fonts, labelling, [6396e6a](https://github.com/jmanhart/manhart-ui/commit/6396e6a))


















## [0.37.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.37.0) — 2026-12-17

New toggle look.

### Added

- **Switch, Checkbox, Radio:** chunky rectangular track with an inset knob, matched across all three, in three sizes; `SwitchSize`, `CheckboxSize`, `RadioSize` exported ([779059e](https://github.com/jmanhart/manhart-ui/commit/779059e), [ab9cb9a](https://github.com/jmanhart/manhart-ui/commit/ab9cb9a), [f9645b6](https://github.com/jmanhart/manhart-ui/commit/f9645b6), [be6c201](https://github.com/jmanhart/manhart-ui/commit/be6c201))

### Fixed

- **Checkbox:** box padding sized from the box, not the parent ([c0b9a0b](https://github.com/jmanhart/manhart-ui/commit/c0b9a0b))


















## [0.36.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.36.0) — 2026-12-17

Accent Button.

### Added

- **Button:** `accent` variant; `--accent` and `--font-display` tokens ([ecf5d37](https://github.com/jmanhart/manhart-ui/commit/ecf5d37))


















## [0.35.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.35.0) — 2026-12-01

Dense lists and first specs.

### Added

- **ListRow:** `dense` variant and a leading `start` slot ([d742c6a](https://github.com/jmanhart/manhart-ui/commit/d742c6a))
- **Docs:** specs and generated prompts for the 10 most-used components ([b55c2b2](https://github.com/jmanhart/manhart-ui/commit/b55c2b2))


















## [0.34.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.34.0) — 2026-11-30

### Added

- **SegmentedControl:** `fullWidth` option ([9eefbd6](https://github.com/jmanhart/manhart-ui/commit/9eefbd6))


















## [0.33.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.33.0) — 2026-11-30

### Added

- **Tokens:** a broad utility colour palette ([7163ee4](https://github.com/jmanhart/manhart-ui/commit/7163ee4))


















## [0.32.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.32.0) — 2026-11-29

### Changed

- **Sidebar:** edge-to-edge footer divider; nav scrolls to it ([67a3857](https://github.com/jmanhart/manhart-ui/commit/67a3857))


















## [0.31.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.31.0) — 2026-11-29

### Added

- **Prompts:** per-component drop-in LLM prompts generated at build ([92772f7](https://github.com/jmanhart/manhart-ui/commit/92772f7))


















## [0.30.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.30.0) — 2026-11-29

### Changed

- **SearchBar:** spec assumes the kit is installed ([2defefe](https://github.com/jmanhart/manhart-ui/commit/2defefe))


















## [0.29.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.29.0) — 2026-11-29

### Added

- **SegmentedControl:** single-select chip row in three sizes ([848f13a](https://github.com/jmanhart/manhart-ui/commit/848f13a))


















## [0.28.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.28.0) — 2026-11-29

### Added

- **List:** `List` and `ListRow` ruled row lists, from manhart.io ([f97fd8a](https://github.com/jmanhart/manhart-ui/commit/f97fd8a))


















## [0.27.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.27.0) — 2026-11-29

### Added

- **Icons:** `SearchIcon` ([6a6ccc5](https://github.com/jmanhart/manhart-ui/commit/6a6ccc5))
- **Sidebar:** sticky header and footer with a scrolling nav; `footer` slot ([411bf69](https://github.com/jmanhart/manhart-ui/commit/411bf69))
- **Docs:** first component spec (SearchBar, [68443f8](https://github.com/jmanhart/manhart-ui/commit/68443f8))


















## [0.26.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.26.0) — 2026-11-29

### Added

- **SearchBar:** ported 1:1 from manhart.io ([5e29fb7](https://github.com/jmanhart/manhart-ui/commit/5e29fb7))


















## [0.25.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.25.0) — 2026-11-29

### Fixed

- Ported components aligned to manhart.io ([7dd854a](https://github.com/jmanhart/manhart-ui/commit/7dd854a))


















## [0.24.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.24.0) — 2026-11-29

### Fixed

- **TextLink:** underline animates up on hover ([5fdfb89](https://github.com/jmanhart/manhart-ui/commit/5fdfb89))


















## [0.23.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.23.0) — 2026-11-29

### Added

- **TextLink:** small / medium / large sizes ([bd2f69a](https://github.com/jmanhart/manhart-ui/commit/bd2f69a))


















## [0.22.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.22.0) — 2026-11-29

### Changed

- **TextLink:** animated underline matching manhart.io ([968f293](https://github.com/jmanhart/manhart-ui/commit/968f293))


















## [0.21.1](https://github.com/jmanhart/manhart-ui/releases/tag/v0.21.1) — 2026-11-29

### Fixed

- **TextLink:** tertiary colour, glyph arrow ([881cc83](https://github.com/jmanhart/manhart-ui/commit/881cc83))


















## [0.21.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.21.0) — 2026-11-29

### Added

- **CopyField, CopyButton, MaskedIcon** ([3a118ba](https://github.com/jmanhart/manhart-ui/commit/3a118ba))


















## [0.20.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.20.0) — 2026-11-29

### Added

- **Checkbox, Radio / RadioGroup, Switch** ([077e601](https://github.com/jmanhart/manhart-ui/commit/077e601))


















## [0.19.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.19.0) — 2026-11-29

### Added

- **Skeleton, Media, Lightbox** ([f352c07](https://github.com/jmanhart/manhart-ui/commit/f352c07))


















## [0.18.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.18.0) — 2026-11-29

### Added

- **Sidebar**, plus a vertical orientation for Tabs ([15006f4](https://github.com/jmanhart/manhart-ui/commit/15006f4))


















## [0.17.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.17.0) — 2026-11-29

### Added

- **TableOfContents, ContentLayout**, ThemeToggle icons and AppBar parity, ported from manhart.io ([9504ae5](https://github.com/jmanhart/manhart-ui/commit/9504ae5))


















## [0.16.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.16.0) — 2026-11-29

### Added

- **Icons:** theme and company icons ([a7cb82b](https://github.com/jmanhart/manhart-ui/commit/a7cb82b))


















## [0.15.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.15.0) — 2026-11-29

### Added

- **Icons:** brand, social and check marks ([b533773](https://github.com/jmanhart/manhart-ui/commit/b533773))


















## [0.14.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.14.0) — 2026-11-29

### Added

- **AppBar** ([0621d34](https://github.com/jmanhart/manhart-ui/commit/0621d34))


















## [0.13.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.13.0) — 2026-11-29

### Added

- **Progress** ([7b24a40](https://github.com/jmanhart/manhart-ui/commit/7b24a40))


















## [0.12.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.12.0) — 2026-11-29

### Added

- **TextLink** ([f976ddd](https://github.com/jmanhart/manhart-ui/commit/f976ddd))


















## [0.11.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.11.0) — 2026-11-29

### Added

- **Tabs** ([2a4ae75](https://github.com/jmanhart/manhart-ui/commit/2a4ae75))


















## [0.10.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.10.0) — 2026-11-29

### Added

- **Select** ([4a8a7d9](https://github.com/jmanhart/manhart-ui/commit/4a8a7d9))


















## [0.9.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.9.0) — 2026-11-29

### Added

- **Dropdown** ([95e675e](https://github.com/jmanhart/manhart-ui/commit/95e675e))


















## [0.8.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.8.0) — 2026-11-29

### Added

- **Modal** ([06fb7b6](https://github.com/jmanhart/manhart-ui/commit/06fb7b6))


















## [0.7.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.7.0) — 2026-11-29

### Added

- **ThemeToggle** and theme helpers ([7db8cfa](https://github.com/jmanhart/manhart-ui/commit/7db8cfa))


















## [0.6.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.6.0) — 2026-11-29

### Added

- **Card** ([346af40](https://github.com/jmanhart/manhart-ui/commit/346af40))


















## [0.5.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.5.0) — 2026-11-29

### Added

- **Input, Textarea, Label, FormGroup** ([e99ccd7](https://github.com/jmanhart/manhart-ui/commit/e99ccd7))


















## [0.4.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.4.0) — 2026-11-29

### Added

- **Badge** ([6605e10](https://github.com/jmanhart/manhart-ui/commit/6605e10))


















## [0.3.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.3.0) — 2026-11-29

### Added

- **Icons:** first set — Arrow, Chevron, Menu, Close, GitHub, Globe, Lock ([e78c22d](https://github.com/jmanhart/manhart-ui/commit/e78c22d))


















## [0.2.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.2.0) — 2026-11-29

Renamed to manhart-ui; first component.

### Added

- **Button**, and the React component build ([fde6778](https://github.com/jmanhart/manhart-ui/commit/fde6778))

### Changed

- Package renamed from manhart-tokens to manhart-ui ([3a66a98](https://github.com/jmanhart/manhart-ui/commit/3a66a98))


















## [0.1.0](https://github.com/jmanhart/manhart-ui/releases/tag/v0.1.0) — 2026-11-29

First release.

### Added

- Shared design tokens and four themes: light, dark, orange, metal ([59dd318](https://github.com/jmanhart/manhart-ui/commit/59dd318))
