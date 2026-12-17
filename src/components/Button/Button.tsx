import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./button.css";

export type ButtonVariant = "primary" | "secondary" | "tertiary" | "accent";
export type ButtonSize = "small" | "medium" | "large";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  loading?: boolean;
}

/**
 * Button — the shared action primitive. Styling is driven entirely by
 * manhart-ui tokens, so it adapts across every theme the host app loads.
 */
export function Button({
  variant = "primary",
  size = "medium",
  iconLeft,
  iconRight,
  loading = false,
  disabled,
  className = "",
  children,
  ...rest
}: ButtonProps) {
  const classes = [
    "mui-button",
    `mui-button--${variant}`,
    `mui-button--${size}`,
    loading && "mui-button--loading",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button className={classes} disabled={disabled || loading} {...rest}>
      {iconLeft && <span className="mui-button__icon">{iconLeft}</span>}
      {children != null && <span className="mui-button__label">{children}</span>}
      {iconRight && <span className="mui-button__icon">{iconRight}</span>}
    </button>
  );
}
