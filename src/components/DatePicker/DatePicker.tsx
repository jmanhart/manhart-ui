import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent, ReactElement, ReactNode } from "react";
import {
  addMonths,
  clampISO,
  daysBetween,
  formatISO,
  formatRangeISO,
  parseISO,
  parseTyped,
  today as todayISO,
} from "../../lib/date";
import { Calendar } from "../Calendar/Calendar";
import type { DateRange } from "../Calendar/Calendar";
import { useFormGroupField } from "../FormGroup/FormGroup";
import { CalendarIcon } from "../icons/CalendarIcon";
import { ChevronIcon } from "../icons/ChevronIcon";
import { CloseIcon } from "../icons/CloseIcon";
import { Input } from "../Input/Input";
import { Popover } from "../Popover/Popover";
import "./date-picker.css";

export type DatePickerSize = "small" | "medium" | "large";
/** "field": a text input you can type into. "trigger": a compact button that only opens the calendar. */
export type DatePickerVariant = "field" | "trigger";

/** A one-click choice beside the calendar: "Today", "Last 7 days"… A function runs at click time. */
export interface DatePreset<V = string | DateRange> {
  label: string;
  value: V | (() => V);
}

interface DatePickerBaseProps {
  /** "field" (default): type or pick. "trigger": a compact button showing the date, for filter bars and toolbars. */
  variant?: DatePickerVariant;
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
  /** How the date is shown (Intl options). Field: { dateStyle: "medium" } ("Dec 21, 2026"). Trigger: "Dec 21", with the year only when it isn't this year. */
  format?: Intl.DateTimeFormatOptions;
  /** Trigger, single day: say "Today" / "Tomorrow" / "Yesterday" instead of the date. Defaults to true. */
  relative?: boolean;
  /** Height 40 / 52 / 64px, matching Input. Defaults to "medium". */
  size?: DatePickerSize;
  /** Empty text. The trigger defaults to "Pick a date" / "Pick dates". */
  placeholder?: string;
  /** Show ✕ in the field and Clear in the calendar's footer. Defaults to true. */
  clearable?: boolean;
  /** Single day: a Today button in the calendar's footer. Defaults to true. */
  showToday?: boolean;
  /** Which end of the field / trigger the calendar lines up with. Field defaults to "end", trigger to "start". */
  align?: "start" | "end";
  /** A typed date with no year: this year ("current", default) or the next time it comes round ("upcoming"). */
  typedYear?: "current" | "upcoming";
  /** Passed to the Calendar: ISO week numbers. */
  showWeekNumbers?: boolean;
  /** Passed to the Calendar: tiny content under each day number. */
  renderDay?: (date: string) => ReactNode;
  /** Passed to the Calendar: words added to a day's accessible name. */
  dayLabel?: (date: string) => string | undefined;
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
  /** One-click choices beside the calendar. */
  presets?: DatePreset<string>[];
}

interface DatePickerRangeProps {
  /** Pick a start and an end day. onChange fires once both are picked. */
  mode: "range";
  value?: DateRange | null;
  defaultValue?: DateRange | null;
  onChange?: (value: DateRange | null) => void;
  /** One-click ranges beside the calendar ("Last 7 days"). */
  presets?: DatePreset<DateRange>[];
  /** Shortest range in days, counting both ends. */
  minDays?: number;
  /** Longest range in days, counting both ends. */
  maxDays?: number;
  /** Let a range run across blocked days. Defaults to false. */
  allowBlockedInRange?: boolean;
}

export type DatePickerProps = DatePickerBaseProps & (DatePickerSingleProps | DatePickerRangeProps);

type Value = string | DateRange | null;

const PHONE = "(max-width: 640px)";
const MEDIUM: Intl.DateTimeFormatOptions = { dateStyle: "medium" };
const SHORT: Intl.DateTimeFormatOptions = { month: "short", day: "numeric" };
const SHORT_YEAR: Intl.DateTimeFormatOptions = { month: "short", day: "numeric", year: "numeric" };
const RANGE_SPLIT = /\s+(?:–|—|-|to)\s+|\s*[–—]\s*/i;

const same = (a: Value, b: Value) =>
  a === b || (a !== null && b !== null && typeof a === "object" && typeof b === "object" && a.start === b.start && a.end === b.end);

/** "Today" / "Tomorrow" / "Yesterday" in the locale, capitalised. */
function relativeDay(iso: string, locale: string | undefined): string | null {
  const diff = daysBetween(todayISO(), iso);
  if (Math.abs(diff) > 1) return null;
  const words = new Intl.RelativeTimeFormat(locale, { numeric: "auto" }).format(diff, "day");
  return words.charAt(0).toLocaleUpperCase(locale) + words.slice(1);
}

/**
 * DatePicker — a date field: type a date or open a Calendar in a Popover.
 * One day or a range. Values are "YYYY-MM-DD" strings; the field shows them
 * with Intl in the user's locale and reads typed dates the same way. The
 * "trigger" variant is a compact button that only opens the calendar.
 */
export function DatePicker(props: DatePickerProps) {
  const {
    variant = "field",
    mode = "single",
    min,
    max,
    isDateDisabled,
    months = 1,
    weekStartsOn,
    locale,
    format: formatProp,
    relative = true,
    size = "medium",
    placeholder: placeholderProp,
    clearable = true,
    showToday = true,
    align: alignProp,
    typedYear = "current",
    showWeekNumbers,
    renderDay,
    dayLabel,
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
  const rangeProps = range ? (props as DatePickerRangeProps) : null;
  const presets = (props.presets ?? []) as DatePreset[];
  const trigger = variant === "trigger";
  const align = alignProp ?? (trigger ? "start" : "end");
  const placeholder = placeholderProp ?? (trigger ? (range ? "Pick dates" : "Pick a date") : undefined);
  const field = useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);
  const labelId = `mui-date-picker-${useId().replace(/:/g, "")}-label`;
  // The field's Input reads FormGroup itself; the trigger button reads it here.
  const group = useFormGroupField(invalid, ariaDescribedBy);

  const [valueState, setValueState] = useState<Value>((props.defaultValue as Value) ?? null);
  const value: Value = props.value !== undefined ? (props.value as Value) : valueState;
  const setValue = (next: Value) => {
    if (props.value === undefined) setValueState(next);
    (props.onChange as ((value: Value) => void) | undefined)?.(next);
  };
  const single = !range && typeof value === "string" && parseISO(value) ? value : null;
  const span = range && value && typeof value === "object" && parseISO(value.start) && parseISO(value.end) ? (value as Required<DateRange>) : null;
  const hasValue = Boolean(single ?? span);

  // The trigger is short ("Dec 21 – 28") and adds the year only when it isn't this year.
  const thisYear = String(new Date().getFullYear());
  const picked = [single, span?.start, span?.end].filter(Boolean) as string[];
  const format = formatProp ?? (trigger ? (picked.every((iso) => iso.startsWith(thisYear)) ? SHORT : SHORT_YEAR) : MEDIUM);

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
      const iso = parseTyped(text, locale, undefined, typedYear);
      if (iso && allowed(iso)) setValue(iso);
      else setText(shown);
      return;
    }
    // "Dec 21 – 28, 2026" and "Dec 28 – Jan 4": the side without a year
    // borrows it from the other, rolling over the new year when needed.
    const [a = "", b] = text.split(RANGE_SPLIT);
    const year = /\d{4}/;
    let start = parseTyped(a, locale, undefined, typedYear);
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
  const today = todayISO();
  const todayWord = relativeDay(today, locale) ?? "Today";
  const triggerText = trigger && relative && single ? (relativeDay(single, locale) ?? shown) : shown;
  const classes = [
    "mui-date-picker",
    `mui-date-picker--${size}`,
    trigger && "mui-date-picker--trigger",
    !trigger && clearable && hasValue && "mui-date-picker--clearable",
    disabled && "mui-date-picker--disabled",
    trigger && group.invalid && "mui-date-picker--invalid",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const calendarProps = {
    autoFocus: true,
    min,
    max,
    isDateDisabled,
    months: phone ? 1 : months,
    weekStartsOn,
    locale,
    showWeekNumbers,
    renderDay,
    dayLabel,
  };

  const content = ({ close }: { close: () => void }) => {
    const choose = (next: Value) => {
      setValue(next);
      close();
    };
    const calendar = rangeProps ? (
      <Calendar
        {...calendarProps}
        mode="range"
        defaultValue={span}
        minDays={rangeProps.minDays}
        maxDays={rangeProps.maxDays}
        allowBlockedInRange={rangeProps.allowBlockedInRange}
        onChange={(next) => next?.end && choose(next)}
      />
    ) : (
      <Calendar {...calendarProps} defaultValue={single} onChange={(next) => choose(next)} />
    );
    if (!presets.length) return calendar;
    return (
      <div className="mui-date-picker__layout">
        <div className="mui-date-picker__presets" role="group" aria-label="Presets">
          {presets.map((preset) => {
            const resolve = () => (typeof preset.value === "function" ? preset.value() : preset.value);
            const active = same(resolve(), value);
            return (
              <button
                key={preset.label}
                type="button"
                className={["mui-date-picker__preset", active && "mui-date-picker__preset--active"].filter(Boolean).join(" ")}
                aria-pressed={active}
                onClick={() => choose(resolve())}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
        {calendar}
      </div>
    );
  };

  const footer =
    (clearable && hasValue) || (showToday && !range && allowed(today))
      ? ({ close }: { close: () => void }) => (
          <>
            {clearable && hasValue && (
              <button
                type="button"
                className="mui-date-picker__footer-button"
                onClick={() => {
                  setValue(null);
                  close();
                }}
              >
                Clear
              </button>
            )}
            {showToday && !range && allowed(today) && (
              <button
                type="button"
                className="mui-date-picker__footer-button mui-date-picker__footer-button--today"
                onClick={() => {
                  setValue(today);
                  close();
                }}
              >
                {todayWord}
              </button>
            )}
          </>
        )
      : undefined;

  const popover = (child: ReactElement, anchor?: typeof field) => (
    <Popover
      open={open}
      onOpenChange={setOpen}
      anchor={anchor}
      align={align}
      width="auto"
      aria-label={range ? "Choose dates" : "Choose date"}
      className="mui-date-picker__popover"
      content={content}
      footer={footer}
    >
      {child}
    </Popover>
  );

  if (trigger) {
    // Its name is the label plus what it shows: "Due date, Dec 21".
    const label = ariaLabel ? `${ariaLabel}, ${triggerText || placeholder}` : undefined;
    return (
      <div className={classes}>
        {popover(
          <button
            type="button"
            id={id}
            className="mui-date-picker__trigger"
            disabled={disabled}
            aria-label={label}
            aria-labelledby={!ariaLabel && ariaLabelledBy ? `${ariaLabelledBy} ${labelId}` : undefined}
            aria-describedby={group.describedBy}
          >
            <CalendarIcon className="mui-date-picker__trigger-icon" />
            <span
              id={labelId}
              className={triggerText ? "mui-date-picker__trigger-label" : "mui-date-picker__trigger-label mui-date-picker__trigger-label--empty"}
            >
              {triggerText || placeholder}
            </span>
            <ChevronIcon className="mui-date-picker__trigger-chevron" size="0.75em" />
          </button>,
        )}
        {name && <input type="hidden" name={name} value={formValue} />}
      </div>
    );
  }

  return (
    <div ref={field} className={classes}>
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
      <div className="mui-date-picker__actions">
        {clearable && hasValue && !disabled && (
          <button
            type="button"
            className="mui-date-picker__button mui-date-picker__button--clear"
            aria-label={range ? "Clear dates" : "Clear date"}
            onClick={() => {
              setValue(null);
              setText("");
              field.current?.querySelector<HTMLInputElement>(".mui-input")?.focus();
            }}
          >
            <CloseIcon size="0.875em" />
          </button>
        )}
        {popover(
          <button type="button" className="mui-date-picker__button" aria-label={buttonLabel} disabled={disabled}>
            <CalendarIcon />
          </button>,
          field,
        )}
      </div>
      {name && <input type="hidden" name={name} value={formValue} />}
    </div>
  );
}
