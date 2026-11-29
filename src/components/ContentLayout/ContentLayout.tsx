import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import "./content-layout.css";

export type ProseWidth = "narrow" | "standard" | "medium" | "wide";

interface ContentLayoutBaseProps {
  /** `"split"` = sidebar + content; `"prose"` = single centered column. */
  variant?: "split" | "prose";
  /** Left-rail content (split only). */
  sidebar?: ReactNode;
  /** Flex ratio of the sidebar rail (split only). */
  leftRatio?: number;
  /** Flex ratio of the content column (split only). */
  rightRatio?: number;
  /** Stick the sidebar rail while the content scrolls (split only). */
  stickyLeft?: boolean;
  /** Reading-measure cap for the prose column (prose only). */
  maxWidth?: ProseWidth;
  children?: ReactNode;
}

export type ContentLayoutProps = ContentLayoutBaseProps &
  Omit<HTMLAttributes<HTMLDivElement>, keyof ContentLayoutBaseProps>;

/**
 * ContentLayout — the shared page-body primitive. `variant="split"` renders a
 * sidebar rail beside a content column (with an optional sticky rail and
 * adjustable ratios); `variant="prose"` renders a single centered reading
 * column capped to a comfortable measure. Collapses to one column on narrow
 * viewports. Token-driven; app-specific content composes into `sidebar` and
 * `children`.
 */
export function ContentLayout({
  variant = "split",
  sidebar,
  leftRatio = 1,
  rightRatio = 2,
  stickyLeft = false,
  maxWidth = "standard",
  className = "",
  children,
  ...rest
}: ContentLayoutProps) {
  if (variant === "prose") {
    const classes = ["mui-content", "mui-content--prose", `mui-content--${maxWidth}`, className]
      .filter(Boolean)
      .join(" ");
    return (
      <div className={classes} {...rest}>
        {children}
      </div>
    );
  }

  const classes = ["mui-content", "mui-content--split", className].filter(Boolean).join(" ");
  const sideClasses = "mui-content__side" + (stickyLeft ? " mui-content__side--sticky" : "");

  return (
    <div className={classes} {...rest}>
      <aside className={sideClasses} style={{ flex: `${leftRatio} 1 0` } as CSSProperties}>
        {sidebar}
      </aside>
      <div className="mui-content__main" style={{ flex: `${rightRatio} 1 0` } as CSSProperties}>
        {children}
      </div>
    </div>
  );
}
