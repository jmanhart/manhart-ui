import {
  createContext,
  useContext,
  useState,
  type ChangeEvent,
  type HTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import { useFormGroupField } from "../FormGroup/FormGroup";
import "./radio.css";

export type RadioSize = "small" | "medium" | "large";

interface RadioGroupContextValue {
  name: string;
  size: RadioSize | undefined;
  value: string | undefined;
  onChange: (value: string) => void;
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  /** Optional text/content rendered beside the control. */
  label?: ReactNode;
  /** Visual size. Defaults to the RadioGroup's size, else "medium". */
  size?: RadioSize;
}

/**
 * Radio — the shared single-choice primitive. Styling is driven entirely by
 * manhart-ui tokens, so it adapts across every theme the host app loads.
 *
 * Drop a `<Radio>` inside a `<RadioGroup>` and it wires its `name`, `checked`
 * and `onChange` to the group automatically; used standalone it behaves as a
 * plain native radio controllable through its own props.
 */
export function Radio({ label, size, className = "", checked, onChange, ...rest }: RadioProps) {
  const group = useContext(RadioGroupContext);

  let resolvedName = rest.name;
  let resolvedChecked = checked;
  let resolvedOnChange = onChange;

  if (group) {
    resolvedName = group.name;
    if (rest.value !== undefined) {
      resolvedChecked = group.value === rest.value;
    }
    resolvedOnChange = (event: ChangeEvent<HTMLInputElement>) => {
      group.onChange(event.target.value);
      onChange?.(event);
    };
  }

  const resolvedSize = size ?? group?.size ?? "medium";
  const classes = ["mui-radio", `mui-radio--${resolvedSize}`, className].filter(Boolean).join(" ");

  return (
    <label className={classes}>
      <input
        type="radio"
        className="mui-radio__input"
        {...rest}
        name={resolvedName}
        checked={resolvedChecked}
        onChange={resolvedOnChange}
      />
      <span className="mui-radio__dot" aria-hidden="true" />
      {label !== undefined && <span className="mui-radio__label">{label}</span>}
    </label>
  );
}

export interface RadioGroupProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Shared form name applied to every child Radio. */
  name: string;
  /** Controlled selected value. */
  value?: string;
  /** Uncontrolled initial selected value. */
  defaultValue?: string;
  /** Fired with the newly selected value. */
  onChange?: (value: string) => void;
  /** Size applied to every child Radio (a Radio's own `size` wins). */
  size?: RadioSize;
  /** aria-invalid on the group. Automatic inside a FormGroup with `error`. */
  invalid?: boolean;
}

/**
 * RadioGroup — coordinates a set of Radios, handing each child the shared
 * `name` plus checked/onChange wiring through context. Works controlled (pass
 * `value`) or uncontrolled (pass `defaultValue`). Styling is driven entirely by
 * manhart-ui tokens, so it adapts across every theme the host app loads.
 */
export function RadioGroup({
  name,
  value,
  defaultValue,
  onChange,
  size,
  invalid: invalidProp = false,
  "aria-describedby": describedByProp,
  children,
  className = "",
  ...rest
}: RadioGroupProps) {
  const { invalid, describedBy } = useFormGroupField(invalidProp, describedByProp);
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState<string | undefined>(defaultValue);
  const currentValue = isControlled ? value : internalValue;

  const handleChange = (next: string) => {
    if (!isControlled) {
      setInternalValue(next);
    }
    onChange?.(next);
  };

  const classes = ["mui-radio-group", className].filter(Boolean).join(" ");

  return (
    <RadioGroupContext.Provider value={{ name, size, value: currentValue, onChange: handleChange }}>
      <div
        role="radiogroup"
        className={classes}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        {...rest}
      >
        {children}
      </div>
    </RadioGroupContext.Provider>
  );
}
