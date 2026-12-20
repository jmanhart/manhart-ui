<!-- GENERATED from Sidebar.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Sidebar` component from manhart-ui (already installed in this project).

The shared vertical navigation shell. A bordered panel with optional pinned header and footer and a scrolling, grouped nav body. Routing-agnostic: compose it from `SidebarGroup` + `SidebarItem`, where the item is polymorphic (`as`), so you drop in a router `Link` or a plain anchor. Token-driven.

Import:
```tsx
import { Sidebar } from "manhart-ui";
```

Props:

Extends `HTMLAttributes<HTMLElement>`; extra props spread onto the root
`<aside>`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `header` | `ReactNode` | — | Region pinned at the top (brand, actions, a ThemeToggle). Omitted entirely when nullish. |
| `footer` | `ReactNode` | — | Region pinned at the bottom (version, links, credits), above a full-bleed top divider. Omitted when nullish. |
| `navLabel` | `string` | `"Sidebar"` | Accessible name for the `<nav>` landmark. |
| `children` | `ReactNode` | — | The grouped nav content — `SidebarGroup` / `SidebarItem`. |
| `className` | `string` | `""` | Extra class on the root `<aside>`. |

### `SidebarGroupProps`

Extends `HTMLAttributes<HTMLDivElement>` (minus `title`).

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `ReactNode` | — | Optional uppercase section label, rendered above the items. |
| `children` | `ReactNode` | — | The group's `SidebarItem`s. |
| `className` | `string` | `""` | Extra class on the group. |

### `SidebarItemProps`

Also accepts arbitrary extra props (`Record<string, unknown>`) — `href`, `to`,
`onClick`, etc. — spread onto the rendered element.

| Prop | Type | Default | Description |
|---|---|---|---|
| `as` | `ElementType` | `"a"` | Element/component to render. Pass a router `Link` here. |
| `active` | `boolean` | `false` | Marks the item current — active highlight + `aria-current="page"`. |
| `icon` | `ReactNode` | — | Optional leading glyph. |
| `children` | `ReactNode` | — | The item's label. |
| `className` | `string` | `""` | Extra class on the item. |

Example:
```tsx
import { Sidebar, SidebarGroup, SidebarItem } from "manhart-ui";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// Your app's brand mark and icon.
declare function Brand(): ReactNode;
declare function HomeIcon(): ReactNode;

function AppNav() {
  const path = usePathname();
  return (
    <Sidebar
      navLabel="Main"
      header={<Brand />}
      footer={<span>v2.4.0</span>}
      style={{ height: "100vh" }}
    >
      <SidebarGroup title="Overview">
        <SidebarItem as={Link} href="/" active={path === "/"} icon={<HomeIcon />}>
          Home
        </SidebarItem>
        <SidebarItem as={Link} href="/stats" active={path === "/stats"}>
          Stats
        </SidebarItem>
      </SidebarGroup>
      <SidebarGroup title="Account">
        <SidebarItem as={Link} href="/settings" active={path === "/settings"}>
          Settings
        </SidebarItem>
      </SidebarGroup>
    </Sidebar>
  );
}
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- Interactive (polymorphic links, router `Link`) → **`"use client"`** in Next.js RSC when the `as` target needs it.
- **Pinning needs a bounded height.** Without one from your layout, the header and footer don't pin and the whole shell grows — nothing scrolls.
- **`active` is yours to compute.** Sidebar does no route matching; derive `active` from the current path and pass it per item.
- **`as` must forward `className`.** The component passes `className` to the rendered element; a custom component that drops it loses all item styling.
- Give each `<nav>` a distinct `navLabel` when a page has more than one sidebar, so the landmarks are distinguishable.
