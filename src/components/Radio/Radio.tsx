import {
  createContext,
  useContext,
  useState,
  type ChangeEvent,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import "./radio.css";

interface RadioGroupContextValue {
  name: string;
  value: string | undefined;
  onChange: (value: string) => void;
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  /** Optional text/content rendered beside the control. */
  label?: ReactNode;
}

/**
 * Radio — the shared single-choice primitive. Styling is driven entirely by
 * manhart-ui tokens, so it adapts across every theme the host app loads.
 *
 * Drop a `<Radio>` inside a `<RadioGroup>` and it wires its `name`, `checked`
 * and `onChange` to the group automatically; used standalone it behaves as a
 * plain native radio controllable through its own props.
 */
export function Radio({ label, className = "", checked, onChange, ...rest }: RadioProps) {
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

  const classes = ["mui-radio", className].filter(Boolean).join(" ");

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

export interface RadioGroupProps {
  /** Shared form name applied to every child Radio. */
  name: string;
  /** Controlled selected value. */
  value?: string;
  /** Uncontrolled initial selected value. */
  defaultValue?: string;
  /** Fired with the newly selected value. */
  onChange?: (value: string) => void;
  children?: ReactNode;
  className?: string;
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
  children,
  className = "",
}: RadioGroupProps) {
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
    <RadioGroupContext.Provider value={{ name, value: currentValue, onChange: handleChange }}>
      <div role="radiogroup" className={classes}>
        {children}
      </div>
    </RadioGroupContext.Provider>
  );
}
