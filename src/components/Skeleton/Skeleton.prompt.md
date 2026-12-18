<!-- GENERATED from Skeleton.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Skeleton` component from manhart-ui (already installed in this project).

A shimmering placeholder block shown in place of content while it loads. Size it to match the content it stands in for. Always `aria-hidden`.

Import:
```tsx
import { Skeleton } from "manhart-ui";
```

Example:
```tsx
import { Skeleton } from "manhart-ui";

<div aria-busy="true" style={{ display: "flex", gap: 12, alignItems: "center" }}>
  <Skeleton circle width={40} height={40} />
  <div style={{ flex: 1, display: "grid", gap: 8 }}>
    <Skeleton height={14} width="60%" />
    <Skeleton height={14} />
  </div>
</div>
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- Always pass `height` — with no children and no height it is invisible.
- It's a block `<span>`; don't put it inside inline text expecting inline flow.
- `circle` needs matching `width` and `height`, otherwise it's an ellipse.
- Has no children; don't wrap content in it.
