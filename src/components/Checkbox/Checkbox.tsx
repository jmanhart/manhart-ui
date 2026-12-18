import { useEffect, useRef } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import { useFormGroupField } from "../FormGroup/FormGroup";
import "./checkbox.css";

export type CheckboxSize = "small" | "medium" | "large";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  /** Visual size. */
  size?: CheckboxSize;
  /** Optional text shown beside the control. */
  label?: ReactNode;
  /** Renders the native mixed/indeterminate state. */
  indeterminate?: boolean;
  /** Red box + aria-invalid. Automatic inside a FormGroup with `error`. */
  invalid?: boolean;
}

/**
 * Checkbox — the shared boolean-input primitive. Styling is driven entirely by
 * manhart-ui tokens, so it adapts across every theme the host app loads.
 */
export function Checkbox({
  label,
  indeterminate = false,
  size = "medium",
  invalid: invalidProp = false,
  "aria-describedby": describedByProp,
  disabled,
  className = "",
  ...rest
}: CheckboxProps) {
  const { invalid, describedBy } = useFormGroupField(invalidProp, describedByProp);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  const classes = [
    "mui-checkbox",
    `mui-checkbox--${size}`,
    invalid && "mui-checkbox--invalid",
    disabled && "mui-checkbox--disabled",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <label className={classes}>
      <input
        ref={inputRef}
        type="checkbox"
        className="mui-checkbox__input"
        disabled={disabled}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        {...rest}
      />
      <span className="mui-checkbox__box" aria-hidden="true">
        <svg
          className="mui-checkbox__check"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            className="mui-checkbox__tick"
            d="M3.5 8.5L6.5 11.5L12.5 4.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="mui-checkbox__dash"
            d="M4 8H12"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      {label != null && <span className="mui-checkbox__label">{label}</span>}
    </label>
  );
}
