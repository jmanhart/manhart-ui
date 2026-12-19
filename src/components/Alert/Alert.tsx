import type { HTMLAttributes, ReactNode } from "react";
import "./alert.css";

export type AlertTone = "info" | "success" | "warning" | "error";

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** Colour + icon + ARIA role. Defaults to "info". */
  tone?: AlertTone;
  /** Optional bold first line. */
  title?: ReactNode;
  children?: ReactNode;
}

// 16-unit grid like the Checkbox / Switch glyphs; outlined circle + mark.
const ICONS: Record<AlertTone, ReactNode> = {
  info: (
    <>
      <circle cx="8" cy="8" r="6.25" />
      <path d="M8 7.25V11" />
      <path d="M8 4.9v.1" />
    </>
  ),
  success: (
    <>
      <circle cx="8" cy="8" r="6.25" />
      <path d="M5.25 8.25 7.1 10.1 10.75 6" />
    </>
  ),
  warning: (
    <>
      <path d="M8 2.25 14.25 13.25H1.75Z" />
      <path d="M8 6.5v3" />
      <path d="M8 11.4v.1" />
    </>
  ),
  error: (
    <>
      <circle cx="8" cy="8" r="6.25" />
      <path d="M5.9 5.9l4.2 4.2M10.1 5.9l-4.2 4.2" />
    </>
  ),
};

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
      <svg
        className="mui-alert__icon"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {ICONS[tone]}
      </svg>
      <div className="mui-alert__body">
        {title != null && <div className="mui-alert__title">{title}</div>}
        {children}
      </div>
    </div>
  );
}
