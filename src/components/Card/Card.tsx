import type { AnchorHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import "./card.css";

export type CardVariant = "default" | "interactive";

interface CardBaseProps {
  variant?: CardVariant;
  /** When set, the card renders as an anchor. */
  href?: string;
  children?: ReactNode;
}

export type CardProps = CardBaseProps &
  Omit<HTMLAttributes<HTMLElement>, keyof CardBaseProps> &
  Pick<AnchorHTMLAttributes<HTMLAnchorElement>, "target" | "rel" | "download">;

/**
 * Card — the shared surface primitive. A plain container with a token-driven
 * background, border, radius and padding. Renders as an `<a>` when `href` is
 * provided, otherwise a `<div>`. Pass `variant="interactive"` (implied when a
 * link) for hover elevation. Intentionally generic: app-specific content
 * (titles, tags, imagery, stats) composes inside via `children`.
 */
export function Card({
  variant = "default",
  href,
  className = "",
  children,
  ...rest
}: CardProps) {
  const interactive = variant === "interactive" || href != null;
  const classes = [
    "mui-card",
    interactive && "mui-card--interactive",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (href != null) {
    return (
      <a className={classes} href={href} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  );
}
