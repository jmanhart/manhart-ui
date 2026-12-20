import type { AnchorHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import "./list.css";

export interface ListProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

/**
 * List — the shared ruled-row container. A vertical, divider-separated stack of
 * `ListRow`s with list semantics (`role="list"`; each row is a `listitem`).
 * Token-driven, so it adapts across every theme the host app loads.
 * (Ported from the manhart.io Coding + Words lists.)
 */
export function List({ className = "", children, ...rest }: ListProps) {
  return (
    <div role="list" className={["mui-list", className].filter(Boolean).join(" ")} {...rest}>
      {children}
    </div>
  );
}

export type ListRowVariant = "compact" | "detailed" | "dense";

interface ListRowBaseProps {
  /**
   * `compact` — a single-line row (title + trailing meta), like the Words list.
   * `detailed` — title + description + trailing meta, like the Coding list.
   * `dense` — a tight, tabular row with a leading `start` slot, for data lists.
   */
  variant?: ListRowVariant;
  /** Render the row as a link. */
  href?: string;
  /** Leading content before the title — a rating, an index, a pill. */
  start?: ReactNode;
  title: ReactNode;
  /** Secondary line under the title (shown when provided; pairs with `detailed`). */
  description?: ReactNode;
  /** Trailing content — pills, a date, stack icons, etc. */
  end?: ReactNode;
  /** Marks the row as current: applies the hover treatment + `aria-current`. */
  active?: boolean;
  children?: ReactNode;
}

export type ListRowProps = ListRowBaseProps &
  Omit<HTMLAttributes<HTMLElement>, keyof ListRowBaseProps> &
  Pick<AnchorHTMLAttributes<HTMLAnchorElement>, "target" | "rel" | "download">;

/**
 * ListRow — one row in a `List`. Two variants: `compact` (Words-style, single
 * line) and `detailed` (Coding-style, with a description). Renders as an `<a>`
 * when `href` is set (wrapped in a `listitem` div, since a link can't also be
 * a list item), otherwise a `<div role="listitem">`. Trailing content (pills,
 * a date, icons) composes into `end`.
 */
export function ListRow({
  variant = "compact",
  href,
  start,
  title,
  description,
  end,
  active = false,
  className = "",
  children,
  ...rest
}: ListRowProps) {
  const classes = [
    "mui-list-row",
    `mui-list-row--${variant}`,
    active && "mui-list-row--active",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const inner = (
    <>
      {start != null && <div className="mui-list-row__start">{start}</div>}
      <div className="mui-list-row__text">
        <span className="mui-list-row__title">{title}</span>
        {description != null && (
          <span className="mui-list-row__description">{description}</span>
        )}
      </div>
      {(end != null || children != null) && (
        <div className="mui-list-row__end">
          {end}
          {children}
        </div>
      )}
    </>
  );

  if (href != null) {
    return (
      <div role="listitem">
        <a
          className={classes}
          href={href}
          aria-current={active ? "page" : undefined}
          {...rest}
        >
          {inner}
        </a>
      </div>
    );
  }

  return (
    <div role="listitem" className={classes} {...rest}>
      {inner}
    </div>
  );
}
