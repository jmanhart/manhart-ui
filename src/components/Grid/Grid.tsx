import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import "./grid.css";

export type GridCols = 1 | 2 | 3 | 4 | 5 | 6;
export type GridGap = "sm" | "md" | "lg";
export type GridElement = "div" | "ul" | "ol" | "section";

export interface GridProps extends HTMLAttributes<HTMLElement> {
  /** Columns at full width. Steps down to 2 at ≤64rem and 1 at ≤40rem. Ignored when `minItemWidth` is set. */
  cols?: GridCols;
  /** Fit as many columns as hold items at least this wide, e.g. `"16rem"`. Overrides `cols`. */
  minItemWidth?: string;
  /** Space between items: 16 / 24 / 32px. */
  gap?: GridGap;
  /** The element to render. Use `ul`/`ol` for a list of items. */
  as?: GridElement;
  children?: ReactNode;
}

/**
 * Grid — equal-width responsive columns for a set of like items: cards,
 * tiles, thumbnails. Either a fixed column count that steps down on narrow
 * screens, or as many columns as fit a minimum item width.
 */
export function Grid({
  cols = 3,
  minItemWidth,
  gap = "md",
  as: Tag = "div",
  className = "",
  style,
  children,
  ...rest
}: GridProps) {
  const classes = [
    "mui-grid",
    minItemWidth ? "mui-grid--fit" : `mui-grid--cols-${cols}`,
    `mui-grid--gap-${gap}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const vars = minItemWidth ? ({ "--grid-min": minItemWidth } as CSSProperties) : undefined;

  return (
    <Tag className={classes} style={{ ...vars, ...style }} {...rest}>
      {children}
    </Tag>
  );
}
