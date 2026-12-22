import { useEffect, useState } from "react";
import type { ReactElement, RefObject } from "react";
import { formatDuration, formatTime, fromMinutes, toMinutes } from "../../lib/time";
import { Popover } from "../Popover/Popover";
import { ClockDial } from "./ClockDial";

interface ClockPopoverProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Single: the time. Range: start / end. */
  value: string | null;
  end?: string | null;
  range?: boolean;
  onSet: (start: string, end: string | null) => void;
  /** Adds Clear to the footer. */
  onClear?: () => void;
  /** A single time that ends a span starting here: shows the length. */
  from?: string | null;
  allowed: (time: string) => boolean;
  hour12: boolean;
  step: number;
  locale?: string;
  anchor?: RefObject<HTMLElement | null>;
  align: "start" | "end";
  label: string;
  children: ReactElement;
}

/** The allowed time nearest now, later first. */
const nearestNow = (allowed: (time: string) => boolean) => {
  const d = new Date();
  const base = d.getHours() * 60 + d.getMinutes();
  for (let i = 0; i < 1440; i++) {
    for (const t of [base + i, base - i]) if (t >= 0 && t < 1440 && allowed(fromMinutes(t))) return fromMinutes(t);
  }
  return fromMinutes(base);
};

/**
 * The clock face in a Popover, with Cancel / Set. Edits a draft so Escape or
 * Cancel leave the value alone. A range switches between Start and End.
 * Internal to TimePicker.
 */
export function ClockPopover({
  open,
  onOpenChange,
  value,
  end,
  range = false,
  onSet,
  onClear,
  from,
  allowed,
  hour12,
  step,
  locale,
  anchor,
  align,
  label,
  children,
}: ClockPopoverProps) {
  // No value yet: an end opens an hour after its start; anything else at the allowed time nearest now.
  const initial = () => value ?? (from ? fromMinutes(Math.min((toMinutes(from) ?? 0) + 60, 1439)) : nearestNow(allowed));
  const [start, setStart] = useState(initial);
  const [finish, setFinish] = useState<string>(() => end ?? fromMinutes((toMinutes(initial()) ?? 0) + 60));
  const [phase, setPhase] = useState<"start" | "end">("start");

  // Every opening starts from the current value (or the allowed time nearest now).
  useEffect(() => {
    if (!open) return;
    const s = initial();
    setStart(s);
    setFinish(end ?? fromMinutes((toMinutes(s) ?? 0) + 60));
    setPhase("start");
  }, [open]);

  const editing = range && phase === "end" ? finish : start;
  const setEditing = range && phase === "end" ? setFinish : setStart;
  const validRange = !range || toMinutes(finish)! > toMinutes(start)!;
  const canSet = allowed(start) && (!range || (allowed(finish) && validRange));
  const fromMin = toMinutes(from ?? null);
  const length = fromMin !== null ? toMinutes(start)! - fromMin : null;

  return (
    <Popover
      open={open}
      onOpenChange={onOpenChange}
      anchor={anchor}
      align={align}
      width="auto"
      aria-label={label}
      className="mui-date-picker__popover mui-time-picker__clock-popover"
      content={({ close }) => (
        <>
          {range && (
            <div className="mui-clock__phases" role="group" aria-label="Edit">
              {(["start", "end"] as const).map((p) => (
                <button key={p} type="button" aria-pressed={phase === p} onClick={() => setPhase(p)}>
                  <span>{p === "start" ? "Start" : "End"}</span>
                  <strong>{formatTime(p === "start" ? start : finish, locale, hour12)}</strong>
                </button>
              ))}
            </div>
          )}
          <ClockDial
            key={range ? phase : "one"}
            value={editing}
            onChange={setEditing}
            hour12={hour12}
            step={step}
            locale={locale}
            allowed={allowed}
            autoFocus
            onCommit={() => {
              if (range && phase === "start") return setPhase("end");
              if (canSet) {
                onSet(start, range ? finish : null);
                close();
              }
            }}
          />
          {range && !validRange ? (
            <p className="mui-clock__error">End has to be after the start.</p>
          ) : !allowed(editing) ? (
            <p className="mui-clock__error">{formatTime(editing, locale, hour12)} isn't available.</p>
          ) : (
            length !== null && length > 0 && <p className="mui-clock__note">{formatDuration(length, locale)}</p>
          )}
        </>
      )}
      footer={({ close }) => (
        <>
          {onClear && (
            <button
              type="button"
              className="mui-date-picker__footer-button"
              onClick={() => {
                onClear();
                close();
              }}
            >
              Clear
            </button>
          )}
          <button type="button" className="mui-date-picker__footer-button mui-clock__now" onClick={() => setEditing(nearestNow(allowed))}>
            Now
          </button>
          <button type="button" className="mui-date-picker__footer-button mui-clock__cancel" onClick={close}>
            Cancel
          </button>
          <button
            type="button"
            className="mui-date-picker__footer-button mui-date-picker__footer-button--today"
            disabled={!canSet}
            onClick={() => {
              onSet(start, range ? finish : null);
              close();
            }}
          >
            Set
          </button>
        </>
      )}
    >
      {children}
    </Popover>
  );
}
