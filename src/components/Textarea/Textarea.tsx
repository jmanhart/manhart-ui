import type { TextareaHTMLAttributes } from "react";
import { useFormGroupField } from "../FormGroup/FormGroup";
import "./textarea.css";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Visual validation state, driving border/background accents. */
  invalid?: boolean;
}

/**
 * Textarea — the shared multi-line text-field primitive. Styling is driven
 * entirely by manhart-ui tokens, so it adapts across every theme the host
 * app loads.
 */
export function Textarea({
  rows = 3,
  invalid: invalidProp = false,
  className = "",
  "aria-describedby": describedByProp,
  ...rest
}: TextareaProps) {
  const { invalid, describedBy } = useFormGroupField(invalidProp, describedByProp);
  const classes = ["mui-textarea", invalid && "mui-textarea--invalid", className]
    .filter(Boolean)
    .join(" ");

  return (
    <textarea
      rows={rows}
      className={classes}
      aria-invalid={invalid || undefined}
      aria-describedby={describedBy}
      {...rest}
    />
  );
}
