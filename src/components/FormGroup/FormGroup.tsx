import type { HTMLAttributes } from "react";
import "./form-group.css";

export interface FormGroupProps extends HTMLAttributes<HTMLDivElement> {}

/**
 * FormGroup — layout wrapper that vertically stacks a label, field and any
 * optional help or error text. Styling is driven entirely by manhart-ui
 * tokens, so it adapts across every theme the host app loads.
 */
export function FormGroup({ className = "", children, ...rest }: FormGroupProps) {
  const classes = ["mui-form-group", className].filter(Boolean).join(" ");

  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  );
}
