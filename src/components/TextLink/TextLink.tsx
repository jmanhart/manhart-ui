import type { AnchorHTMLAttributes, ReactNode } from "react";
import "./text-link.css";

export type TextLinkArrowDirection = "right" | "up-right";
export type TextLinkSize = "small" | "medium" | "large";

export interface TextLinkProps
  extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Current/selected link — matches the hover treatment and sets aria-current. */
  active?: boolean;
  /** Type-scale size. Omit to inherit the surrounding font-size.
   *  `medium` ≈ the manhart.io app-bar nav, `large` ≈ its main-page nav. */
  size?: TextLinkSize;
  /** Add an optional trailing arrow glyph that slides on hover. */
  arrow?: boolean;
  arrowDirection?: TextLinkArrowDirection;
  children?: ReactNode;
}

/**
 * TextLink — the shared inline link primitive, matching manhart.io's
 * `.internal-link`: a tertiary-coloured link with an animated underline that
 * thickens and darkens on hover/active while the text goes tertiary -> primary.
 * Underline thickness scales with font-size (tune via the
 * `--mui-text-link-underline*` custom props). Styling is driven entirely by
 * manhart-ui tokens, so it adapts across every theme the host app loads.
 */
export function TextLink({
  active = false,
  size,
  arrow = false,
  arrowDirection = "right",
  className = "",
  children,
  ...rest
}: TextLinkProps) {
  const classes = [
    "mui-text-link",
    active && "mui-text-link--active",
    size && `mui-text-link--${size}`,
    arrow && `mui-text-link--arrow-${arrowDirection}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <a className={classes} aria-current={active ? "page" : undefined} {...rest}>
      {children}
      {arrow && (
        <span className="mui-text-link__arrow" aria-hidden="true">
          {arrowDirection === "up-right" ? "↗" : "→"}
        </span>
      )}
    </a>
  );
}
