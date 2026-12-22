import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent, ReactNode } from "react";
import { formatDuration, formatTime, formatTimeRange, fromMinutes, localeHour12, parseTypedTime, toMinutes } from "../../lib/time";
import { useFormGroupField } from "../FormGroup/FormGroup";
import { ChevronIcon } from "../icons/ChevronIcon";
import { ClockIcon } from "../icons/ClockIcon";
import { CloseIcon } from "../icons/CloseIcon";
import { Input } from "../Input/Input";
import { ClockPopover } from "./ClockPopover";
import { TimeList, optionId } from "./TimeList";
import type { TimeOption } from "./TimeList";
import "../DatePicker/date-picker.css";
import "./time-picker.css";

export type TimePickerSize = "small" | "medium" | "large";
export type TimePickerVariant = "field" | "trigger";
/** "list": rows every `step` minutes. "clock": an analog clock face in a popover. */
export type TimePickerPicker = "list" | "clock";

/** A picked span of time. `end` is null until it's set. */
export interface TimeRange {
  start: string;
  end: string | null;
}

interface TimePickerBaseProps {
  /** "field" (default): type or pick from a list. "trigger": a compact button that opens the list. */
  variant?: TimePickerVariant;
  /** What opens to pick: a list of times ("list", default) or a clock face ("clock"). */
  picker?: TimePickerPicker;
  /** Earliest time in the list and allowed when typed, "HH:mm". Defaults to "00:00". */
  min?: string;
  /** Latest time, "HH:mm". Defaults to "23:59". */
  max?: string;
  /** Minutes between rows in the list. Typing can still land between them. Defaults to 30. */
  step?: number;
  /** Return true to block a time (lunch, booked slots). Blocked rows show but can't be picked or typed. */
  isTimeDisabled?: (time: string) => boolean;
  /** 12-hour (2:30 PM) or 24-hour (14:30). Defaults to the locale's. */
  hour12?: boolean;
  /** BCP 47 locale for display and AM / PM words. Defaults to the browser's. */
  locale?: string;
  /** Height 40 / 52 / 64px, matching Input. Defaults to "medium". */
  size?: TimePickerSize;
  /** Empty text. The trigger defaults to "Pick a time" / "Pick times". */
  placeholder?: string;
  /** Show ✕ (field) or a Clear row (trigger) when there's a value. Defaults to true. */
  clearable?: boolean;
  /** Which end of the field the list lines up with. Defaults to "start". */
  align?: "start" | "end";
  invalid?: boolean;
  disabled?: boolean;
  /** Form field name: posts "HH:mm", or "start/end" for a range. */
  name?: string;
  id?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  className?: string;
}

interface TimePickerSingleProps {
  mode?: "single";
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string | null) => void;
}

interface TimePickerRangeProps {
  /** A start and an end on the same day. The end list shows durations. */
  mode: "range";
  value?: TimeRange | null;
  defaultValue?: TimeRange | null;
  onChange?: (value: TimeRange | null) => void;
  /** End rows show "(30 min)" after the time. Defaults to true. */
  showDuration?: boolean;
}

export type TimePickerProps = TimePickerBaseProps & (TimePickerSingleProps | TimePickerRangeProps);

type Value = string | TimeRange | null;

interface Rules {
  min: number;
  max: number;
  step: number;
  isTimeDisabled?: (time: string) => boolean;
}

const allowed = (time: string, rules: Rules) => {
  const m = toMinutes(time);
  return m !== null && m >= rules.min && m <= rules.max && !rules.isTimeDisabled?.(time);
};

/** The clock keeps to the list's grid: every `step` from min. */
const onGrid = (time: string, rules: Rules) => allowed(time, rules) && (toMinutes(time)! - rules.min) % rules.step === 0;

/** Rows from `from` to max every `step`; with `after`, rows strictly after it with durations. */
function buildOptions(rules: Rules, locale: string | undefined, hour12: boolean | undefined, after?: number, durations = true): TimeOption[] {
  const out: TimeOption[] = [];
  const startAt = after === undefined ? rules.min : after + rules.step;
  // Start on the step grid that runs from min (so 9:15 with step 30 lists 9:15, 9:45…).
  const first = after === undefined ? rules.min : startAt;
  for (let m = first; m <= rules.max; m += rules.step) {
    const value = fromMinutes(m);
    out.push({
      value,
      label: formatTime(value, locale, hour12),
      hint: after !== undefined && durations ? formatDuration(m - after, locale) : undefined,
      disabled: Boolean(rules.isTimeDisabled?.(value)),
    });
  }
  return out;
}

const nearest = (options: TimeOption[], minutes: number) => {
  let best = -1;
  let gap = Infinity;
  options.forEach((option, index) => {
    if (option.disabled) return;
    const d = Math.abs(toMinutes(option.value)! - minutes);
    if (d < gap) [best, gap] = [index, d];
  });
  return best;
};

const nowMinutes = () => {
  const now = new Date();
  return now.getHours() * 60 + now.getMinutes();
};

const move = (options: TimeOption[], from: number, delta: number) => {
  let i = from;
  for (let n = 0; n < options.length; n++) {
    i = Math.min(Math.max(i + delta, 0), options.length - 1);
    if (!options[i]?.disabled) return i;
    if (i === 0 || i === options.length - 1) break;
  }
  return from;
};

// ---------------------------------------------------------------------------
// One typeable field with its list (a single picker, or one half of a range).

interface TimeFieldProps {
  value: string | null;
  onCommit: (value: string | null) => void;
  options: TimeOption[];
  rules: Rules;
  locale?: string;
  hour12?: boolean;
  size: TimePickerSize;
  align: "start" | "end";
  placeholder?: string;
  clearable: boolean;
  invalid: boolean;
  disabled: boolean;
  id?: string;
  label?: string;
  labelledBy?: string;
  describedBy?: string;
  listLabel: string;
  picker: TimePickerPicker;
  clockHour12: boolean;
  /** An end field: the clock only allows times after this start, and shows the length. */
  after?: string | null;
}

function TimeField({
  value,
  onCommit,
  options,
  rules,
  locale,
  hour12,
  size,
  align,
  placeholder,
  clearable,
  invalid,
  disabled,
  id,
  label,
  labelledBy,
  describedBy,
  listLabel,
  picker,
  clockHour12,
  after,
}: TimeFieldProps) {
  const listId = `mui-time-list-${useId().replace(/:/g, "")}`;
  const clock = picker === "clock";
  const [clockOpen, setClockOpen] = useState(false);
  const field = useRef<HTMLDivElement | null>(null);
  const shown = value ? formatTime(value, locale, hour12) : "";
  const [text, setText] = useState(shown);
  const [editing, setEditing] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  useEffect(() => {
    if (!editing) setText(shown);
  }, [shown, editing]);

  const openList = () => {
    if (disabled || clock) return;
    const selected = options.findIndex((o) => o.value === value);
    setActive(selected >= 0 ? selected : nearest(options, toMinutes(value) ?? nowMinutes()));
    setOpen(true);
  };

  const commitText = () => {
    setEditing(false);
    if (text === shown) return true;
    if (!text.trim()) {
      onCommit(null);
      return true;
    }
    const parsed = parseTypedTime(text, locale);
    if (parsed && allowed(parsed, rules)) {
      onCommit(parsed);
      return true;
    }
    setText(shown);
    return false;
  };

  const pick = (option: TimeOption) => {
    setEditing(false);
    setOpen(false);
    onCommit(option.value);
    setText(option.label);
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    switch (event.key) {
      case "ArrowDown":
      case "ArrowUp": {
        if (clock) {
          if (event.key === "ArrowDown" && event.altKey) {
            event.preventDefault();
            commitText();
            setClockOpen(true);
          }
          return;
        }
        event.preventDefault();
        if (!open) return openList();
        setActive((a) => move(options, a < 0 ? (event.key === "ArrowDown" ? -1 : options.length) : a, event.key === "ArrowDown" ? 1 : -1));
        return;
      }
      case "Home":
      case "End":
        if (!open) return;
        event.preventDefault();
        setActive(move(options, event.key === "Home" ? -1 : options.length, event.key === "Home" ? 1 : -1));
        return;
      case "Enter": {
        const edited = text !== shown;
        if (open && !edited && active >= 0 && !options[active].disabled) {
          event.preventDefault();
          pick(options[active]);
          return;
        }
        if (edited) {
          event.preventDefault();
          commitText();
          setOpen(false);
        }
        return;
      }
      case "Escape":
        if (open) {
          event.preventDefault();
          event.stopPropagation();
          setOpen(false);
        } else if (text !== shown) {
          setText(shown);
          setEditing(false);
        }
        return;
      case "Tab":
        setOpen(false);
        return;
    }
  };

  const onType = (next: string) => {
    setEditing(true);
    setText(next);
    if (!open) openList();
    const parsed = parseTypedTime(next, locale);
    if (parsed) setActive(nearest(options, toMinutes(parsed)!));
  };

  const hasValue = Boolean(value);
  const activeId = open && active >= 0 ? optionId(listId, active) : undefined;

  return (
    <div
      ref={field}
      className={[
        "mui-date-picker",
        `mui-date-picker--${size}`,
        "mui-time-picker__field",
        clearable && hasValue && !disabled && "mui-date-picker--clearable",
      ]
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
        role={clock ? undefined : "combobox"}
        aria-expanded={clock ? undefined : open}
        aria-controls={open ? listId : undefined}
        aria-autocomplete={clock ? undefined : "list"}
        aria-activedescendant={activeId}
        aria-label={label}
        aria-labelledby={labelledBy}
        aria-describedby={describedBy}
        onClick={() => (open ? setOpen(false) : openList())}
        onChange={(event) => onType(event.target.value)}
        onBlur={() => {
          commitText();
          setOpen(false);
        }}
        onKeyDown={onKeyDown}
      />
      <div className="mui-date-picker__actions">
        {clearable && hasValue && !disabled && (
          <button
            type="button"
            tabIndex={-1}
            className="mui-date-picker__button mui-date-picker__button--clear"
            aria-label={`Clear ${label ?? "time"}`}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => {
              onCommit(null);
              setText("");
              field.current?.querySelector<HTMLInputElement>(".mui-input")?.focus();
            }}
          >
            <CloseIcon size="0.875em" />
          </button>
        )}
        {clock ? (
          <ClockPopover
            open={clockOpen}
            onOpenChange={setClockOpen}
            value={value}
            onSet={(next) => {
              onCommit(next);
              setEditing(false);
            }}
            allowed={(t) => onGrid(t, rules) && (!after || toMinutes(t)! > toMinutes(after)!)}
            from={after}
            hour12={clockHour12}
            step={rules.step}
            locale={locale}
            anchor={field}
            align="end"
            label={`Choose ${label ?? "time"}`}
          >
            <button
              type="button"
              className="mui-date-picker__button"
              aria-label={`Choose ${label ?? "time"}${shown ? `, ${shown}` : ""}`}
              disabled={disabled}
            >
              <ClockIcon />
            </button>
          </ClockPopover>
        ) : (
          <span className="mui-date-picker__button mui-time-picker__icon" aria-hidden="true">
            <ClockIcon />
          </span>
        )}
      </div>
      <TimeList
        id={listId}
        open={open}
        options={options}
        active={active}
        selected={value}
        anchor={field}
        align={align}
        size={size}
        aria-label={listLabel}
        onPick={pick}
        onActive={setActive}
        onClose={() => setOpen(false)}
      />
    </div>
  );
}

// ---------------------------------------------------------------------------

/**
 * TimePicker — a time field: type a time ("2:30 pm", "1430") or pick from a
 * list every `step` minutes. One time or a start–end range on the same day,
 * where the end list shows durations and moving the start keeps the length.
 * Values are "HH:mm" (24-hour); the field shows them in the user's locale.
 */
export function TimePicker(props: TimePickerProps) {
  const {
    variant = "field",
    mode = "single",
    min = "00:00",
    max = "23:59",
    step = 30,
    isTimeDisabled,
    hour12,
    locale,
    size = "medium",
    placeholder: placeholderProp,
    clearable = true,
    align = "start",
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
  const showDuration = range ? ((props as TimePickerRangeProps).showDuration ?? true) : false;
  const trigger = variant === "trigger";
  const picker = props.picker ?? "list";
  const clockHour12 = hour12 ?? localeHour12(locale);
  const group = useFormGroupField(invalid, ariaDescribedBy);
  const rules: Rules = useMemo(
    () => ({ min: toMinutes(min) ?? 0, max: toMinutes(max) ?? 1439, step: Math.max(1, step), isTimeDisabled }),
    [min, max, step, isTimeDisabled],
  );

  const [valueState, setValueState] = useState<Value>((props.defaultValue as Value) ?? null);
  const value: Value = props.value !== undefined ? (props.value as Value) : valueState;
  const setValue = (next: Value) => {
    if (props.value === undefined) setValueState(next);
    (props.onChange as ((value: Value) => void) | undefined)?.(next);
  };
  const single = !range && typeof value === "string" && toMinutes(value) !== null ? value : null;
  const span = range && value && typeof value === "object" && toMinutes(value.start) !== null ? value : null;
  const start = span?.start ?? null;
  const end = span?.end && toMinutes(span.end) !== null ? span.end : null;

  const startOptions = useMemo(() => buildOptions(rules, locale, hour12), [rules, locale, hour12]);
  const endOptions = useMemo(
    () => (start ? buildOptions(rules, locale, hour12, toMinutes(start)!, showDuration) : startOptions),
    [rules, locale, hour12, start, showDuration, startOptions],
  );

  /** A new start keeps the old length when it can; otherwise the end clears if it's no longer after the start. */
  const setStart = (next: string | null) => {
    if (!next) return setValue(null);
    const s = toMinutes(next)!;
    if (start && end) {
      const kept = s + (toMinutes(end)! - toMinutes(start)!);
      const shifted = fromMinutes(kept);
      if (kept <= rules.max && allowed(shifted, rules)) return setValue({ start: next, end: shifted });
    }
    setValue({ start: next, end: end && toMinutes(end)! > s ? end : null });
  };
  const setEnd = (next: string | null) => {
    if (!start) return next ? setValue({ start: next, end: null }) : undefined;
    if (next && toMinutes(next)! <= toMinutes(start)!) return setValue({ start, end: null });
    setValue({ start, end: next });
  };

  const formValue = single ?? (start && end ? `${start}/${end}` : "");
  const hidden = name ? <input type="hidden" name={name} value={formValue} /> : null;

  if (trigger) {
    return (
      <TimeTrigger
        {...{ range, single, start, end, setValue, startOptions, locale, hour12, size, align, clearable, disabled, id, className, picker, clockHour12 }}
        endsFor={(from) => buildOptions(rules, locale, hour12, toMinutes(from)!, showDuration)}
        isAllowed={(t) => onGrid(t, rules)}
        step={rules.step}
        placeholder={placeholderProp ?? (range ? "Pick times" : "Pick a time")}
        label={ariaLabel}
        labelledBy={ariaLabelledBy}
        describedBy={group.describedBy}
        invalid={group.invalid}
        hidden={hidden}
      />
    );
  }

  const common = { rules, locale, hour12, size, align, clearable, invalid, disabled, picker, clockHour12 };
  return (
    <div className={["mui-time-picker", range && "mui-time-picker--range", className].filter(Boolean).join(" ")}>
      {range ? (
        <>
          <TimeField
            {...common}
            value={start}
            onCommit={setStart}
            options={startOptions}
            id={id}
            placeholder={placeholderProp ?? "Start"}
            label={`${ariaLabel ?? "Time"}, start`}
            labelledBy={ariaLabel ? undefined : ariaLabelledBy}
            describedBy={ariaDescribedBy}
            listLabel="Start times"
          />
          <span className="mui-time-picker__dash" aria-hidden="true">
            –
          </span>
          <TimeField
            {...common}
            value={end}
            onCommit={setEnd}
            options={endOptions}
            after={start}
            placeholder="End"
            label={`${ariaLabel ?? "Time"}, end`}
            describedBy={ariaDescribedBy}
            listLabel="End times"
          />
        </>
      ) : (
        <TimeField
          {...common}
          value={single}
          onCommit={(next) => setValue(next)}
          options={startOptions}
          id={id}
          placeholder={placeholderProp}
          label={ariaLabel}
          labelledBy={ariaLabelledBy}
          describedBy={ariaDescribedBy}
          listLabel="Times"
        />
      )}
      {hidden}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Trigger: a compact button; the list takes focus. A range picks the start,
// then the list turns into end times.

interface TimeTriggerProps {
  range: boolean;
  single: string | null;
  start: string | null;
  end: string | null;
  setValue: (value: Value) => void;
  startOptions: TimeOption[];
  /** End rows after a given start. */
  endsFor: (start: string) => TimeOption[];
  locale?: string;
  hour12?: boolean;
  size: TimePickerSize;
  align: "start" | "end";
  clearable: boolean;
  disabled: boolean;
  id?: string;
  className: string;
  placeholder: string;
  label?: string;
  labelledBy?: string;
  describedBy?: string;
  invalid: boolean;
  hidden: ReactNode;
  picker: TimePickerPicker;
  clockHour12: boolean;
  isAllowed: (time: string) => boolean;
  step: number;
}

function TimeTrigger({
  range,
  single,
  start,
  end,
  setValue,
  startOptions,
  endsFor,
  locale,
  hour12,
  size,
  align,
  clearable,
  disabled,
  id,
  className,
  placeholder,
  label,
  labelledBy,
  describedBy,
  invalid,
  hidden,
  picker,
  clockHour12,
  isAllowed,
  step,
}: TimeTriggerProps) {
  const uid = useId().replace(/:/g, "");
  const [clockOpen, setClockOpen] = useState(false);
  const listId = `mui-time-list-${uid}`;
  const labelId = `mui-time-trigger-${uid}-label`;
  const button = useRef<HTMLButtonElement | null>(null);
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState<"start" | "end">("start");
  const [active, setActive] = useState(-1);
  // A range's start lives here until its end is picked.
  const [draft, setDraft] = useState<string | null>(null);

  const options = range && phase === "end" && draft ? endsFor(draft) : startOptions;
  const selected = range ? (phase === "start" ? start : end) : single;
  const shown = range
    ? start && end
      ? formatTimeRange(start, end, locale, hour12)
      : ""
    : single
      ? formatTime(single, locale, hour12)
      : "";
  const hasValue = Boolean(shown);
  const clearRow: TimeOption = { value: "__clear", label: "Clear" };
  const rows = clearable && hasValue && phase === "start" ? [...options, clearRow] : options;

  const openAt = (nextPhase: "start" | "end", list: TimeOption[], current: string | null) => {
    setPhase(nextPhase);
    const i = list.findIndex((o) => o.value === current);
    setActive(i >= 0 ? i : nearest(list, toMinutes(current) ?? nowMinutes()));
    setOpen(true);
  };

  const close = (focusButton = true) => {
    setOpen(false);
    setDraft(null);
    setPhase("start");
    if (focusButton) button.current?.focus();
  };

  const pick = (option: TimeOption) => {
    if (option.value === "__clear") {
      setValue(null);
      return close();
    }
    if (!range) {
      setValue(option.value);
      return close();
    }
    if (phase === "start") {
      // Next, the end list, highlighting the old length from the new start.
      setDraft(option.value);
      const keep = start && end ? toMinutes(option.value)! + (toMinutes(end)! - toMinutes(start)!) : null;
      openAt("end", endsFor(option.value), keep !== null ? fromMinutes(keep) : null);
      return;
    }
    setValue({ start: draft!, end: option.value });
    close();
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLUListElement>) => {
    const keys: Record<string, () => void> = {
      ArrowDown: () => setActive((a) => move(rows, a, 1)),
      ArrowUp: () => setActive((a) => move(rows, a, -1)),
      Home: () => setActive(move(rows, -1, 1)),
      End: () => setActive(move(rows, rows.length, -1)),
      Enter: () => active >= 0 && !rows[active].disabled && pick(rows[active]),
      " ": () => active >= 0 && !rows[active].disabled && pick(rows[active]),
      Escape: () => close(),
    };
    if (event.key === "Tab") return close(false);
    const run = keys[event.key];
    if (!run) return;
    event.preventDefault();
    event.stopPropagation();
    run();
  };

  const wrapper = useRef<HTMLDivElement | null>(null);
  const name = label ? `${label}, ${shown || placeholder}` : undefined;
  const classes = [
    "mui-date-picker",
    "mui-date-picker--trigger",
    `mui-date-picker--${size}`,
    "mui-time-picker",
    disabled && "mui-date-picker--disabled",
    invalid && "mui-date-picker--invalid",
    className,
  ]
    .filter(Boolean)
    .join(" ");
  const face = (
    <>
      <ClockIcon className="mui-date-picker__trigger-icon" />
      <span id={labelId} className={shown ? "mui-date-picker__trigger-label" : "mui-date-picker__trigger-label mui-date-picker__trigger-label--empty"}>
        {shown || placeholder}
      </span>
      <ChevronIcon className="mui-date-picker__trigger-chevron" size="0.75em" />
    </>
  );

  if (picker === "clock") {
    return (
      <div ref={wrapper} className={classes}>
        <ClockPopover
          open={clockOpen}
          onOpenChange={setClockOpen}
          value={range ? start : single}
          end={end}
          range={range}
          onSet={(s, e) => setValue(range ? { start: s, end: e } : s)}
          onClear={clearable && hasValue ? () => setValue(null) : undefined}
          allowed={isAllowed}
          hour12={clockHour12}
          step={step}
          locale={locale}
          align={align}
          label={range ? "Choose times" : "Choose time"}
        >
          <button
            type="button"
            id={id}
            className="mui-date-picker__trigger"
            disabled={disabled}
            aria-label={name}
            aria-labelledby={!label && labelledBy ? `${labelledBy} ${labelId}` : undefined}
            aria-describedby={describedBy}
          >
            {face}
          </button>
        </ClockPopover>
        {hidden}
      </div>
    );
  }

  return (
    <div ref={wrapper} className={classes}>
      <button
        ref={button}
        type="button"
        id={id}
        className="mui-date-picker__trigger"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-label={name}
        aria-labelledby={!label && labelledBy ? `${labelledBy} ${labelId}` : undefined}
        aria-describedby={describedBy}
        onClick={() => (open ? close(false) : openAt("start", startOptions, range ? start : single))}
        onKeyDown={(event) => {
          if ((event.key === "ArrowDown" || event.key === "ArrowUp") && !open) {
            event.preventDefault();
            openAt("start", startOptions, range ? start : single);
          }
        }}
      >
        {face}
      </button>
      <TimeList
        id={listId}
        open={open}
        options={rows}
        active={active}
        selected={selected}
        anchor={wrapper}
        align={align}
        size={size}
        heading={range ? (phase === "start" ? "Start" : "End") : undefined}
        aria-label={range ? (phase === "start" ? "Start time" : "End time") : "Time"}
        focusable
        onPick={pick}
        onActive={setActive}
        onKeyDown={onKeyDown}
        onClose={() => close(false)}
      />
      {hidden}
    </div>
  );
}
