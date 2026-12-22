import { useId, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent } from "react";
import { formatTime, fromMinutes, toMinutes } from "../../lib/time";

/**
 * An analog clock face for picking a time: hours first, then minutes. Drag
 * or click on the face, or use the arrow keys (it's a slider). In 12-hour
 * mode an AM / PM switch sits in the header; in 24-hour mode hours 13–00 are
 * an inner ring. Internal: TimePicker's `picker="clock"` puts it in a
 * Popover.
 */
export interface ClockDialProps {
  /** "HH:mm". */
  value: string;
  onChange: (value: string) => void;
  hour12: boolean;
  /** Minutes snap to this (when it divides 60), else to 1. */
  step: number;
  locale?: string;
  /** Is this exact time allowed? Hours / minutes with nothing allowed are dimmed. */
  allowed: (time: string) => boolean;
  /** Called when a minute is released on the face or Enter is pressed: "done". */
  onCommit?: () => void;
  /** Focus the face on mount (marks it data-autofocus for Popover). */
  autoFocus?: boolean;
}

const SIZE = 240;
const C = SIZE / 2;
const OUTER = 96;
const INNER = 64;

const polar = (deg: number, r: number) => {
  const rad = ((deg - 90) * Math.PI) / 180;
  return { x: C + r * Math.cos(rad), y: C + r * Math.sin(rad) };
};

export function ClockDial({ value, onChange, hour12, step, locale, allowed, onCommit, autoFocus = false }: ClockDialProps) {
  const id = useId().replace(/:/g, "");
  const total = toMinutes(value) ?? 0;
  const h24 = Math.floor(total / 60);
  const minute = total % 60;
  const pm = h24 >= 12;
  const [mode, setMode] = useState<"hours" | "minutes">("hours");
  const face = useRef<HTMLDivElement | null>(null);
  const dragging = useRef(false);
  const snap = step < 60 && 60 % step === 0 ? step : 1;

  const set = (h: number, m: number) => onChange(fromMinutes(((h + 24) % 24) * 60 + ((m + 60) % 60)));

  // What the hand points at, and the labels around the face.
  const hourOn12 = h24 % 12 === 0 ? 12 : h24 % 12;
  const innerRing = !hour12 && (h24 === 0 || h24 > 12);
  const handDeg = mode === "hours" ? (h24 % 12) * 30 : minute * 6;
  const handR = mode === "hours" && innerRing ? INNER : OUTER;
  const tip = polar(handDeg, handR);

  const anyMinute = (h: number) => {
    for (let m = 0; m < 60; m += snap) if (allowed(fromMinutes(h * 60 + m))) return true;
    return false;
  };

  const fromPointer = (event: ReactPointerEvent<HTMLDivElement>) => {
    const box = face.current!.getBoundingClientRect();
    const scale = SIZE / box.width;
    const dx = (event.clientX - box.left) * scale - C;
    const dy = (event.clientY - box.top) * scale - C;
    const deg = ((Math.atan2(dx, -dy) * 180) / Math.PI + 360) % 360;
    if (mode === "hours") {
      const slot = Math.round(deg / 30) % 12; // 0 = top
      const dist = Math.hypot(dx, dy);
      let h: number;
      if (hour12) h = (slot === 0 ? 12 : slot) % 12 + (pm ? 12 : 0);
      else if (dist < (OUTER + INNER) / 2) h = slot === 0 ? 0 : slot + 12;
      else h = slot === 0 ? 12 : slot;
      set(h, minute);
    } else {
      set(h24, (Math.round(deg / 6 / snap) * snap) % 60);
    }
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.focus({ preventScroll: true });
    fromPointer(event);
  };
  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragging.current) fromPointer(event);
  };
  const onPointerUp = () => {
    if (!dragging.current) return;
    dragging.current = false;
    if (mode === "hours") setMode("minutes");
    else onCommit?.();
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const unit = mode === "hours" ? 60 : snap;
    const keys: Record<string, () => void> = {
      ArrowUp: () => onChange(fromMinutes(total + unit)),
      ArrowRight: () => onChange(fromMinutes(total + unit)),
      ArrowDown: () => onChange(fromMinutes(total - unit)),
      ArrowLeft: () => onChange(fromMinutes(total - unit)),
      PageUp: () => onChange(fromMinutes(total + (mode === "hours" ? 180 : 15))),
      PageDown: () => onChange(fromMinutes(total - (mode === "hours" ? 180 : 15))),
      Home: () => set(mode === "hours" ? (hour12 && pm ? 12 : 0) : h24, mode === "hours" ? minute : 0),
      End: () => set(mode === "hours" ? (hour12 && !pm ? 11 : 23) : h24, mode === "hours" ? minute : 60 - snap),
      Enter: () => (mode === "hours" ? setMode("minutes") : onCommit?.()),
    };
    const run = keys[event.key];
    if (!run) return;
    event.preventDefault();
    event.stopPropagation();
    run();
  };

  const two = (n: number) => String(n).padStart(2, "0");
  const labels =
    mode === "hours"
      ? [
          ...Array.from({ length: 12 }, (_, i) => {
            const shownHour = i === 0 ? 12 : i;
            const h = hour12 ? (shownHour % 12) + (pm ? 12 : 0) : shownHour;
            return { key: `o${i}`, text: hour12 ? String(shownHour) : two(shownHour), deg: i * 30, r: OUTER, on: h === h24, dim: !anyMinute(h), small: false };
          }),
          ...(hour12
            ? []
            : Array.from({ length: 12 }, (_, i) => {
                const h = i === 0 ? 0 : i + 12;
                return { key: `i${i}`, text: two(h), deg: i * 30, r: INNER, on: h === h24, dim: !anyMinute(h), small: true };
              })),
        ]
      : Array.from({ length: 12 }, (_, i) => {
          const m = i * 5;
          return { key: `m${i}`, text: two(m), deg: m * 6, r: OUTER, on: m === minute, dim: !allowed(fromMinutes(h24 * 60 + m)), small: false };
        });

  const valueText = formatTime(value, locale, hour12);
  const amText = new Intl.DateTimeFormat(locale, { hour: "numeric", hour12: true, timeZone: "UTC" })
    .formatToParts(new Date(Date.UTC(2000, 0, 1, 1)))
    .find((p) => p.type === "dayPeriod")?.value ?? "AM";
  const pmText = new Intl.DateTimeFormat(locale, { hour: "numeric", hour12: true, timeZone: "UTC" })
    .formatToParts(new Date(Date.UTC(2000, 0, 1, 13)))
    .find((p) => p.type === "dayPeriod")?.value ?? "PM";

  return (
    <div className="mui-clock">
      <div className="mui-clock__header">
        <button
          type="button"
          className="mui-clock__part"
          aria-pressed={mode === "hours"}
          aria-label={`Hours, ${hour12 ? hourOn12 : two(h24)}`}
          onClick={() => setMode("hours")}
        >
          {hour12 ? hourOn12 : two(h24)}
        </button>
        <span className="mui-clock__colon" aria-hidden="true">
          :
        </span>
        <button
          type="button"
          className="mui-clock__part"
          aria-pressed={mode === "minutes"}
          aria-label={`Minutes, ${two(minute)}`}
          onClick={() => setMode("minutes")}
        >
          {two(minute)}
        </button>
        {hour12 && (
          <div className="mui-clock__period" role="group" aria-label="AM or PM">
            <button type="button" aria-pressed={!pm} onClick={() => pm && set(h24 - 12, minute)}>
              {amText}
            </button>
            <button type="button" aria-pressed={pm} onClick={() => !pm && set(h24 + 12, minute)}>
              {pmText}
            </button>
          </div>
        )}
      </div>
      <div
        ref={face}
        className="mui-clock__face"
        role="slider"
        tabIndex={0}
        data-autofocus={autoFocus ? "" : undefined}
        aria-label={mode === "hours" ? "Hour" : "Minute"}
        aria-valuemin={0}
        aria-valuemax={mode === "hours" ? 23 : 59}
        aria-valuenow={mode === "hours" ? h24 : minute}
        aria-valuetext={valueText}
        aria-describedby={`${id}-hint`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (dragging.current = false)}
        onKeyDown={onKeyDown}
      >
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden="true">
          <circle className="mui-clock__dial" cx={C} cy={C} r={C - 4} />
          <line className="mui-clock__hand" x1={C} y1={C} x2={tip.x} y2={tip.y} />
          <circle className="mui-clock__pivot" cx={C} cy={C} r={3.5} />
          <circle className="mui-clock__knob" cx={tip.x} cy={tip.y} r={mode === "hours" && innerRing ? 15 : 18} />
          {mode === "minutes" && minute % 5 !== 0 && <circle className="mui-clock__tick" cx={tip.x} cy={tip.y} r={3} />}
          {labels.map((label) => {
            const at = polar(label.deg, label.r);
            return (
              <text
                key={label.key}
                x={at.x}
                y={at.y}
                dy="0.35em"
                textAnchor="middle"
                className={[
                  "mui-clock__label",
                  label.small && "mui-clock__label--inner",
                  label.on && "mui-clock__label--on",
                  label.dim && "mui-clock__label--dim",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                {label.text}
              </text>
            );
          })}
        </svg>
      </div>
      <p id={`${id}-hint`} className="mui-clock__hint">
        {mode === "hours" ? "Pick the hour, then the minutes." : "Pick the minutes."}
      </p>
    </div>
  );
}
