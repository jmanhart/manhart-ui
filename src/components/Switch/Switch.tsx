import type { InputHTMLAttributes, ReactNode } from "react";
import "./switch.css";

export type SwitchSize = "small" | "medium" | "large";

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  /** Optional text rendered beside the toggle. */
  label?: ReactNode;
  /** Visual size. */
  size?: SwitchSize;
}

/**
 * Switch — the shared toggle primitive. Styling is driven entirely by
 * manhart-ui tokens, so it adapts across every theme the host app loads.
 */
export function Switch({ label, size = "medium", className = "", ...rest }: SwitchProps) {
  const classes = ["mui-switch", `mui-switch--${size}`, className].filter(Boolean).join(" ");

  return (
    <label className={classes}>
      <input className="mui-switch__input" type="checkbox" role="switch" {...rest} />
      <span className="mui-switch__track" aria-hidden="true">
        <span className="mui-switch__thumb" />
      </span>
      {label != null && <span className="mui-switch__label">{label}</span>}
    </label>
  );
}
