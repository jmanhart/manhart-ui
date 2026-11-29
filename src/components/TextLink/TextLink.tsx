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
 * TextLink — the shared inline-anchor primitive. Styling is driven entirely by
 * manhart-ui tokens, so it adapts across every theme the host app loads. Set
 * `arrow` for an inline trailing arrow that slides on hover.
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
      <span className="mui-text-link__label">{children}</span>
      {arrow && (
        <svg
          className="mui-text-link__arrow"
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {arrowDirection === "up-right" ? (
            <path d="M4 12 12 4M6 4h6v6" />
          ) : (
            <path d="M3 8h10M9 4l4 4-4 4" />
          )}
        </svg>
      )}
    </a>
  );
}
