import type { InputHTMLAttributes } from "react";
import { useFormGroupField } from "../FormGroup/FormGroup";
import "./input.css";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Visual validation state, driving border/background accents. */
  invalid?: boolean;
}

/**
 * Input — the shared text-field primitive. Styling is driven entirely by
 * manhart-ui tokens, so it adapts across every theme the host app loads.
 */
export function Input({
  type = "text",
  invalid: invalidProp = false,
  className = "",
  "aria-describedby": describedByProp,
  ...rest
}: InputProps) {
  const { invalid, describedBy } = useFormGroupField(invalidProp, describedByProp);
  const classes = ["mui-input", invalid && "mui-input--invalid", className]
    .filter(Boolean)
    .join(" ");

  return (
    <input
      type={type}
      className={classes}
      aria-invalid={invalid || undefined}
      aria-describedby={describedBy}
      {...rest}
    />
  );
}
