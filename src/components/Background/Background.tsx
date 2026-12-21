import type { HTMLAttributes, ReactNode } from "react";
import "./background.css";

export type BackgroundPattern = "dots" | "grain" | "cross";
export type BackgroundIntensity = "subtle" | "medium" | "strong";

export interface BackgroundProps extends HTMLAttributes<HTMLDivElement> {
  /** The texture: an even dot grid, layered offset dots, or a diagonal cross-hatch. */
  pattern?: BackgroundPattern;
  /** How much the texture shows. `subtle` is the faint docs-preview level; `strong` also enlarges the dots. */
  intensity?: BackgroundIntensity;
  /** Pins the texture to the viewport so content scrolls over it. For page-level wrappers only. */
  fixed?: boolean;
  children?: ReactNode;
}

/**
 * Background — a decorative, theme-aware texture painted behind its children.
 * Only the texture is painted: the surface colour stays whatever the element
 * (or its parent) already has, so it layers onto any surface. The ink comes
 * from `--divider`, so every pattern follows the active theme.
 */
export function Background({
  pattern = "dots",
  intensity = "subtle",
  fixed = false,
  className = "",
  children,
  ...rest
}: BackgroundProps) {
  const classes = [
    "mui-background",
    `mui-background--${pattern}`,
    `mui-background--${intensity}`,
    fixed && "mui-background--fixed",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  );
}
