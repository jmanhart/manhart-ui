import type { AnchorHTMLAttributes, ReactNode } from "react";
import "./text-link.css";

export type TextLinkArrowDirection = "right" | "up-right";

export interface TextLinkProps
  extends AnchorHTMLAttributes<HTMLAnchorElement> {
  arrow?: boolean;
  arrowDirection?: TextLinkArrowDirection;
  children?: ReactNode;
}

/**
 * TextLink — the shared inline text-link primitive, matching manhart.io: a
 * tertiary-coloured link with no underline, plus an optional trailing arrow
 * glyph that slides on hover. Styling is driven entirely by manhart-ui tokens,
 * so it adapts across every theme the host app loads.
 */
export function TextLink({
  arrow = false,
  arrowDirection = "right",
  className = "",
  children,
  ...rest
}: TextLinkProps) {
  const classes = [
    "mui-text-link",
    arrow && `mui-text-link--arrow-${arrowDirection}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <a className={classes} {...rest}>
      {children}
      {arrow && (
        <span className="mui-text-link__arrow" aria-hidden="true">
          {arrowDirection === "up-right" ? "↗" : "→"}
        </span>
      )}
    </a>
  );
}
