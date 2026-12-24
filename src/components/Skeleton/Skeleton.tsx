import type { CSSProperties, HTMLAttributes } from "react";
import "./skeleton.css";

interface SkeletonBaseProps {
  width?: number | string;
  /** Defaults to `1em` — one line of text at the current font size. */
  height?: number | string;
  radius?: number | string;
  /** Render as a circle (for avatars/thumbnails). */
  circle?: boolean;
}

export type SkeletonProps = SkeletonBaseProps &
  Omit<HTMLAttributes<HTMLSpanElement>, keyof SkeletonBaseProps>;

/**
 * Skeleton — the shared loading-placeholder primitive. A token-driven shimmer
 * block sized to stand in for content while it loads. Decorative, so it's
 * `aria-hidden`. Respects prefers-reduced-motion.
 */
export function Skeleton({
  width,
  height,
  radius,
  circle = false,
  className = "",
  style,
  ...rest
}: SkeletonProps) {
  const classes = ["mui-skeleton", circle && "mui-skeleton--circle", className]
    .filter(Boolean)
    .join(" ");
  const sizing: CSSProperties = {
    width,
    height,
    borderRadius: circle ? "var(--radius-full)" : radius,
  };
  return (
    <span className={classes} aria-hidden="true" style={{ ...sizing, ...style }} {...rest} />
  );
}
