import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent, ReactNode } from "react";
import {
  addDays,
  addMonths,
  clampISO,
  dayNumber,
  daysBetween,
  endOfMonth,
  formatISO,
  isoWeek,
  localeWeekStart,
  parseISO,
  startOfMonth,
  today as todayISO,
  weekday,
} from "../../lib/date";
import { ChevronIcon } from "../icons/ChevronIcon";
import { PeriodGrid } from "./PeriodGrid";
import "./calendar.css";

export type CalendarSize = "small" | "medium";
export type CalendarMode = "single" | "range";

/** A picked range. `end` is null while only the start has been picked. */
export interface DateRange {
  start: string;
  end: string | null;
}

interface CalendarBaseProps {
  /** Earliest pickable date, "YYYY-MM-DD". Also stops paging before its month. */
  min?: string;
  /** Latest pickable date, "YYYY-MM-DD". Also stops paging past its month. */
  max?: string;
  /** Return true to block a date (weekends, booked days…). It stays focusable but can't be picked. */
  isDateDisabled?: (date: string) => boolean;
  /** Controlled visible month, "YYYY-MM" (the first one when `months` is 2). */
  month?: string;
  /** Initial visible month when uncontrolled. Defaults to the selection's month, else today's. */
  defaultMonth?: string;
  onMonthChange?: (month: string) => void;
  /** Months shown side by side. 2 suits ranges. Defaults to 1. */
  months?: 1 | 2;
  /** First column, 0 = Sunday … 6 = Saturday. Defaults to the locale's. */
  weekStartsOn?: number;
  /** BCP 47 locale for month and weekday names. Defaults to the browser's. */
  locale?: string;
  /** Cell size: 32px (small) or 40px (medium). Defaults to "medium". */
  size?: CalendarSize;
  /** Fill the first and last weeks with the neighbouring months' days. Defaults to true with one month, false with two. */
  showOutsideDays?: boolean;
  /** Form field name: posts "YYYY-MM-DD", or "start/end" for a range. */
  name?: string;
  /** Move focus to the active day on mount (set by DatePicker). */
  autoFocus?: boolean;
  /** Add an ISO week-number column (weeks start Monday in ISO, whatever the first column). */
  showWeekNumbers?: boolean;
  /** Extra content under a day's number: a dot, a count, a price. Keep it tiny. */
  renderDay?: (date: string) => ReactNode;
  /** Words added to a day's accessible name ("3 events"), to match what renderDay shows. */
  dayLabel?: (date: string) => string | undefined;
  /** Range: shortest pick, in days counting both ends (2 = at least one night). */
  minDays?: number;
  /** Range: longest pick, in days counting both ends. */
  maxDays?: number;
  /** Range: let a span run across blocked days. Defaults to false: the far end stops at the first blocked day. */
  allowBlockedInRange?: boolean;
  /** Accessible name for the whole calendar. */
  "aria-label"?: string;
  className?: string;
}

interface CalendarSingleProps {
  /** Pick one day (the default). */
  mode?: "single";
  /** Controlled value, "YYYY-MM-DD" or null. */
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string | null) => void;
}

interface CalendarRangeProps {
  /** Pick a start and an end day. */
  mode: "range";
  /** Controlled value: { start, end } (end null mid-pick) or null. */
  value?: DateRange | null;
  defaultValue?: DateRange | null;
  onChange?: (value: DateRange | null) => void;
}

export type CalendarProps = CalendarBaseProps & (CalendarSingleProps | CalendarRangeProps);

type Value = string | DateRange | null;

const monthOf = (iso: string) => iso.slice(0, 7);
const firstOf = (month: string) => `${month}-01`;
const SUNDAY = "2026-01-04";
/** How far to look for a blocked day when bounding a range (a year either way). */
const SCAN = 366;
const monthsBetween = (from: string, to: string) =>
  Number(to.slice(0, 4)) * 12 + Number(to.slice(5, 7)) - (Number(from.slice(0, 4)) * 12 + Number(from.slice(5, 7)));

/**
 * Calendar — a month grid for picking a day or a range, inline on the page
 * or inside DatePicker's popover. Dates are "YYYY-MM-DD" strings (no time,
 * no zone shifts); names and the week start come from Intl. WAI-ARIA grid:
 * one day is tabbable; arrows, Home / End and Page Up / Down move it.
 */
export function Calendar(props: CalendarProps) {
  const {
    mode = "single",
    min,
    max,
    isDateDisabled,
    month: monthProp,
    defaultMonth,
    onMonthChange,
    months = 1,
    weekStartsOn: weekStartProp,
    locale,
    size = "medium",
    showOutsideDays = months === 1,
    name,
    autoFocus = false,
    showWeekNumbers = false,
    renderDay,
    dayLabel,
    minDays,
    maxDays,
    allowBlockedInRange = false,
    "aria-label": ariaLabel,
    className = "",
  } = props;
  const range = mode === "range";
  const id = `mui-calendar-${useId().replace(/:/g, "")}`;
  const root = useRef<HTMLDivElement | null>(null);

  // ---- value ----
  const [valueState, setValueState] = useState<Value>((props.defaultValue as Value) ?? null);
  const value: Value = props.value !== undefined ? (props.value as Value) : valueState;
  const setValue = (next: Value) => {
    if (props.value === undefined) setValueState(next);
    (props.onChange as ((value: Value) => void) | undefined)?.(next);
  };
  const single = !range && typeof value === "string" && parseISO(value) ? value : null;
  const rangeValue = range && value && typeof value === "object" && parseISO(value.start) ? value : null;
  const anchor = rangeValue && !rangeValue.end ? rangeValue.start : null;

  // ---- visible month + roving focus ----
  const today = todayISO();
  const initialFocus = clampISO(single ?? rangeValue?.start ?? today, min, max);
  // With two months, open on the pair that ends at max's month rather than
  // showing a month that's all out of range.
  const [monthState, setMonthState] = useState(() => {
    if (defaultMonth) return defaultMonth;
    const start = monthOf(initialFocus);
    if (months > 1 && max) {
      const latest = monthOf(addMonths(startOfMonth(max), -(months - 1)));
      if (start > latest) return min && latest < monthOf(min) ? start : latest;
    }
    return start;
  });
  const month = monthProp ?? monthState;
  const setMonth = (next: string) => {
    if (next === month) return;
    if (monthProp === undefined) setMonthState(next);
    onMonthChange?.(next);
  };
  const first = firstOf(month);
  const last = endOfMonth(addMonths(first, months - 1));
  const [focusState, setFocusState] = useState(initialFocus);
  // Keep the tabbable day inside the visible months: paging carries it to the
  // same day of the first visible month.
  const focused =
    focusState >= first && focusState <= last
      ? focusState
      : clampISO(clampISO(addMonths(focusState, monthsBetween(monthOf(focusState), month)), min, max), first, last);
  const [hover, setHover] = useState<string | null>(null);
  const moveFocus = useRef(false);

  const weekStart = weekStartProp ?? localeWeekStart(locale);
  const blocked = (iso: string) => (min !== undefined && iso < min) || (max !== undefined && iso > max) || Boolean(isDateDisabled?.(iso));

  // While a range is half-picked, the far end has to respect minDays /
  // maxDays and (unless allowed) stop short of the nearest blocked day.
  const reach = useMemo(() => {
    if (!anchor) return null;
    const limit = maxDays ? maxDays - 1 : SCAN;
    let lo = addDays(anchor, -limit);
    let hi = addDays(anchor, limit);
    if (!allowBlockedInRange) {
      for (let i = 1; i <= limit; i++) {
        if (blocked(addDays(anchor, i))) {
          hi = addDays(anchor, i - 1);
          break;
        }
      }
      for (let i = 1; i <= limit; i++) {
        if (blocked(addDays(anchor, -i))) {
          lo = addDays(anchor, -(i - 1));
          break;
        }
      }
    }
    return { lo, hi, near: minDays && minDays > 1 ? minDays - 1 : 0 };
    // `blocked` closes over min / max / isDateDisabled.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [anchor, maxDays, minDays, allowBlockedInRange, min, max, isDateDisabled]);
  const outOfReach = (iso: string) => {
    if (!reach || !anchor) return false;
    if (iso < reach.lo || iso > reach.hi) return true;
    const gap = Math.abs(daysBetween(anchor, iso));
    return reach.near > 0 && gap < reach.near && iso !== anchor;
  };
  const disabled = (iso: string) => blocked(iso) || outOfReach(iso);

  // Month / year jump: the title opens a 3 × 4 grid of months, then years.
  const [view, setView] = useState<"days" | "months" | "years">("days");
  const [viewYear, setViewYear] = useState(Number(month.slice(0, 4)));

  const go = (iso: string) => {
    const target = clampISO(iso, min, max);
    if (target < first) setMonth(monthOf(target));
    else if (target > last) setMonth(monthOf(addMonths(startOfMonth(target), -(months - 1))));
    setFocusState(target);
    moveFocus.current = true;
  };

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    root.current?.querySelector<HTMLElement>(`[data-date="${focused}"]:not([data-outside])`)?.focus();
  });

  const pick = (iso: string) => {
    if (disabled(iso)) return;
    setFocusState(iso);
    if (iso < first || iso > last) go(iso);
    if (!range) {
      setValue(iso);
      return;
    }
    if (!anchor) setValue({ start: iso, end: null });
    else setValue(iso < anchor ? { start: iso, end: anchor } : { start: anchor, end: iso });
    setHover(null);
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    const from = event.currentTarget.dataset.date!;
    const offset = (weekday(from) - weekStart + 7) % 7;
    const moves: Record<string, () => string> = {
      ArrowLeft: () => addDays(from, -1),
      ArrowRight: () => addDays(from, 1),
      ArrowUp: () => addDays(from, -7),
      ArrowDown: () => addDays(from, 7),
      Home: () => addDays(from, -offset),
      End: () => addDays(from, 6 - offset),
      PageUp: () => addMonths(from, event.shiftKey ? -12 : -1),
      PageDown: () => addMonths(from, event.shiftKey ? 12 : 1),
    };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    const target = move();
    go(target);
    if (anchor) setHover(clampISO(target, min, max));
  };

  // ---- what to draw ----
  const preview = anchor ? (hover ?? null) : null;
  const span =
    rangeValue?.end != null
      ? { start: rangeValue.start, end: rangeValue.end }
      : anchor && preview
        ? preview < anchor
          ? { start: preview, end: anchor }
          : { start: anchor, end: preview }
        : anchor
          ? { start: anchor, end: anchor }
          : null;

  const labels = useMemo(() => {
    const short = Array.from({ length: 7 }, (_, i) => addDays(SUNDAY, (weekStart + i) % 7));
    return short.map((iso) => ({
      short: formatISO(iso, locale, { weekday: size === "small" ? "narrow" : "short" }),
      long: formatISO(iso, locale, { weekday: "long" }),
    }));
  }, [locale, weekStart, size]);

  const canPrev = !min || addDays(first, -1) >= min;
  const canNext = !max || addDays(last, 1) <= max;
  const formValue = !range ? single : rangeValue?.end ? `${rangeValue.start}/${rangeValue.end}` : null;

  const renderMonth = (index: number) => {
    const monthFirst = addMonths(first, index);
    const title = formatISO(monthFirst, locale, { month: "long", year: "numeric" });
    const monthLast = endOfMonth(monthFirst);
    const gridStart = addDays(monthFirst, -((weekday(monthFirst) - weekStart + 7) % 7));
    const titleId = `${id}-title-${index}`;
    const weeks = Array.from({ length: 6 }, (_, w) => Array.from({ length: 7 }, (_, d) => addDays(gridStart, w * 7 + d)));

    return (
      <div className="mui-calendar__month" key={monthFirst}>
        <div className="mui-calendar__header">
          {index === 0 ? (
            <button
              type="button"
              className="mui-calendar__nav"
              aria-label="Previous month"
              disabled={!canPrev}
              onClick={() => setMonth(monthOf(addMonths(first, -1)))}
            >
              <ChevronIcon size="0.875em" />
            </button>
          ) : (
            <span className="mui-calendar__nav-spacer" aria-hidden="true" />
          )}
          {index === 0 ? (
            <button
              type="button"
              className="mui-calendar__title mui-calendar__title--button"
              id={titleId}
              aria-live="polite"
              aria-label={`${title}, choose a month`}
              onClick={() => {
                setViewYear(Number(month.slice(0, 4)));
                setView("months");
              }}
            >
              {title}
            </button>
          ) : (
            <div className="mui-calendar__title" id={titleId} aria-live="polite">
              {title}
            </div>
          )}
          {index === months - 1 ? (
            <button
              type="button"
              className="mui-calendar__nav mui-calendar__nav--next"
              aria-label="Next month"
              disabled={!canNext}
              onClick={() => setMonth(monthOf(addMonths(first, 1)))}
            >
              <ChevronIcon size="0.875em" />
            </button>
          ) : (
            <span className="mui-calendar__nav-spacer" aria-hidden="true" />
          )}
        </div>
        <table className="mui-calendar__grid" role="grid" aria-labelledby={titleId} aria-multiselectable={range || undefined}>
          <thead>
            <tr>
              {showWeekNumbers && (
                <th scope="col" className="mui-calendar__weekday mui-calendar__weekday--week">
                  <abbr title="Week">{size === "small" ? "#" : "Wk"}</abbr>
                </th>
              )}
              {labels.map((label) => (
                <th key={label.long} scope="col" className="mui-calendar__weekday">
                  <abbr title={label.long}>{label.short}</abbr>
                </th>
              ))}
            </tr>
          </thead>
          <tbody onPointerLeave={() => setHover(null)}>
            {weeks.map((week) => (
              <tr key={week[0]}>
                {showWeekNumbers && (
                  <th scope="row" className="mui-calendar__week">
                    {isoWeek(week[0])}
                  </th>
                )}
                {week.map((iso) => {
                  const outside = iso < monthFirst || iso > monthLast;
                  if (outside && !showOutsideDays) return <td key={iso} className="mui-calendar__cell" role="presentation" />;
                  const off = disabled(iso);
                  const inSpan = span !== null && iso >= span.start && iso <= span.end;
                  const isStart = span !== null && iso === span.start;
                  const isEnd = span !== null && iso === span.end;
                  const selected = range ? inSpan && !(anchor && preview && iso !== anchor) : iso === single;
                  const endpoint = range ? (isStart || isEnd) && (rangeValue?.end != null || iso === anchor || iso === preview) : selected;
                  const classes = [
                    "mui-calendar__cell",
                    outside && "mui-calendar__cell--outside",
                    off && "mui-calendar__cell--disabled",
                    iso === today && "mui-calendar__cell--today",
                    endpoint && "mui-calendar__cell--selected",
                    range && inSpan && span!.start !== span!.end && "mui-calendar__cell--in-range",
                    range && isStart && span!.start !== span!.end && "mui-calendar__cell--range-start",
                    range && isEnd && span!.start !== span!.end && "mui-calendar__cell--range-end",
                    range && anchor && preview && inSpan && "mui-calendar__cell--preview",
                    renderDay && "mui-calendar__cell--meta",
                  ]
                    .filter(Boolean)
                    .join(" ");
                  const tabbable = iso === focused && !outside;
                  return (
                    <td key={iso} role="gridcell" className={classes} aria-selected={selected}>
                      <button
                        type="button"
                        className="mui-calendar__day"
                        data-date={iso}
                        data-outside={outside || undefined}
                        data-autofocus={autoFocus && tabbable ? "" : undefined}
                        tabIndex={tabbable ? 0 : -1}
                        aria-label={[
                          formatISO(iso, locale, { weekday: "long", year: "numeric", month: "long", day: "numeric" }),
                          dayLabel?.(iso),
                        ]
                          .filter(Boolean)
                          .join(", ")}
                        aria-current={iso === today ? "date" : undefined}
                        aria-disabled={off || undefined}
                        onClick={() => pick(iso)}
                        onKeyDown={onKeyDown}
                        onFocus={() => {
                          if (!outside) setFocusState(iso);
                          if (anchor) setHover(iso);
                        }}
                        onPointerEnter={() => anchor && !off && setHover(iso)}
                      >
                        <span className="mui-calendar__num">{dayNumber(iso, locale)}</span>
                        {renderDay && <span className="mui-calendar__meta">{renderDay(iso)}</span>}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div
      ref={root}
      className={[
        "mui-calendar",
        `mui-calendar--${size}`,
        months > 1 && "mui-calendar--multi",
        showWeekNumbers && "mui-calendar--weeks",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      role="group"
      aria-label={ariaLabel}
    >
      {view === "days" ? (
        Array.from({ length: months }, (_, i) => renderMonth(i))
      ) : (
        <PeriodGrid
          key={view}
          view={view}
          year={viewYear}
          onYearChange={setViewYear}
          selected={view === "months" ? month : month.slice(0, 4)}
          min={min}
          max={max}
          locale={locale}
          autoFocus
          width={`calc(${showWeekNumbers ? 8 : 7} * var(--mui-calendar-cell))`}
          onTitle={view === "months" ? () => setView("years") : undefined}
          onPick={(picked) => {
            if (view === "years") {
              setViewYear(Number(picked));
              setView("months");
              return;
            }
            setMonth(picked);
            setFocusState(clampISO(addMonths(focused, monthsBetween(monthOf(focused), picked)), min, max));
            setView("days");
            moveFocus.current = true;
          }}
        />
      )}
      {name && <input type="hidden" name={name} value={formValue ?? ""} />}
    </div>
  );
}
