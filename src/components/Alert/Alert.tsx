import type { HTMLAttributes, ReactNode } from "react";
import { ToneIcon } from "./ToneIcon";
import "./alert.css";

export type AlertTone = "info" | "success" | "warning" | "error";

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** Colour + icon + ARIA role. Defaults to "info". */
  tone?: AlertTone;
  /** Optional bold first line. */
  title?: ReactNode;
  children?: ReactNode;
}

/**
 * Alert — an inline status message (saved, failed, heads-up). Tinted surface,
 * toned border and icon; body text stays --text-primary for contrast. `error`
 * is announced immediately (role="alert"); `info` / `success` politely
 * (role="status"). Styling is driven entirely by manhart-ui tokens.
 */
export function Alert({ tone = "info", title, className = "", children, ...rest }: AlertProps) {
  const classes = ["mui-alert", `mui-alert--${tone}`, className].filter(Boolean).join(" ");

  return (
    <div className={classes} role={tone === "error" ? "alert" : "status"} {...rest}>
      <ToneIcon tone={tone} className="mui-alert__icon" />
      <div className="mui-alert__body">
        {title != null && <div className="mui-alert__title">{title}</div>}
        {children}
      </div>
    </div>
  );
}
