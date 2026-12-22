import { useId, useState } from "react";
import { formatter } from "../../lib/date";
import { PeriodGrid } from "../Calendar/PeriodGrid";
import { useFormGroupField } from "../FormGroup/FormGroup";
import { CalendarIcon } from "../icons/CalendarIcon";
import { ChevronIcon } from "../icons/ChevronIcon";
import { Popover } from "../Popover/Popover";
import "../Calendar/calendar.css";
import "../DatePicker/date-picker.css";

export interface MonthPickerProps {
  /** Controlled value, "YYYY-MM" or null. */
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string | null) => void;
  /** Earliest / latest pickable month, "YYYY-MM". */
  min?: string;
  max?: string;
  /** BCP 47 locale for month names. Defaults to the browser's. */
  locale?: string;
  /** How the month is shown. Defaults to { month: "short", year: "numeric" }: "Dec 2026". */
  format?: Intl.DateTimeFormatOptions;
  /** Height 40 / 52 / 64px, matching Input and DatePicker. Defaults to "medium". */
  size?: "small" | "medium" | "large";
  /** Empty text. Defaults to "Pick a month". */
  placeholder?: string;
  /** Clear and This month in the panel's footer. Defaults to true. */
  clearable?: boolean;
  /** Which end of the button the panel lines up with. Defaults to "start". */
  align?: "start" | "end";
  invalid?: boolean;
  disabled?: boolean;
  /** Form field name: posts "YYYY-MM". */
  name?: string;
  id?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  className?: string;
}

const MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;

/**
 * MonthPicker — a compact button that opens a 3 × 4 grid of months (and,
 * from the title, of years): billing periods, reports, card expiry. Values
 * are "YYYY-MM" strings. It looks and behaves like DatePicker's trigger.
 */
export function MonthPicker({
  value: valueProp,
  defaultValue = null,
  onChange,
  min,
  max,
  locale,
  format = { month: "short", year: "numeric" },
  size = "medium",
  placeholder = "Pick a month",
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
}: MonthPickerProps) {
  const [valueState, setValueState] = useState<string | null>(defaultValue);
  const raw = valueProp !== undefined ? valueProp : valueState;
  const value = raw && MONTH.test(raw) ? raw : null;
  const setValue = (next: string | null) => {
    if (valueProp === undefined) setValueState(next);
    onChange?.(next);
  };
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<"months" | "years">("months");
  const now = new Date();
  const thisMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  const [year, setYear] = useState(Number((value ?? thisMonth).slice(0, 4)));
  const labelId = `mui-month-picker-${useId().replace(/:/g, "")}-label`;
  const group = useFormGroupField(invalid, ariaDescribedBy);

  const shown = value ? formatter(locale, format).format(new Date(Date.UTC(Number(value.slice(0, 4)), Number(value.slice(5)) - 1, 1))) : "";
  const inRange = (month: string) => (!min || month >= min.slice(0, 7)) && (!max || month <= max.slice(0, 7));
  const label = ariaLabel ? `${ariaLabel}, ${shown || placeholder}` : undefined;

  return (
    <div
      className={[
        "mui-date-picker",
        "mui-date-picker--trigger",
        `mui-date-picker--${size}`,
        "mui-month-picker",
        disabled && "mui-date-picker--disabled",
        group.invalid && "mui-date-picker--invalid",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <Popover
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          if (next) {
            setView("months");
            setYear(Number((value ?? thisMonth).slice(0, 4)));
          }
        }}
        align={align}
        width="auto"
        aria-label="Choose month"
        className="mui-date-picker__popover"
        content={({ close }) => (
          <div className="mui-calendar mui-calendar--medium">
            <PeriodGrid
              key={view}
              view={view}
              year={year}
              onYearChange={setYear}
              selected={view === "months" ? value : value?.slice(0, 4)}
              min={min}
              max={max}
              locale={locale}
              autoFocus
              onTitle={view === "months" ? () => setView("years") : undefined}
              onPick={(picked) => {
                if (view === "years") {
                  setYear(Number(picked));
                  setView("months");
                  return;
                }
                setValue(picked);
                close();
              }}
            />
          </div>
        )}
        footer={
          clearable
            ? ({ close }) => (
                <>
                  {value && (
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
                  {inRange(thisMonth) && (
                    <button
                      type="button"
                      className="mui-date-picker__footer-button mui-date-picker__footer-button--today"
                      onClick={() => {
                        setValue(thisMonth);
                        close();
                      }}
                    >
                      This month
                    </button>
                  )}
                </>
              )
            : undefined
        }
      >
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
          <span id={labelId} className={shown ? "mui-date-picker__trigger-label" : "mui-date-picker__trigger-label mui-date-picker__trigger-label--empty"}>
            {shown || placeholder}
          </span>
          <ChevronIcon className="mui-date-picker__trigger-chevron" size="0.75em" />
        </button>
      </Popover>
      {name && <input type="hidden" name={name} value={value ?? ""} />}
    </div>
  );
}
