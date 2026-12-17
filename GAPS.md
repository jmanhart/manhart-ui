# Gaps — kit backlog from real adoption

Running list of things the kit is missing or that fit real usage badly,
surfaced while adopting it in consuming apps. A component/variant **earns
extraction or enhancement once a 2nd app needs it** — so items tagged with
two consumers are the priority.

Format: `[status] title — what's needed · seen in (apps) · notes`.

## Open

- **[todo] Expose `package.json` in `exports`** — consumers can't
  `require('manhart-ui/package.json')` to read the version (only `.`,
  `./tokens.css`, `./components.css`, `./scss`, `./themes.json` are exported).
  · seen in: chess (version check in adoption script).

- **[watch] ThemeToggle is coupled to the kit's own theme config** — it drives
  the kit's theme list + storage key. A consumer with its own themes / no-FOUC
  script + storage key (e.g. chess's `chess-theme`) can't drop it in without the
  toggle exposing `themes` + `storageKey` (or the consumer aligning to the kit).
  · to confirm when chess tries to adopt ThemeToggle.

## Closed

- **[done] Accent / CTA Button variant** — `Button variant="accent"`, driven by
  new `--accent` / `--accent-text` tokens (light + dark: `--orange100` with
  white text; orange theme flips to white; metal uses its red). Added in 0.36.0
  together with a `--font-display` token (Space Grotesk) for hero headlines.
  · surfaced by chess (Play button) and the Reachy Radio landing page.

- **[done] `SegmentedControl` `fullWidth`** — stretch to fill the container,
  options share width equally. Added in 0.34.0. · surfaced by chess (setup rows).
