import { createContext, useContext, useId } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./form-group.css";

export interface FormGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Helper text shown below the field. Replaced by `error` when set. */
  hint?: ReactNode;
  /** Error text shown below the field; also marks the field invalid. */
  error?: ReactNode;
}

interface FormGroupField {
  /** id of the hint/error message, for the field's aria-describedby. */
  messageId: string | undefined;
  invalid: boolean;
}

const FormGroupContext = createContext<FormGroupField | null>(null);

/**
 * Lets Input / Textarea / Select pick up their FormGroup's message + error
 * state: merges aria-describedby and ORs `invalid`.
 */
export function useFormGroupField(invalid: boolean, describedBy: string | undefined) {
  const group = useContext(FormGroupContext);
  return {
    invalid: invalid || Boolean(group?.invalid),
    describedBy: [describedBy, group?.messageId].filter(Boolean).join(" ") || undefined,
  };
}

/**
 * FormGroup — layout wrapper that vertically stacks a label, field and an
 * optional hint or error message below the field. Styling is driven entirely
 * by manhart-ui tokens, so it adapts across every theme the host app loads.
 */
export function FormGroup({ hint, error, className = "", children, ...rest }: FormGroupProps) {
  const id = useId();
  const message = error ?? hint;
  const hasError = error != null;
  const messageId = message != null ? `${id}-message` : undefined;
  const classes = ["mui-form-group", className].filter(Boolean).join(" ");

  return (
    <FormGroupContext.Provider value={{ messageId, invalid: hasError }}>
      <div className={classes} {...rest}>
        {children}
        {message != null && (
          <div
            id={messageId}
            className={[
              "mui-form-group__message",
              hasError && "mui-form-group__message--error",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {message}
          </div>
        )}
      </div>
    </FormGroupContext.Provider>
  );
}
