import type { CSSProperties, HTMLAttributes } from "react";
import "./masked-icon.css";

export interface MaskedIconProps extends HTMLAttributes<HTMLSpanElement> {
  /** URL of the SVG (or any image) to render as a mask. */
  src: string;
  /** Rendered size; a number is treated as pixels. Defaults to 24. */
  size?: number | string;
  /** Wrap the icon in a bordered circle badge. */
  badge?: boolean;
  /** Accessible name. When given the icon is role="img"; otherwise it is aria-hidden. */
  label?: string;
}

const toDimension = (value: number | string): string =>
  typeof value === "number" ? `${value}px` : value;

/**
 * MaskedIcon — the shared icon primitive. It renders any SVG URL as a CSS
 * mask painted with currentColor, so the icon tints to the surrounding text
 * colour. Styling is driven entirely by manhart-ui tokens, so it adapts
 * across every theme the host app loads.
 */
export function MaskedIcon({
  src,
  size = 24,
  badge = false,
  label,
  className = "",
  style,
  ...rest
}: MaskedIconProps) {
  const classes = ["mui-masked-icon", badge && "mui-masked-icon--badge", className]
    .filter(Boolean)
    .join(" ");

  const a11y = label
    ? { role: "img" as const, "aria-label": label }
    : { "aria-hidden": true };

  const mergedStyle: CSSProperties = {
    ...style,
    ["--mui-masked-icon-size" as string]: toDimension(size),
    ["--mui-masked-icon-src" as string]: `url("${src}")`,
  };

  return (
    <span className={classes} style={mergedStyle} {...a11y} {...rest}>
      <span className="mui-masked-icon__glyph" />
    </span>
  );
}
