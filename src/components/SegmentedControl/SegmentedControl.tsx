import { useRef } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import "./segmented-control.css";

export type SegmentedControlSize = "small" | "medium" | "large";

export interface SegmentedOption<T extends string = string> {
  /** The value reported to `onChange` when this segment is picked. */
  value: T;
  /** Visible label. */
  label: ReactNode;
  /** Optional leading glyph. */
  icon?: ReactNode;
}

export interface SegmentedControlProps<T extends string = string> {
  /** The segments, in order. */
  options: SegmentedOption<T>[];
  /** The currently-selected value. */
  value: T;
  /** Called with the picked value. */
  onChange: (value: T) => void;
  /** Visual size. */
  size?: SegmentedControlSize;
  /** Stretch to fill the container; options share the width equally. */
  fullWidth?: boolean;
  /** Accessible name for the group. */
  "aria-label"?: string;
  className?: string;
}

/**
 * SegmentedControl — a single-select control styled as a row of chips (shares
 * the Badge vocabulary: surfaces, radius, small type). The selected segment
 * lifts onto `--surface000` with a soft shadow; the rest sit flat on the track.
 * A `radiogroup` with roving focus + arrow-key nav. Token-driven, so it adapts
 * across every theme the host app loads.
 */
export function SegmentedControl<T extends string = string>({
  options,
  value,
  onChange,
  size = "medium",
  "aria-label": ariaLabel,
  fullWidth = false,
  className = "",
}: SegmentedControlProps<T>) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const selectedIndex = options.findIndex((o) => o.value === value);

  function move(to: number) {
    const n = options.length;
    const next = ((to % n) + n) % n;
    refs.current[next]?.focus();
    onChange(options[next].value);
  }

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    switch (e.key) {
      case "ArrowRight":
      case "ArrowDown":
        e.preventDefault();
        move(i + 1);
        break;
      case "ArrowLeft":
      case "ArrowUp":
        e.preventDefault();
        move(i - 1);
        break;
      case "Home":
        e.preventDefault();
        move(0);
        break;
      case "End":
        e.preventDefault();
        move(options.length - 1);
        break;
    }
  }

  const classes = [
    "mui-segmented",
    `mui-segmented--${size}`,
    fullWidth && "mui-segmented--full",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} role="radiogroup" aria-label={ariaLabel}>
      {options.map((opt, i) => {
        const selected = opt.value === value;
        // Roving tabindex: only the selected (or the first, if none) is tabbable.
        const tabbable = selected || (selectedIndex === -1 && i === 0);
        return (
          <button
            key={opt.value}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={selected}
            tabIndex={tabbable ? 0 : -1}
            className={`mui-segmented__option${selected ? " mui-segmented__option--selected" : ""}`}
            onClick={() => onChange(opt.value)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            {opt.icon != null && (
              <span className="mui-segmented__icon" aria-hidden="true">
                {opt.icon}
              </span>
            )}
            <span className="mui-segmented__label">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
