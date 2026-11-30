import type { ElementType, HTMLAttributes, ReactNode } from "react";
import "./sidebar.css";

interface SidebarProps extends HTMLAttributes<HTMLElement> {
  /** Header region pinned at the top (brand, actions, a ThemeToggle). */
  header?: ReactNode;
  /** Footer region pinned at the bottom (version, links, credits). */
  footer?: ReactNode;
  /** The grouped nav content — SidebarGroup / SidebarItem. */
  children?: ReactNode;
  /** Accessible name for the nav landmark. */
  navLabel?: string;
}

/**
 * Sidebar — the shared vertical navigation shell. A bordered panel with an
 * optional header and footer and a grouped nav body. Routing-agnostic: compose
 * it from SidebarGroup + SidebarItem, where SidebarItem is polymorphic (`as`)
 * so you drop in a router Link or a plain anchor. Give it a bounded height (the
 * layout's job — e.g. `height: 100vh`) and the header + footer pin while the
 * nav scrolls between them; unbounded, it just grows with its content.
 * Token-driven; adapts across every theme.
 */
export function Sidebar({
  header,
  footer,
  navLabel = "Sidebar",
  className = "",
  children,
  ...rest
}: SidebarProps) {
  const classes = ["mui-sidebar", className].filter(Boolean).join(" ");
  return (
    <aside className={classes} {...rest}>
      {header != null && <div className="mui-sidebar__header">{header}</div>}
      <nav className="mui-sidebar__nav" aria-label={navLabel}>
        {children}
      </nav>
      {footer != null && <div className="mui-sidebar__footer">{footer}</div>}
    </aside>
  );
}

interface SidebarGroupProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** Optional uppercase section label. */
  title?: ReactNode;
  children?: ReactNode;
}

export function SidebarGroup({
  title,
  className = "",
  children,
  ...rest
}: SidebarGroupProps) {
  const classes = ["mui-sidebar__group", className].filter(Boolean).join(" ");
  return (
    <div className={classes} {...rest}>
      {title != null && <p className="mui-sidebar__group-title">{title}</p>}
      {children}
    </div>
  );
}

export type SidebarItemProps = {
  /** Element/component to render — defaults to `a`. Pass a router Link here. */
  as?: ElementType;
  /** Marks the item as current (active highlight + `aria-current="page"`). */
  active?: boolean;
  /** Optional leading glyph. */
  icon?: ReactNode;
  className?: string;
  children?: ReactNode;
} & Record<string, unknown>;

export function SidebarItem({
  as,
  active = false,
  icon,
  className = "",
  children,
  ...rest
}: SidebarItemProps) {
  const Component = (as ?? "a") as ElementType;
  const classes = [
    "mui-sidebar__link",
    active && "mui-sidebar__link--active",
    className,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <Component
      className={classes}
      aria-current={active ? "page" : undefined}
      {...rest}
    >
      {icon != null && <span className="mui-sidebar__icon">{icon}</span>}
      <span className="mui-sidebar__label">{children}</span>
    </Component>
  );
}
