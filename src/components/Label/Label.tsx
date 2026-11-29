import type { LabelHTMLAttributes } from "react";
import "./label.css";

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  /** Append a required-field indicator after the label text. */
  required?: boolean;
}

/**
 * Label — the shared form-label primitive. Styling is driven entirely by
 * manhart-ui tokens, so it adapts across every theme the host app loads.
 */
export function Label({
  required = false,
  className = "",
  children,
  ...rest
}: LabelProps) {
  const classes = ["mui-label", required && "mui-label--required", className]
    .filter(Boolean)
    .join(" ");

  return (
    <label className={classes} {...rest}>
      {children}
    </label>
  );
}
