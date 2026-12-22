import { useEffect, useId, useRef, useState } from "react";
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
  /** Pointer and arrow steps (when it divides 60, else 1); `allowed` decides which minutes are on. */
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

  const ok = (h: number, m: number) => allowed(fromMinutes(h * 60 + m));
  /** The allowed minute in hour `h` closest to `m` (around the face); `m` if none is. */
  const nearestMinute = (h: number, m: number) => {
    for (let d = 0; d <= 30; d++) {
      if (ok(h, (m + d) % 60)) return (m + d) % 60;
      if (ok(h, (m - d + 60) % 60)) return (m - d + 60) % 60;
    }
    return m;
  };
  const anyMinute = (h: number) => {
    for (let m = 0; m < 60; m++) if (ok(h, m)) return true;
    return false;
  };
  const set = (h: number, m: number) => onChange(fromMinutes(((h + 24) % 24) * 60 + ((m + 60) % 60)));
  /** A new hour keeps the minutes when it can, else takes the nearest allowed ones. */
  const setHour = (h: number) => {
    const hh = (h + 24) % 24;
    set(hh, nearestMinute(hh, minute));
  };
  /** The next allowed time from `from` going `dir`, at least `by` minutes on; wraps the day. */
  const stepTo = (from: number, by: number, dir: 1 | -1) => {
    for (let i = by; i < 1440 + by; i++) {
      const t = fromMinutes((((from + dir * i) % 1440) + 1440) % 1440);
      if (allowed(t)) return t;
    }
    return fromMinutes(from);
  };

  // What the hand points at, and the labels around the face.
  const hourOn12 = h24 % 12 === 0 ? 12 : h24 % 12;
  const innerRing = !hour12 && (h24 === 0 || h24 > 12);
  const handDeg = mode === "hours" ? (h24 % 12) * 30 : minute * 6;
  const handR = mode === "hours" && innerRing ? INNER : OUTER;

  // The hand turns the short way round: keep a running angle, not 0–359.
  const turn = useRef(handDeg);
  const delta = ((handDeg - (turn.current % 360) + 540) % 360) - 180;
  const angle = turn.current + delta;
  useEffect(() => {
    turn.current = angle;
  });

  // Typed digits: "7" then "30", or "0730" / "1930" in one go.
  const typed = useRef({ digits: "", at: 0 });
  const typeDigit = (digit: string) => {
    const now = Date.now();
    const buffer = now - typed.current.at < 1000 ? typed.current.digits + digit : digit;
    typed.current = { digits: buffer, at: now };
    const n = Number(buffer);
    if (mode === "hours") {
      const top = hour12 ? 12 : 23;
      if (n > top) return (typed.current = { digits: "", at: 0 });
      // 12-hour: the current half of the day, unless only the other half has that hour.
      const here = (n % 12) + (pm ? 12 : 0);
      const h = hour12 && !anyMinute(here) && anyMinute((here + 12) % 24) ? (here + 12) % 24 : hour12 ? here : n;
      if (!hour12 || n > 0) setHour(h);
      // Done with the hour once another digit can't make a bigger one.
      if (buffer.length === 2 || n * 10 > top) {
        typed.current = { digits: "", at: now };
        setMode("minutes");
      }
    } else {
      if (n > 59) return (typed.current = { digits: "", at: 0 });
      set(h24, buffer.length === 2 ? n : n * 10);
      if (buffer.length === 2) typed.current = { digits: "", at: 0 };
    }
  };

  // The slider's range: the first and last reachable hour / minute.
  const reachable = mode === "hours" ? Array.from({ length: 24 }, (_, h) => h).filter(anyMinute) : Array.from({ length: 60 }, (_, m) => m).filter((m) => ok(h24, m));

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
      setHour(h);
    } else {
      set(h24, nearestMinute(h24, (Math.round(deg / 6 / snap) * snap) % 60));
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
    if (/^\d$/.test(event.key)) {
      event.preventDefault();
      return typeDigit(event.key);
    }
    const hours = mode === "hours";
    const by = (n: number, dir: 1 | -1) => () => (hours ? setHour(h24 + dir * n) : onChange(stepTo(total, n, dir)));
    const keys: Record<string, () => void> = {
      ArrowUp: by(hours ? 1 : snap, 1),
      ArrowRight: by(hours ? 1 : snap, 1),
      ArrowDown: by(hours ? 1 : snap, -1),
      ArrowLeft: by(hours ? 1 : snap, -1),
      PageUp: by(hours ? 3 : 15, 1),
      PageDown: by(hours ? 3 : 15, -1),
      Home: () => (hours ? setHour(reachable[0] ?? 0) : set(h24, reachable[0] ?? 0)),
      End: () => (hours ? setHour(reachable[reachable.length - 1] ?? 23) : set(h24, reachable[reachable.length - 1] ?? 59)),
      Enter: () => (hours ? setMode("minutes") : onCommit?.()),
    };
    if (hour12 && (event.key === "a" || event.key === "p")) {
      event.preventDefault();
      if (pm !== (event.key === "p")) setHour(h24 + 12);
      return;
    }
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
            <button type="button" aria-pressed={!pm} onClick={() => pm && setHour(h24 - 12)}>
              {amText}
            </button>
            <button type="button" aria-pressed={pm} onClick={() => !pm && setHour(h24 + 12)}>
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
        aria-valuemin={reachable[0] ?? 0}
        aria-valuemax={reachable[reachable.length - 1] ?? (mode === "hours" ? 23 : 59)}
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
          <g className="mui-clock__arm" style={{ transform: `rotate(${angle}deg)` }}>
            <line className="mui-clock__hand" x1={C} y1={C} x2={C} y2={C - handR} />
            <circle className="mui-clock__knob" cx={C} cy={C - handR} r={mode === "hours" && innerRing ? 15 : 18} />
            {mode === "minutes" && minute % 5 !== 0 && <circle className="mui-clock__tick" cx={C} cy={C - handR} r={3} />}
          </g>
          <circle className="mui-clock__pivot" cx={C} cy={C} r={3.5} />
          <g key={mode} className="mui-clock__labels">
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
          </g>
        </svg>
      </div>
      <p id={`${id}-hint`} className="mui-clock__hint">
        {mode === "hours" ? "Pick the hour." : "Now the minutes."}
      </p>
    </div>
  );
}
