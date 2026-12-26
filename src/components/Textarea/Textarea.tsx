import type { Ref, TextareaHTMLAttributes } from "react";
import { useFormGroupField } from "../FormGroup/FormGroup";
import "./textarea.css";

export type TextareaSize = "small" | "medium" | "large";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** The native `<textarea>`, e.g. to focus it (React 19+). */
  ref?: Ref<HTMLTextAreaElement>;
  /** Visual size; padding and type match Input at the same size. */
  size?: TextareaSize;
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
  size = "medium",
  invalid: invalidProp = false,
  className = "",
  "aria-describedby": describedByProp,
  ...rest
}: TextareaProps) {
  const { invalid, describedBy } = useFormGroupField(invalidProp, describedByProp);
  const classes = [
    "mui-textarea",
    `mui-textarea--${size}`,
    invalid && "mui-textarea--invalid",
    className,
  ]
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
