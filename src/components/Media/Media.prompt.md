<!-- GENERATED from Media.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Media` component from manhart-ui (already installed in this project).

The image/video primitive. Renders an `<img>` or a muted, looping, controls-free `<video>` inside a fixed-aspect frame with a surface-colored placeholder (no layout shift), fading in once loaded. Videos autoplay only while visible, are capped at 3 concurrent clips page-wide, and respect `prefers-reduced-motion`.

Import:
```tsx
import { Media } from "manhart-ui";
```

Props:

Extends `HTMLAttributes<HTMLElement>` (minus the props below); `className`,
`style`, `id`, `data-*`, handlers go to the outer `<figure>`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `src` | `string` | — | Required. Image or video URL. Ignored for video when `sources` is non-empty. |
| `alt` | `string` | — | Required. `<img alt>`; for video becomes `aria-label`. |
| `type` | `"image" \| "video"` | auto | Force the element kind. Auto: video if `sources` non-empty or `src` ends in `.mp4/.webm/.mov/.m4v/.ogv/.ogg` (query/hash allowed). |
| `sources` | `{ src: string; type?: string }[]` | — | Video `<source>` list (for extension-less CDN URLs). Non-empty ⇒ video. |
| `poster` | `string` | — | Video poster frame. Ignored for images. |
| `aspectRatio` | `string \| number` | `"16 / 9"` | CSS `aspect-ratio` of the frame, e.g. `"4 / 3"`, `1`. |
| `maxWidth` | `string` | `"100%"` | CSS `max-width` of the figure. |
| `fit` | `MediaFit` = `"cover" \| "contain"` | `"cover"` | `object-fit` of the media inside the frame. |
| `rounded` | `boolean` | `true` | `--radius-sm` frame corners. |
| `caption` | `ReactNode` | — | Renders a centered `<figcaption>` below the frame. |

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
