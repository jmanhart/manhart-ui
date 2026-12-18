<!-- GENERATED from Media.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Media` component from manhart-ui (already installed in this project).

The image/video primitive. Renders an `<img>` or a muted, looping, controls-free `<video>` inside a fixed-aspect frame with a surface-colored placeholder (no layout shift), fading in once loaded. Videos autoplay only while visible, are capped at 3 concurrent clips page-wide, and respect `prefers-reduced-motion`.

Import:
```tsx
import { Media } from "manhart-ui";
```

Example:
```tsx
import { Media } from "manhart-ui";

<Media
  src="https://cdn.example.com/clips/demo"
  type="video"
  poster="/demo-poster.jpg"
  alt="Dragging a card between columns"
  aspectRatio="4 / 3"
  maxWidth="640px"
  caption="Drag-and-drop reordering"
/>
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- Extension-less video URLs render as `<img>` unless you pass `type="video"` or `sources`.
- `alt` is required even for videos.
- There are no `controls`, `autoPlay`, or sound props; video is always muted and scheduler-driven.
- Size via `aspectRatio` / `maxWidth`, not `width`/`height` on the media; `style` goes on the `<figure>`.
- Don't override `.mui-media*` classes; theme via tokens.
- Uses effects/refs → client component (`"use client"` in Next.js RSC).
