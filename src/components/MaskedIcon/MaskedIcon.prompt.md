<!-- GENERATED from MaskedIcon.md — do not edit. Run `pnpm build:prompts`. -->

Use the `MaskedIcon` component from manhart-ui (already installed in this project).

Renders any SVG/image **URL** as a CSS mask filled with `currentColor`, so an external icon file tints to the surrounding text color. Optional circular badge.

Import:
```tsx
import { MaskedIcon } from "manhart-ui";
```

Example:
```tsx
import { MaskedIcon } from "manhart-ui";

<a href="https://figma.com/@manhart" style={{ color: "var(--text-secondary)" }}>
  <MaskedIcon src="/icons/figma.svg" size={20} badge label="Figma" />
</a>
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- `src` is a URL, not a React component or SVG markup.
- Cross-origin `src` needs CORS headers or the mask won't render.
- Always single-color; source colors are discarded.
- `aria-hidden` is the default — pass `label` for standalone meaningful icons.
- Don't override `.mui-masked-icon*` classes; tint via `color`, theme via tokens.
