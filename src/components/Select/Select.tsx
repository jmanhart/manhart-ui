import type { SelectHTMLAttributes } from "react";
import { useFormGroupField } from "../FormGroup/FormGroup";
import "./select.css";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "children"> {
  /** Choices rendered as native `<option>` elements. */
  options: SelectOption[];
  /** Optional, non-selectable prompt shown first when no value is set. */
  placeholder?: string;
  /** Visual validation state, driving the border accent. */
  invalid?: boolean;
}

/**
 * Select — the shared native-select primitive. Styling is driven entirely by
 * manhart-ui tokens, so it adapts across every theme the host app loads.
 */
export function Select({
  options,
  placeholder,
  invalid: invalidProp = false,
  className = "",
  "aria-describedby": describedByProp,
  ...rest
}: SelectProps) {
  const { invalid, describedBy } = useFormGroupField(invalidProp, describedByProp);
  const classes = ["mui-select", invalid && "mui-select--invalid", className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      <select
        className="mui-select__control"
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        {...rest}
      >
        {placeholder != null && (
          <option value="" disabled hidden>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </option>
        ))}
      </select>
      <svg
        className="mui-select__chevron"
        viewBox="0 0 16 16"
        width="16"
        height="16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 6l4 4 4-4" />
      </svg>
    </div>
  );
}
