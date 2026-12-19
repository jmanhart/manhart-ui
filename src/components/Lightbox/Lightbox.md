---
name: Lightbox
category: Media
status: stable
since: 0.19.0
import: 'import { Lightbox } from "manhart-ui";'
exports: [Lightbox, LightboxProps]
related: [Media, Modal]
---

# Lightbox

> Click-to-zoom image. Renders a full-width thumbnail button; clicking opens
> the full image in a dark scrim overlay portalled to `document.body`.
> Self-contained — open state is internal, no props to control it.

## When to use

- Screenshots/diagrams in prose that readers may need to see larger.

## When not to use

- Plain non-zoomable images or videos → **`Media`**.
- Galleries with next/prev navigation — not supported.
- Arbitrary dialog content → **`Modal`**.

## Import

```tsx
import { Lightbox } from "manhart-ui";
```

## Props — `LightboxProps`

Extends `ButtonHTMLAttributes<HTMLButtonElement>` minus `onClick` and `type`;
remaining props (`className`, `style`, `disabled`, `aria-*`…) go to the
thumbnail `<button>`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `src` | `string` | — | Required. Thumbnail image URL. |
| `alt` | `string` | — | Required. Alt text for both images (it names the thumbnail button) and the dialog `aria-label`. |
| `zoomSrc` | `string` | `src` | Larger image shown in the overlay. |
| `caption` | `ReactNode` | — | Shown under the zoomed image only (not under the thumbnail). |

## Behavior

- Thumbnail: `<button type="button">` wrapping a lazy `<img>`, `width: 100%`, `height: auto`, `cursor: zoom-in`.
- Open: overlay `position: fixed`, `z-index: 1100`, 85% black scrim; image `max-height: 85vh`, `object-fit: contain`.
- Close: Escape, click on the scrim (not the image/caption), or the × button (top-right).
- While open, `document.body.style.overflow = "hidden"`; restored on close.
- No controlled `open`/`onOpenChange`, no callbacks.

## Accessibility

- Thumbnail is named by the image's `alt` and has `aria-haspopup="dialog"`; overlay is `role="dialog"` `aria-modal="true"` `aria-label={alt}`; close button `aria-label="Close"`.
- Opening moves focus to Close; Tab and Shift+Tab stay inside the dialog; closing returns focus to the thumbnail.
- Focus ring: 2px `--link` on the thumbnail, 2px white on the close button.

## Theming

Thumbnail image `--radius-md`, focus `--link`. Overlay padding `--space-6`,
figure gap `--space-3`, close inset `--space-4` / padding `--space-2`, zoomed
image `--radius-md`. Scrim `rgba(0,0,0,.85)` and white caption/close are fixed
across themes by design.

## Composition

- Drop into article/MDX content; constrain width with a wrapper (thumbnail fills its container).

## Gotchas

- Passing `onClick` or `type` is a type error — the button's click is owned by the component.
- `caption` is not visible until opened; add your own caption under the thumbnail if needed.
- Thumbnail is images only; for video use `Media`.
- Body scroll lock writes inline `overflow` on `<body>`; don't fight it in CSS.
- Don't override `.mui-lightbox*` classes; theme via tokens.
- Uses state/portal → client component (`"use client"` in Next.js RSC).

## Example

```tsx
import { Lightbox } from "manhart-ui";

<div style={{ maxWidth: 480 }}>
  <Lightbox
    src="/shots/dashboard-small.png"
    zoomSrc="/shots/dashboard-full.png"
    alt="Analytics dashboard with weekly traffic chart"
    caption="Weekly traffic, broken down by source."
  />
</div>
```
