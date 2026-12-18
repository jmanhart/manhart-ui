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
        <span className="mui-switch__thumb">
          {/* Same 16-unit grid + stroke as Checkbox's tick, so the glyphs match. */}
          <svg className="mui-switch__icon" viewBox="0 0 16 16" fill="none">
            <path
              className="mui-switch__tick"
              d="M3.5 8.5L6.5 11.5L12.5 4.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              className="mui-switch__x"
              d="M4.75 4.75L11.25 11.25M11.25 4.75L4.75 11.25"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </span>
      {label != null && <span className="mui-switch__label">{label}</span>}
    </label>
  );
}
