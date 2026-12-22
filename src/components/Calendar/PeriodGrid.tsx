import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import { formatter } from "../../lib/date";
import { ChevronIcon } from "../icons/ChevronIcon";

/**
 * The 3 × 4 grid behind Calendar's month / year jump and MonthPicker:
 * twelve months of one year, or twelve years. Values are "YYYY-MM" (months)
 * or "YYYY" (years). Internal; not exported from the package.
 */
export interface PeriodGridProps {
  view: "months" | "years";
  /** Months: the year shown. Years: any year in the block of twelve. */
  year: number;
  onYearChange: (year: number) => void;
  /** The picked period ("YYYY-MM" / "YYYY"), drawn solid. */
  selected?: string | null;
  /** Earliest / latest allowed "YYYY-MM". */
  min?: string;
  max?: string;
  locale?: string;
  onPick: (value: string) => void;
  /** Click on the title (months → years). Omit to make it plain text. */
  onTitle?: () => void;
  /** Focus the active cell on mount. */
  autoFocus?: boolean;
  /** Width of the grid, so the jump views match the day grid they replace. */
  width?: string;
}

const yearBlock = (year: number) => year - (((year % 12) + 12) % 12);

export function PeriodGrid({
  view,
  year,
  onYearChange,
  selected,
  min,
  max,
  locale,
  onPick,
  onTitle,
  autoFocus = false,
  width,
}: PeriodGridProps) {
  const months = view === "months";
  const now = new Date();
  const current = months ? `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}` : String(now.getFullYear());
  const block = yearBlock(year);
  const values = Array.from({ length: 12 }, (_, i) => (months ? `${year}-${String(i + 1).padStart(2, "0")}` : String(block + i)));
  const minKey = min ? (months ? min.slice(0, 7) : min.slice(0, 4)) : undefined;
  const maxKey = max ? (months ? max.slice(0, 7) : max.slice(0, 4)) : undefined;
  const off = (value: string) => (minKey !== undefined && value < minKey) || (maxKey !== undefined && value > maxKey);

  const label = (value: string, style: "short" | "long") =>
    months ? formatter(locale, { month: style, timeZone: "UTC" }).format(new Date(Date.UTC(year, Number(value.slice(5)) - 1, 1))) : value;
  const title = months ? String(year) : `${block} – ${block + 11}`;

  // Roving focus: the selection, else the current period, else the first allowed one.
  const initial = [selected, current].find((v) => v && values.includes(v) && !off(v)) ?? values.find((v) => !off(v)) ?? values[0];
  const [focused, setFocused] = useState(initial);
  const active = values.includes(focused) ? focused : initial;
  const grid = useRef<HTMLDivElement | null>(null);
  const moveFocus = useRef(autoFocus);
  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    grid.current?.querySelector<HTMLElement>(`[data-period="${active}"]`)?.focus();
  });

  const shift = (delta: number) => onYearChange(months ? year + delta : year + delta * 12);
  const canPrev = !minKey || (months ? String(year - 1) >= minKey.slice(0, 4) : String(block - 1) >= minKey);
  const canNext = !maxKey || (months ? String(year + 1) <= maxKey.slice(0, 4) : String(block + 12) <= maxKey);

  const onKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    const index = values.indexOf(event.currentTarget.dataset.period!);
    const step: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -3, ArrowDown: 3, Home: -(index % 3), End: 2 - (index % 3) };
    if (event.key === "PageUp" || event.key === "PageDown") {
      event.preventDefault();
      const delta = event.key === "PageUp" ? -1 : 1;
      const nextYear = months ? year + delta : year + delta * 12;
      const nextBlockStart = months ? nextYear : yearBlock(nextYear);
      setFocused(months ? `${nextYear}${active.slice(4)}` : String(nextBlockStart + index));
      moveFocus.current = true;
      shift(delta);
      return;
    }
    if (!(event.key in step)) return;
    event.preventDefault();
    const target = index + step[event.key];
    if (target < 0 || target > 11) {
      const delta = target < 0 ? -1 : 1;
      const wrapped = (target + 12) % 12;
      const nextYear = months ? year + delta : year + delta * 12;
      setFocused(months ? `${nextYear}-${String(wrapped + 1).padStart(2, "0")}` : String(yearBlock(nextYear) + wrapped));
      shift(delta);
    } else {
      setFocused(values[target]);
    }
    moveFocus.current = true;
  };

  return (
    <div className="mui-calendar__period" style={width ? { width } : undefined}>
      <div className="mui-calendar__header">
        <button
          type="button"
          className="mui-calendar__nav"
          aria-label={months ? "Previous year" : "Previous years"}
          disabled={!canPrev}
          onClick={() => shift(-1)}
        >
          <ChevronIcon size="0.875em" />
        </button>
        {onTitle ? (
          <button type="button" className="mui-calendar__title mui-calendar__title--button" aria-live="polite" onClick={onTitle}>
            {title}
          </button>
        ) : (
          <div className="mui-calendar__title" aria-live="polite">
            {title}
          </div>
        )}
        <button
          type="button"
          className="mui-calendar__nav mui-calendar__nav--next"
          aria-label={months ? "Next year" : "Next years"}
          disabled={!canNext}
          onClick={() => shift(1)}
        >
          <ChevronIcon size="0.875em" />
        </button>
      </div>
      <div ref={grid} className="mui-calendar__periods" role="grid" aria-label={months ? `Months of ${year}` : `Years ${title}`}>
        {[0, 1, 2, 3].map((row) => (
          <div role="row" className="mui-calendar__periods-row" key={row}>
            {values.slice(row * 3, row * 3 + 3).map((value) => {
              const disabled = off(value);
              return (
                <div role="gridcell" key={value} aria-selected={value === selected}>
                  <button
                    type="button"
                    data-period={value}
                    className={[
                      "mui-calendar__period-cell",
                      value === selected && "mui-calendar__period-cell--selected",
                      value === current && "mui-calendar__period-cell--current",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    tabIndex={value === active ? 0 : -1}
                    data-autofocus={autoFocus && value === active ? "" : undefined}
                    aria-label={months ? `${label(value, "long")} ${year}` : value}
                    aria-current={value === current ? (months ? "date" : "true") : undefined}
                    aria-disabled={disabled || undefined}
                    onClick={() => !disabled && onPick(value)}
                    onKeyDown={onKeyDown}
                    onFocus={() => setFocused(value)}
                  >
                    {label(value, "short")}
                  </button>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
