import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { ButtonHTMLAttributes, KeyboardEvent as ReactKeyboardEvent } from "react";
import { useFormGroupField } from "../FormGroup/FormGroup";
import "./select.css";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps
  extends Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    "children" | "value" | "defaultValue" | "onChange" | "type"
  > {
  /** Choices shown in the menu. */
  options: SelectOption[];
  /** Prompt shown in the field while no value is selected. */
  placeholder?: string;
  /** Controlled selected value. */
  value?: string;
  /** Uncontrolled initial value. */
  defaultValue?: string;
  /** Fired with the newly selected value. */
  onChange?: (value: string) => void;
  /** Form field name; submits the value through a hidden input. */
  name?: string;
  /** Marks the field required for assistive tech (aria-required). */
  required?: boolean;
  /** Visual validation state, driving the border accent. */
  invalid?: boolean;
  /** Visual size: 40 / 52 / 64px tall, matching Input. */
  size?: SelectSize;
}

export type SelectSize = "small" | "medium" | "large";

/**
 * Select — the shared single-choice picker. A field-styled trigger opens a
 * token-styled listbox (no OS menu), so it adapts across every theme the host
 * app loads. Follows the ARIA select-only combobox pattern: focus stays on the
 * trigger; arrows / Home / End / type-ahead move the active option, Enter or
 * Space picks it, Escape or Tab closes.
 */
// useLayoutEffect on the client (measure before paint), no-op warning on the server.
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function Select({
  options,
  placeholder,
  value: valueProp,
  defaultValue,
  onChange,
  name,
  required,
  size = "medium",
  invalid: invalidProp = false,
  disabled,
  id,
  className = "",
  "aria-describedby": describedByProp,
  onKeyDown,
  onBlur,
  ...rest
}: SelectProps) {
  const { invalid, describedBy } = useFormGroupField(invalidProp, describedByProp);
  const autoId = useId();
  const triggerId = id ?? `${autoId}-trigger`;
  const listId = `${autoId}-list`;
  const optionId = (index: number) => `${autoId}-option-${index}`;

  const isControlled = valueProp !== undefined;
  const [internalValue, setInternalValue] = useState(defaultValue ?? "");
  const value = isControlled ? valueProp : internalValue;
  const selectedIndex = options.findIndex((option) => option.value === value);
  const selected = selectedIndex === -1 ? undefined : options[selectedIndex];

  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const [dropUp, setDropUp] = useState(false);
  const typeahead = useRef({ text: "", at: 0 });

  // Open upward when the menu would be cut off below — by the viewport or a
  // scrolling / clipping ancestor (e.g. a Modal body) — and there's more room above.
  useIsoLayoutEffect(() => {
    if (!open) return;
    const root = rootRef.current;
    const menu = menuRef.current;
    if (!root || !menu) return;
    let top = 0;
    let bottom = window.innerHeight;
    for (let el = root.parentElement; el && el !== document.body; el = el.parentElement) {
      if (/(auto|scroll|hidden|clip)/.test(getComputedStyle(el).overflowY)) {
        const rect = el.getBoundingClientRect();
        top = Math.max(top, rect.top);
        bottom = Math.min(bottom, rect.bottom);
      }
    }
    const trigger = root.getBoundingClientRect();
    const rect = menu.getBoundingClientRect();
    const gap = Math.max(rect.top - trigger.bottom, trigger.top - rect.bottom);
    const needed = rect.height + gap;
    const below = bottom - trigger.bottom;
    const above = trigger.top - top;
    setDropUp(needed > below && above > below);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function handlePointer(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handlePointer);
    return () => document.removeEventListener("mousedown", handlePointer);
  }, [open]);

  // Keep the active option visible when the list scrolls.
  useEffect(() => {
    if (!open || activeIndex === -1) return;
    document.getElementById(optionId(activeIndex))?.scrollIntoView({ block: "nearest" });
  }, [open, activeIndex]);

  function firstEnabled(from: number, step: 1 | -1) {
    for (let i = from; i >= 0 && i < options.length; i += step) {
      if (!options[i].disabled) return i;
    }
    return -1;
  }

  function openMenu(index = selectedIndex) {
    setActiveIndex(index !== -1 && !options[index]?.disabled ? index : firstEnabled(0, 1));
    setOpen(true);
  }

  function commit(index: number) {
    const option = options[index];
    if (!option || option.disabled) return;
    if (!isControlled) setInternalValue(option.value);
    if (option.value !== value) onChange?.(option.value);
    setOpen(false);
  }

  function move(step: 1 | -1) {
    const next = firstEnabled(activeIndex + step, step);
    if (next !== -1) setActiveIndex(next);
  }

  function matchTypeahead(key: string) {
    const now = Date.now();
    const buffer = now - typeahead.current.at < 500 ? typeahead.current.text + key : key;
    typeahead.current = { text: buffer, at: now };
    const query = buffer.toLowerCase();
    const start = open ? activeIndex : selectedIndex;
    const ordered = [...options.keys()].map((i) => (start + 1 + i) % options.length);
    // A repeated single letter cycles; otherwise the whole buffer must match.
    const needle = query.split("").every((c) => c === query[0]) ? query[0] : query;
    const hit = ordered.find(
      (i) => !options[i].disabled && options[i].label.toLowerCase().startsWith(needle),
    );
    if (hit === undefined) return;
    if (open) setActiveIndex(hit);
    else commit(hit);
  }

  function handleKeyDown(event: ReactKeyboardEvent<HTMLButtonElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    const { key } = event;

    if (!open) {
      if (key === "ArrowDown" || key === "ArrowUp" || key === "Enter" || key === " ") {
        event.preventDefault();
        openMenu();
      } else if (key.length === 1 && !event.metaKey && !event.ctrlKey && !event.altKey) {
        matchTypeahead(key);
      }
      return;
    }

    switch (key) {
      case "ArrowDown":
        event.preventDefault();
        move(1);
        break;
      case "ArrowUp":
        event.preventDefault();
        move(-1);
        break;
      case "Home":
        event.preventDefault();
        setActiveIndex(firstEnabled(0, 1));
        break;
      case "End":
        event.preventDefault();
        setActiveIndex(firstEnabled(options.length - 1, -1));
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        commit(activeIndex);
        break;
      case "Escape":
        event.preventDefault();
        setOpen(false);
        break;
      case "Tab":
        setOpen(false);
        break;
      default:
        if (key.length === 1 && !event.metaKey && !event.ctrlKey && !event.altKey) {
          matchTypeahead(key);
        }
    }
  }

  const classes = [
    "mui-select",
    `mui-select--${size}`,
    invalid && "mui-select--invalid",
    open && "mui-select--open",
    open && dropUp && "mui-select--up",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} ref={rootRef}>
      <button
        type="button"
        id={triggerId}
        className="mui-select__control"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open && activeIndex !== -1 ? optionId(activeIndex) : undefined}
        aria-invalid={invalid || undefined}
        aria-required={required || undefined}
        aria-describedby={describedBy}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={handleKeyDown}
        onBlur={(event) => {
          onBlur?.(event);
          if (!rootRef.current?.contains(event.relatedTarget as Node)) setOpen(false);
        }}
        {...rest}
      >
        <span className={selected ? "mui-select__value" : "mui-select__placeholder"}>
          {selected?.label ?? placeholder ?? "\u00a0"}
        </span>
      </button>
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
      {name != null && <input type="hidden" name={name} value={value} />}
      <ul
        ref={menuRef}
        id={listId}
        className="mui-select__menu"
        role="listbox"
        aria-labelledby={triggerId}
        hidden={!open}
        // Keep focus on the trigger while clicking options.
        onMouseDown={(event) => event.preventDefault()}
      >
        {options.map((option, index) => {
          const isSelected = index === selectedIndex;
          return (
            <li
              key={option.value}
              id={optionId(index)}
              role="option"
              aria-selected={isSelected}
              aria-disabled={option.disabled || undefined}
              className={[
                "mui-select__option",
                index === activeIndex && "mui-select__option--active",
              ]
                .filter(Boolean)
                .join(" ")}
              onMouseMove={() => !option.disabled && setActiveIndex(index)}
              onClick={() => commit(index)}
            >
              <span className="mui-select__check" aria-hidden="true">
                {isSelected && (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path
                      d="M2.5 7.5 5.5 10.5 11.5 3.5"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </span>
              <span className="mui-select__option-label">{option.label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
