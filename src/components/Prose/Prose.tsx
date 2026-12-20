import type { CSSProperties, ElementType, HTMLAttributes } from "react";
import "./prose.css";

/** Bullet style for unordered lists. Any CSS list-style-type works via `style`
 *  (`--list-marker`); these are the named, supported ones. */
export type ProseMarker = "disc" | "circle" | "square" | "dash" | "none";

export interface ProseProps extends HTMLAttributes<HTMLElement> {
  /** Element to render. */
  as?: ElementType;
  /** Bullet style for top-level `ul`s. Defaults to the `--list-marker` token (disc). */
  marker?: ProseMarker;
}

const MARKERS: Record<ProseMarker, string> = {
  disc: "disc",
  circle: "circle",
  square: "square",
  dash: '"– "',
  none: "none",
};

/**
 * Prose — typographic styles for long-form content you don't control the
 * markup of (Markdown, CMS, case studies). Styles plain `ul`, `ol`, `li`,
 * nested lists, `blockquote` and `hr` inside it. Only elements **without a
 * class** are touched, so kit components that render lists (Select,
 * Dropdown, Sidebar…) keep their own styles. Token-driven; also usable as
 * the `mui-prose` class in non-React apps.
 */
export function Prose({ as: Tag = "div", marker, className = "", style, ...rest }: ProseProps) {
  const classes = ["mui-prose", className].filter(Boolean).join(" ");
  const markerStyle = marker
    ? ({ "--list-marker": MARKERS[marker], ...style } as CSSProperties)
    : style;
  return <Tag className={classes} style={markerStyle} {...rest} />;
}
