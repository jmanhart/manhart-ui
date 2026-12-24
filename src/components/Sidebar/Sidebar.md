---
name: Sidebar
category: Navigation
status: stable
since: 0.14.0
import: 'import { Sidebar } from "manhart-ui";'
exports: [Sidebar, SidebarGroup, SidebarItem]
related: [AppBar, Tabs, TextLink]
---

# Sidebar

> The shared vertical navigation shell. A bordered panel with optional pinned
> header and footer and a scrolling, grouped nav body. Routing-agnostic: compose
> it from `SidebarGroup` + `SidebarItem`, where the item is polymorphic (`as`),
> so you drop in a router `Link` or a plain anchor. Token-driven.

## When to use

- Primary app navigation — a persistent left rail of sections and links.
- A dashboard / admin shell with a brand + theme toggle up top and version /
  credits pinned at the bottom.
- Any grouped list of destinations that should scroll independently of a fixed
  header and footer.

## When not to use

- Top-level horizontal chrome (brand + actions in a bar) → use **`AppBar`**.
- Switching sibling views within one page → use **`Tabs`**.
- A single inline link in body copy → use **`TextLink`**.

> Sidebar is a shell, not a layout. It does not fix itself to the viewport or set
> its own height — give it a bounded height in your layout (e.g. `height: 100vh`)
> and the header + footer pin while the nav scrolls between them. Unbounded, it
> simply grows with its content.

## Import

```tsx
import { Sidebar, SidebarGroup, SidebarItem } from "manhart-ui";
```

## Props — `SidebarProps`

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

## Behavior

- **Three-part flex column:** `header` (shrink-0) → `nav` (`flex: 1`, scrolls) →
  `footer` (shrink-0). Give the shell a bounded height and only the nav scrolls.
- **Header / footer are conditional:** each renders only when its prop is
  non-null, so an empty sidebar is just the scrolling nav.
- **Edge-to-edge dividers:** vertical padding sits on the shell, horizontal
  padding on the children — so the footer's top divider spans the full width and
  the nav scrolls right up to it.
- **Groups** stack vertically with a gap; each shows an optional uppercase title
  over its items.
- **Items** are a flex row of `icon` + `label`; active items get a filled
  background and heavier weight. No internal routing — the `active` flag and the
  `as` target are the consumer's to wire.

## Accessibility

- Root is a semantic `<aside>`; the scrolling body is a `<nav>` landmark named by
  `navLabel` (set a distinct one per sidebar on a page).
- The active item carries `aria-current="page"`; non-active items omit it.
- `SidebarItem` renders an `<a>` by default — pass real `href`/`to` so items are
  genuine, focusable links. Each gets a `--link` focus ring.
- **Known gap:** group `title`s are plain `<p>` labels, not wired as
  `aria-labelledby` for their group — purely visual grouping.

## Theming

Token-driven — adapts across light/dark/orange/metal. Key tokens:

| Part | Token |
|---|---|
| Panel surface | `--surface000` |
| Scroll shades (under header / above footer while nav content is hidden past that edge) | `--scroll-shade` (falls back to `rgba(0,0,0,0.05)`; dark / metal set a stronger one), `--space-4` tall, fades with `--duration-fast` |
| Right border / header + footer dividers | `--divider` (`--border-width` thick) |
| Group title | `--text-tertiary` (uppercase, tracked) |
| Idle item text | `--text-secondary` |
| Item hover | bg `--surface100`, text `--text-primary` |
| Active item | bg `--surface200`, text `--text-primary` |
| Item radius | `--radius-sm` |
| Focus ring | `--focus-width` solid `--link`, `--focus-offset` |
| Spacing | `--space-1` … `--space-5` |

Change the look by changing tokens — never by overriding `.mui-*` classes.

## Composition

- **Three exports, one shell.** `Sidebar` is the frame; `SidebarGroup` sections
  the nav; `SidebarItem` is each link. Compose freely — groups are optional, you
  can drop bare items straight into the nav.
- **Polymorphic items.** `as` lets `SidebarItem` become a Next.js / React Router
  `Link`, a button, or any component — extra props spread through, so `href`,
  `to`, and `onClick` all land on the real element.
- **Header / footer are slots,** not components — pass any node (a brand lockup,
  a `ThemeToggle`, a row of `TextLink`s).

## Gotchas

- Interactive (polymorphic links, router `Link`) → **`"use client"`** in
  Next.js RSC when the `as` target needs it.
- **Pinning needs a bounded height.** Without one from your layout, the header
  and footer don't pin and the whole shell grows — nothing scrolls.
- **`active` is yours to compute.** Sidebar does no route matching; derive
  `active` from the current path and pass it per item.
- **`as` must forward `className`.** The component passes `className` to the
  rendered element; a custom component that drops it loses all item styling.
- Give each `<nav>` a distinct `navLabel` when a page has more than one sidebar,
  so the landmarks are distinguishable.

## Example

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
