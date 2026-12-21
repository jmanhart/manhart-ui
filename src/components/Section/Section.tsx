import type { HTMLAttributes, ReactNode } from "react";
import "./section.css";

export type SectionTone = "none" | "page" | "raised";
export type SectionSpacing = "none" | "sm" | "md" | "lg";
export type SectionElement = "section" | "div" | "header" | "footer" | "main" | "aside";

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  /** Band colour: `none` is transparent, `page` the page surface, `raised` one step up. */
  tone?: SectionTone;
  /** Vertical padding: 0 / 32 / 64 / 96px. */
  spacing?: SectionSpacing;
  /** A divider rule above and below the band. */
  ruled?: boolean;
  /** The element to render. */
  as?: SectionElement;
  children?: ReactNode;
}

/**
 * Section — a full-width band of the page: a surface colour, vertical rhythm
 * and an optional rule above and below. Put a `Container` inside for the
 * content width, and wrap the content in `Background` for a texture.
 */
export function Section({
  tone = "none",
  spacing = "md",
  ruled = false,
  as: Tag = "section",
  className = "",
  children,
  ...rest
}: SectionProps) {
  const classes = [
    "mui-section",
    `mui-section--${tone}`,
    `mui-section--space-${spacing}`,
    ruled && "mui-section--ruled",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag className={classes} {...rest}>
      {children}
    </Tag>
  );
}
