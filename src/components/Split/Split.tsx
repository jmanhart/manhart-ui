import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import "./split.css";

export type SplitGap = "sm" | "md" | "lg";
export type SplitAlign = "start" | "center" | "end" | "stretch";
export type SplitStackAt = "sm" | "md" | "lg" | "never";

export interface SplitProps extends HTMLAttributes<HTMLDivElement> {
  /** Column widths as fr weights, e.g. `[1, 2]` for a one-third / two-thirds split. */
  ratio?: [number, number];
  /** Space between the columns (and between them once stacked): 16 / 32 / 64px. */
  gap?: SplitGap;
  /** Vertical alignment of the two columns against each other. */
  align?: SplitAlign;
  /** Viewport width at or below which the columns stack: 40 / 48 / 64rem, or `never`. */
  stackAt?: SplitStackAt;
  /** When stacked, show the second column first. */
  reverseOnStack?: boolean;
  /** Exactly two children: the first and second column. */
  children?: ReactNode;
}

/**
 * Split — two columns side by side at a ratio, stacking into one column on
 * narrow screens. The base two-column layout: heroes, sidebar pages, media
 * beside text. `ContentLayout` is built on it.
 */
export function Split({
  ratio = [1, 1],
  gap = "md",
  align = "start",
  stackAt = "md",
  reverseOnStack = false,
  className = "",
  style,
  children,
  ...rest
}: SplitProps) {
  const classes = [
    "mui-split",
    `mui-split--gap-${gap}`,
    `mui-split--align-${align}`,
    `mui-split--stack-${stackAt}`,
    reverseOnStack && "mui-split--reverse",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const columns = { "--split-columns": `minmax(0, ${ratio[0]}fr) minmax(0, ${ratio[1]}fr)` } as CSSProperties;

  return (
    <div className={classes} style={{ ...columns, ...style }} {...rest}>
      {children}
    </div>
  );
}
