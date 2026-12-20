<!-- GENERATED from Breadcrumbs.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Breadcrumbs` component from manhart-ui (already installed in this project).

Where the current page sits: Home › Components › Combobox. A `nav` with an ordered list; the last item is the current page. Past `maxItems` the middle levels collapse into a "…" menu of links; on phones only a "‹ Parent" back link shows. Router-friendly via `linkAs` + `linkProp`.

Import:
```tsx
import { Breadcrumbs } from "manhart-ui";
```

Props:

Also accepts any `HTMLAttributes<HTMLElement>`, spread on the `<nav>`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `BreadcrumbItem[]` (`{ label: ReactNode; href?: string }`) | — | **Required.** The trail, root first; the last item is the current page. |
| `maxItems` | `number` | `4` | Past this many, keep the root and the last `maxItems − 2`; the rest go in a "…" menu. |
| `linkAs` | `ElementType` | `"a"` | Link component, e.g. React Router's `Link`. |
| `linkProp` | `string` | `"href"` | Which prop `linkAs` takes the URL in; `"to"` for React Router. |
| `backOnMobile` | `boolean` | `true` | At ≤640px show only "‹ Parent" (the nearest ancestor with an `href`). |
| `size` | `"small" \| "medium"` (`BreadcrumbsSize`) | `"medium"` | Text 13 / 15px. |
| `aria-label` | `string` | `"Breadcrumb"` | Names the landmark. |

Example:
```tsx
import { Breadcrumbs } from "manhart-ui";

<Breadcrumbs
  items={[
    { label: "Home", href: "/" },
    { label: "Components", href: "/components" },
    { label: "Breadcrumbs" },
  ]}
/>
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- Pass the current page as the last item; Breadcrumbs doesn't read the URL.
- `maxItems` below 3 disables collapsing (there'd be nothing to show around "…").
- The "…" menu uses Popover → **`"use client"`** in Next.js RSC.
