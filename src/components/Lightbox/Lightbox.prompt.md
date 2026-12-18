<!-- GENERATED from Lightbox.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Lightbox` component from manhart-ui (already installed in this project).

Click-to-zoom image. Renders a full-width thumbnail button; clicking opens the full image in a dark scrim overlay portalled to `document.body`. Self-contained — open state is internal, no props to control it.

Import:
```tsx
import { Lightbox } from "manhart-ui";
```

Props:

Extends `ButtonHTMLAttributes<HTMLButtonElement>` minus `onClick` and `type`;
remaining props (`className`, `style`, `disabled`, `aria-*`…) go to the
thumbnail `<button>`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `src` | `string` | — | Required. Thumbnail image URL. |
| `alt` | `string` | — | Required. Alt text for both images; also builds the thumbnail `aria-label` and dialog `aria-label`. |
| `zoomSrc` | `string` | `src` | Larger image shown in the overlay. |
| `caption` | `ReactNode` | — | Shown under the zoomed image only (not under the thumbnail). |

Example:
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

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- Passing `onClick` or `type` is a type error — the button's click is owned by the component.
- `caption` is not visible until opened; add your own caption under the thumbnail if needed.
- Thumbnail is images only; for video use `Media`.
- Body scroll lock writes inline `overflow` on `<body>`; don't fight it in CSS.
- Don't override `.mui-lightbox*` classes; theme via tokens.
- Uses state/portal → client component (`"use client"` in Next.js RSC).
