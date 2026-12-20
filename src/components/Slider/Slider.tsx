import { useRef, useState } from "react";
import type {
  ButtonHTMLAttributes,
  CSSProperties,
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent as ReactPointerEvent,
} from "react";
import { useFormGroupField } from "../FormGroup/FormGroup";
import "./slider.css";

export type SliderSize = "small" | "medium" | "large";

export interface SliderProps
  extends Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    "value" | "defaultValue" | "onChange" | "type" | "role"
  > {
  /** Controlled value. Pair with `onChange`. */
  value?: number;
  /** Uncontrolled starting value. Defaults to `min`. */
  defaultValue?: number;
  /** Called with the new **number** (not an event) on drag, click and keys. */
  onChange?: (value: number) => void;
  /** Lowest value. */
  min?: number;
  /** Highest value. */
  max?: number;
  /** Increment the value snaps to. */
  step?: number;
  /** Submits the value under this name in a native form. */
  name?: string;
  /** Error styling + aria-invalid (also inherited from a FormGroup error). */
  invalid?: boolean;
  /** Knob and track size; matches Switch / Checkbox at the same size. */
  size?: SliderSize;
}

const GRIP = (
  <svg className="mui-slider__grip" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path
      d="M5.5 5v6M8 5v6M10.5 5v6"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

function decimals(n: number) {
  const text = String(n);
  const dot = text.indexOf(".");
  return dot === -1 ? 0 : text.length - dot - 1;
}

/**
 * Slider — pick a number in a range by dragging a knob, clicking the track or
 * using the keyboard. The knob matches the Switch knob (with a grip icon); the
 * track and fill use the Switch's off / on colours. Each knob is a
 * `<button role="slider">`, so `<Label htmlFor>` and FormGroup hints / errors
 * work as on every other field. Styling is driven entirely by manhart-ui tokens.
 *
 * Values are held as a list internally so multiple knobs, stops and an axis can
 * be added without changing this single-value API.
 */
export function Slider({
  value: valueProp,
  defaultValue,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  name,
  invalid: invalidProp = false,
  size = "medium",
  disabled = false,
  className = "",
  style,
  "aria-describedby": describedByProp,
  onKeyDown,
  ...rest
}: SliderProps) {
  const { invalid, describedBy } = useFormGroupField(invalidProp, describedByProp);
  const isControlled = valueProp !== undefined;
  const [internal, setInternal] = useState(() => defaultValue ?? min);
  const values = [isControlled ? valueProp : internal];
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [dragging, setDragging] = useState(-1);

  const span = max - min || 1;
  const places = Math.max(decimals(step), decimals(min));

  function snap(raw: number) {
    const stepped = min + Math.round((raw - min) / step) * step;
    const clamped = Math.min(max, Math.max(min, stepped));
    return Number(clamped.toFixed(places));
  }

  function commit(index: number, next: number) {
    const snapped = snap(next);
    if (snapped === values[index]) return;
    if (!isControlled) setInternal(snapped);
    onChange?.(snapped);
  }

  const percent = (v: number) => ((Math.min(max, Math.max(min, v)) - min) / span) * 100;

  // Pointer position → value. The knob's centre travels inside the track,
  // half a knob in from each end, so the usable width excludes one knob.
  function valueAt(clientX: number) {
    const track = trackRef.current;
    if (!track) return min;
    const rect = track.getBoundingClientRect();
    const knob = thumbRefs.current[0]?.offsetWidth ?? 0;
    const usable = rect.width - knob;
    const ratio = usable > 0 ? (clientX - rect.left - knob / 2) / usable : 0;
    return min + Math.min(1, Math.max(0, ratio)) * span;
  }

  function nearestThumb(target: number) {
    let best = 0;
    values.forEach((v, i) => {
      if (Math.abs(v - target) < Math.abs(values[best] - target)) best = i;
    });
    return best;
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (disabled || event.button !== 0) return;
    event.preventDefault();
    const target = valueAt(event.clientX);
    const index = nearestThumb(target);
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(index);
    commit(index, target);
    thumbRefs.current[index]?.focus();
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (dragging === -1) return;
    commit(dragging, valueAt(event.clientX));
  }

  function endDrag(event: ReactPointerEvent<HTMLDivElement>) {
    if (dragging === -1) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setDragging(-1);
  }

  function handleKeyDown(index: number, event: ReactKeyboardEvent<HTMLButtonElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented || disabled) return;
    const big = Math.max(step, Math.round(span / 10 / step) * step);
    const current = values[index];
    let next: number;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowUp":
        next = current + step;
        break;
      case "ArrowLeft":
      case "ArrowDown":
        next = current - step;
        break;
      case "PageUp":
        next = current + big;
        break;
      case "PageDown":
        next = current - big;
        break;
      case "Home":
        next = min;
        break;
      case "End":
        next = max;
        break;
      default:
        return;
    }
    event.preventDefault();
    commit(index, next);
  }

  const classes = [
    "mui-slider",
    `mui-slider--${size}`,
    invalid && "mui-slider--invalid",
    disabled && "mui-slider--disabled",
    dragging !== -1 && "mui-slider--dragging",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  // Fill runs from the start to the knob (later: between the outer knobs).
  const fillEnd = percent(values[values.length - 1]);

  return (
    <div className={classes} style={style}>
      <div
        ref={trackRef}
        className="mui-slider__control"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div className="mui-slider__track" aria-hidden="true">
          <div
            className="mui-slider__fill"
            style={{ "--mui-slider-at": fillEnd / 100 } as CSSProperties}
          />
        </div>
        {values.map((v, index) => (
          <button
            key={index}
            ref={(el) => {
              thumbRefs.current[index] = el;
            }}
            type="button"
            className="mui-slider__thumb"
            role="slider"
            aria-valuemin={min}
            aria-valuemax={max}
            aria-valuenow={v}
            aria-orientation="horizontal"
            aria-invalid={invalid || undefined}
            aria-describedby={describedBy}
            disabled={disabled}
            style={{ "--mui-slider-at": percent(v) / 100 } as CSSProperties}
            onKeyDown={(event) => handleKeyDown(index, event)}
            {...rest}
          >
            {GRIP}
          </button>
        ))}
      </div>
      {name != null && <input type="hidden" name={name} value={values[0]} />}
    </div>
  );
}
