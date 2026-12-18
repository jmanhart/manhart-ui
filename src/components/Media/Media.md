---
name: Media
category: Media
status: stable
since: 0.19.0
import: 'import { Media } from "manhart-ui";'
exports: [Media, MediaProps, MediaFit]
related: [Lightbox, MaskedIcon]
---

# Media

> The image/video primitive. Renders an `<img>` or a muted, looping,
> controls-free `<video>` inside a fixed-aspect frame with a surface-colored
> placeholder (no layout shift), fading in once loaded. Videos autoplay only
> while visible, are capped at 3 concurrent clips page-wide, and respect
> `prefers-reduced-motion`.

## When to use

- Screenshots, photos, or short ambient clips (demo loops, GIF replacements) in content and cards.
- Grids of many videos — the shared scheduler keeps playback cheap.

## When not to use

- The user must zoom the image → **`Lightbox`**.
- Video that needs sound, controls, or scrubbing → a plain `<video controls>`.
- Monochrome icons → icon components or **`MaskedIcon`**.

## Import

```tsx
import { Media } from "manhart-ui";
```

## Props — `MediaProps`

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

## Behavior

- Markup: `<figure class="mui-media">` > frame `<div>` (skeleton + `img`/`video`) + optional `<figcaption>`.
- Frame is always `aspect-ratio` sized, `width: 100%`; media is absolutely positioned and `object-fit`ted — the intrinsic size never drives layout.
- Image: `loading="lazy"`, `decoding="async"`; fades in (0.4s) on `load` **or** `error`.
- Video: always `muted loop playsInline preload="metadata"`, `disablePictureInPicture`, no controls, `tabIndex={-1}`; fades in on `loadeddata` or `error`.
- Playback scheduler (module-global, shared by every `Media`): a hovered + visible clip always plays; otherwise the most-visible clips with ≥35% in view play, max 3 total; everything else is paused. Off-screen clips pause.
- `prefers-reduced-motion: reduce`: no autoplay from visibility (hover still plays), no fade transitions.
- Without `IntersectionObserver` (SSR/old env) videos are never registered, so they never autoplay.

## Accessibility

- `alt` is required: image alt text, or the video's `aria-label`. Use `alt=""` only for decorative images.
- Videos are not focusable and have no controls; they're silent ambient loops, so the content must not depend on them.
- Skeleton is `aria-hidden`.

## Theming

Frame/skeleton `--surface100`, `--shadow-300`, `--radius-sm` (when `rounded`).
Caption: `--space-2` top margin, `0.85rem`, `--text-tertiary`.

## Composition

- Inside `Card` or grids; set `maxWidth` or wrap to constrain width.
- Pair with `Lightbox` only for images that need zoom (Lightbox renders its own `<img>`; don't nest `Media` in it).

## Gotchas

- Extension-less video URLs render as `<img>` unless you pass `type="video"` or `sources`.
- `alt` is required even for videos.
- There are no `controls`, `autoPlay`, or sound props; video is always muted and scheduler-driven.
- Size via `aspectRatio` / `maxWidth`, not `width`/`height` on the media; `style` goes on the `<figure>`.
- Don't override `.mui-media*` classes; theme via tokens.
- Uses effects/refs → client component (`"use client"` in Next.js RSC).

## Example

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
