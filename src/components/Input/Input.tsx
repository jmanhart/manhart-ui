import type { InputHTMLAttributes, Ref } from "react";
import { useFormGroupField } from "../FormGroup/FormGroup";
import "./input.css";

export type InputSize = "small" | "medium" | "large";

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** The native `<input>`, e.g. to focus it (React 19+). */
  ref?: Ref<HTMLInputElement>;
  /** Visual size: 40 / 52 / 64px tall. */
  size?: InputSize;
  /** Visual validation state, driving border/background accents. */
  invalid?: boolean;
}

/**
 * Input — the shared text-field primitive. Styling is driven entirely by
 * manhart-ui tokens, so it adapts across every theme the host app loads.
 */
export function Input({
  type = "text",
  size = "medium",
  invalid: invalidProp = false,
  className = "",
  "aria-describedby": describedByProp,
  ...rest
}: InputProps) {
  const { invalid, describedBy } = useFormGroupField(invalidProp, describedByProp);
  const classes = ["mui-input", `mui-input--${size}`, invalid && "mui-input--invalid", className]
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
