import type { HTMLAttributes } from "react";
import "./progress.css";

export interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
  /** Current amount in units of `max`. Omit for an indeterminate bar. */
  value?: number;
  max?: number;
  /** Accessible name announced for the progress bar. */
  label?: string;
}

/**
 * Progress — the shared meter primitive. A slim track with a token-driven
 * fill whose width reflects the clamped percentage; without a `value` it is
 * indeterminate and a segment sweeps the track. Styling is driven entirely
 * by manhart-ui tokens, so it adapts across every theme the host app loads.
 */
export function Progress({
  value,
  max = 100,
  label,
  className = "",
  ...rest
}: ProgressProps) {
  const classes = ["mui-progress", value == null && "mui-progress--indeterminate", className]
    .filter(Boolean)
    .join(" ");

  if (value == null) {
    // Indeterminate per ARIA: a progressbar without aria-valuenow.
    return (
      <div className={classes} role="progressbar" aria-label={label} {...rest}>
        <div className="mui-progress__fill" />
      </div>
    );
  }

  const clamped = Math.min(Math.max(value, 0), max);
  const percent = max > 0 ? (clamped / max) * 100 : 0;

  return (
    <div
      className={classes}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={clamped}
      aria-label={label}
      {...rest}
    >
      <div className="mui-progress__fill" style={{ width: `${percent}%` }} />
    </div>
  );
}
