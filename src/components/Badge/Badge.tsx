import type { HTMLAttributes, ReactNode } from "react";
import "./badge.css";

export type BadgeVariant = "default" | "primary" | "secondary" | "tertiary";
export type BadgeSize = "small" | "medium";
/** Status colour, the same tokens Alert uses. `neutral` keeps the variant's colours. */
export type BadgeTone = "neutral" | "success" | "warning" | "error";

export interface BadgeProps extends HTMLAttributes<HTMLElement> {
  /** Plain chip text (alias: children). */
  text?: string;
  /** Stat label, e.g. "Posts" — pair with `value`. */
  label?: string;
  /** Stat value, e.g. 23. */
  value?: string | number;
  /** data-stat-key on the value span (live re-count hook). */
  valueKey?: string;
  /** Leading icon node. */
  icon?: ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  /** Status colour (Shipped / Pending / Failed). Overrides the variant's colours. */
  tone?: BadgeTone;
  /** When false, renders a static, non-hoverable badge (stats, status chips). */
  interactive?: boolean;
  /** Filled/active state — selected filter or active status. */
  selected?: boolean;
  /** Renders the badge as a link. */
  href?: string;
  /** Open the link in a new tab. */
  external?: boolean;
  /** Element override; `href` always wins to "a". */
  as?: "span" | "a" | "button";
}

/**
 * Badge — the single chip primitive (consolidates the old Tag + Pill).
 * Covers plain chips, stat label+value pairs, status chips, filter buttons,
 * and links. Fully token-driven, so it adapts to every theme.
 */
export function Badge({
  text,
  label,
  value,
  valueKey,
  icon,
  variant = "default",
  size = "small",
  tone = "neutral",
  interactive = true,
  selected = false,
  href,
  external = false,
  as,
  className = "",
  children,
  ...rest
}: BadgeProps) {
  const content = text ?? children;
  const hasText = Boolean(label || value != null || content != null);
  const Comp = (href ? "a" : (as ?? "span")) as "a" | "span" | "button";

  const classes = [
    "mui-badge",
    `mui-badge--${variant}`,
    `mui-badge--${size}`,
    tone !== "neutral" && `mui-badge--tone mui-badge--tone-${tone}`,
    !interactive && "mui-badge--static",
    selected && "mui-badge--selected",
    !hasText && "mui-badge--icon-only",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const linkProps = href
    ? { href, ...(external && { target: "_blank", rel: "noopener noreferrer" }) }
    : {};
  const buttonProps = Comp === "button" ? { type: "button" as const } : {};

  return (
    <Comp className={classes} {...linkProps} {...buttonProps} {...rest}>
      {icon && <span className="mui-badge__icon">{icon}</span>}
      {label && <span className="mui-badge__label">{label}</span>}
      {value != null && (
        <span className="mui-badge__value" data-stat-key={valueKey}>
          {value}
        </span>
      )}
      {content != null && <span className="mui-badge__text">{content}</span>}
    </Comp>
  );
}
