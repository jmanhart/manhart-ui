import type { HTMLAttributes, ReactNode } from "react";
import "./pill.css";

export type PillVariant = "default" | "primary" | "secondary" | "tertiary";
export type PillSize = "small" | "medium";
/** Status colour, the same tokens Alert uses. `neutral` keeps the variant's colours. */
export type PillTone = "neutral" | "success" | "warning" | "error";

export interface PillProps extends HTMLAttributes<HTMLElement> {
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
  variant?: PillVariant;
  size?: PillSize;
  /** Status colour (Shipped / Pending / Failed). Overrides the variant's colours. */
  tone?: PillTone;
  /** When false, renders a static, non-hoverable pill (stats, status chips). */
  interactive?: boolean;
  /** Filled/active state — selected filter or active status. */
  selected?: boolean;
  /** Renders the pill as a link. */
  href?: string;
  /** Open the link in a new tab. */
  external?: boolean;
  /** Element override; `href` always wins to "a". */
  as?: "span" | "a" | "button";
}

/**
 * Pill — the single chip primitive (ported from manhart.io's Pill.astro; was `Badge` before 0.47.0).
 * Covers plain chips, stat label+value pairs, status chips, filter buttons,
 * and links. Fully token-driven, so it adapts to every theme.
 */
export function Pill({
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
}: PillProps) {
  const content = text ?? children;
  const hasText = Boolean(label || value != null || content != null);
  const Comp = (href ? "a" : (as ?? "span")) as "a" | "span" | "button";

  const classes = [
    "mui-pill",
    `mui-pill--${variant}`,
    `mui-pill--${size}`,
    tone !== "neutral" && `mui-pill--tone mui-pill--tone-${tone}`,
    !interactive && "mui-pill--static",
    selected && "mui-pill--selected",
    !hasText && "mui-pill--icon-only",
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
      {icon && <span className="mui-pill__icon">{icon}</span>}
      {label && <span className="mui-pill__label">{label}</span>}
      {value != null && (
        <span className="mui-pill__value" data-stat-key={valueKey}>
          {value}
        </span>
      )}
      {content != null && <span className="mui-pill__text">{content}</span>}
    </Comp>
  );
}
