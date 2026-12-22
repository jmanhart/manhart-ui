import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import { addMonths, clampISO, formatISO, formatRangeISO, parseISO, parseTyped } from "../../lib/date";
import { Calendar } from "../Calendar/Calendar";
import type { DateRange } from "../Calendar/Calendar";
import { CalendarIcon } from "../icons/CalendarIcon";
import { Input } from "../Input/Input";
import { Popover } from "../Popover/Popover";
import "./date-picker.css";

export type DatePickerSize = "small" | "medium" | "large";

interface DatePickerBaseProps {
  /** Earliest pickable date, "YYYY-MM-DD". */
  min?: string;
  /** Latest pickable date, "YYYY-MM-DD". */
  max?: string;
  /** Return true to block a date. Blocked dates can't be clicked or typed. */
  isDateDisabled?: (date: string) => boolean;
  /** Months in the popover. Defaults to 1; 2 suits ranges. Phones always show 1. */
  months?: 1 | 2;
  /** First weekday column, 0 = Sunday … 6 = Saturday. Defaults to the locale's. */
  weekStartsOn?: number;
  /** BCP 47 locale for display, typing and names. Defaults to the browser's. */
  locale?: string;
  /** How the field shows the date (Intl options). Defaults to { dateStyle: "medium" }: "Dec 21, 2026". */
  format?: Intl.DateTimeFormatOptions;
  /** Field height 40 / 52 / 64px, matching Input. Defaults to "medium". */
  size?: DatePickerSize;
  placeholder?: string;
  invalid?: boolean;
  disabled?: boolean;
  /** Form field name: posts "YYYY-MM-DD", or "start/end" for a range. */
  name?: string;
  id?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  className?: string;
}

interface DatePickerSingleProps {
  /** Pick one day (the default). */
  mode?: "single";
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string | null) => void;
}

interface DatePickerRangeProps {
  /** Pick a start and an end day. onChange fires once both are picked. */
  mode: "range";
  value?: DateRange | null;
  defaultValue?: DateRange | null;
  onChange?: (value: DateRange | null) => void;
}

export type DatePickerProps = DatePickerBaseProps & (DatePickerSingleProps | DatePickerRangeProps);

type Value = string | DateRange | null;

const PHONE = "(max-width: 640px)";
const RANGE_SPLIT = /\s+(?:–|—|-|to)\s+|\s*[–—]\s*/i;

/**
 * DatePicker — a date field: type a date or open a Calendar in a Popover.
 * One day or a range. Values are "YYYY-MM-DD" strings; the field shows them
 * with Intl in the user's locale and reads typed dates the same way.
 */
export function DatePicker(props: DatePickerProps) {
  const {
    mode = "single",
    min,
    max,
    isDateDisabled,
    months = 1,
    weekStartsOn,
    locale,
    format = { dateStyle: "medium" },
    size = "medium",
    placeholder,
    invalid = false,
    disabled = false,
    name,
    id,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    "aria-describedby": ariaDescribedBy,
    className = "",
  } = props;
  const range = mode === "range";
  const field = useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);

  const [valueState, setValueState] = useState<Value>((props.defaultValue as Value) ?? null);
  const value: Value = props.value !== undefined ? (props.value as Value) : valueState;
  const setValue = (next: Value) => {
    if (props.value === undefined) setValueState(next);
    (props.onChange as ((value: Value) => void) | undefined)?.(next);
  };
  const single = !range && typeof value === "string" && parseISO(value) ? value : null;
  const span = range && value && typeof value === "object" && parseISO(value.start) && parseISO(value.end) ? (value as Required<DateRange>) : null;

  const display = () =>
    single
      ? formatISO(single, locale, format)
      : span
        ? span.start === span.end
          ? formatISO(span.start, locale, format)
          : formatRangeISO(span.start, span.end!, locale, format)
        : "";

  // The field shows the formatted value, except while someone is typing in it.
  const [text, setText] = useState(display);
  const [editing, setEditing] = useState(false);
  const shown = display();
  useEffect(() => {
    if (!editing) setText(shown);
  }, [shown, editing]);

  const allowed = (iso: string) => clampISO(iso, min, max) === iso && !isDateDisabled?.(iso);

  const commit = () => {
    setEditing(false);
    if (text === shown) return;
    if (!text.trim()) {
      setValue(null);
      return;
    }
    if (!range) {
      const iso = parseTyped(text, locale);
      if (iso && allowed(iso)) setValue(iso);
      else setText(shown);
      return;
    }
    // "Dec 21 – 28, 2026" and "Dec 28 – Jan 4": the side without a year
    // borrows it from the other, rolling over the new year when needed.
    const [a = "", b] = text.split(RANGE_SPLIT);
    const year = /\d{4}/;
    let start = parseTyped(a, locale);
    let end = b ? parseTyped(b, locale, start ? parseISO(start)! : undefined) : start;
    if (start && end && b) {
      if (!year.test(a) && year.test(b)) {
        start = `${end.slice(0, 4)}${start.slice(4)}`;
        if (start > end) start = addMonths(start, -12);
      } else if (end < start && !year.test(b)) {
        end = addMonths(end, 12);
      }
    }
    if (start && end && parseISO(start) && allowed(start) && allowed(end)) setValue(end < start ? { start: end, end: start } : { start, end });
    else setText(shown);
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      // Commit first; a form submits on the next Enter, once the value is in.
      if (text !== shown) event.preventDefault();
      commit();
    } else if (event.key === "ArrowDown" && event.altKey) {
      event.preventDefault();
      commit();
      setOpen(true);
    }
  };

  const phone = typeof window !== "undefined" && window.matchMedia?.(PHONE).matches;
  const formValue = single ?? (span ? `${span.start}/${span.end}` : "");
  const buttonLabel = `${range ? "Choose dates" : "Choose date"}${shown ? `, ${shown}` : ""}`;

  return (
    <div
      ref={field}
      className={["mui-date-picker", `mui-date-picker--${size}`, disabled && "mui-date-picker--disabled", className]
        .filter(Boolean)
        .join(" ")}
    >
      <Input
        id={id}
        size={size}
        value={text}
        placeholder={placeholder}
        invalid={invalid}
        disabled={disabled}
        autoComplete="off"
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-describedby={ariaDescribedBy}
        onFocus={() => setEditing(true)}
        onChange={(event) => {
          setEditing(true);
          setText(event.target.value);
        }}
        onBlur={commit}
        onKeyDown={onKeyDown}
      />
      <Popover
        open={open}
        onOpenChange={setOpen}
        anchor={field}
        align="end"
        width="auto"
        aria-label={range ? "Choose dates" : "Choose date"}
        className="mui-date-picker__popover"
        content={({ close }) =>
          range ? (
            <Calendar
              mode="range"
              autoFocus
              defaultValue={span}
              onChange={(next) => {
                if (!next?.end) return;
                setValue(next);
                close();
              }}
              min={min}
              max={max}
              isDateDisabled={isDateDisabled}
              months={phone ? 1 : months}
              weekStartsOn={weekStartsOn}
              locale={locale}
            />
          ) : (
            <Calendar
              autoFocus
              defaultValue={single}
              onChange={(next) => {
                setValue(next);
                close();
              }}
              min={min}
              max={max}
              isDateDisabled={isDateDisabled}
              months={phone ? 1 : months}
              weekStartsOn={weekStartsOn}
              locale={locale}
            />
          )
        }
      >
        <button type="button" className="mui-date-picker__button" aria-label={buttonLabel} disabled={disabled}>
          <CalendarIcon />
        </button>
      </Popover>
      {name && <input type="hidden" name={name} value={formValue} />}
    </div>
  );
}
