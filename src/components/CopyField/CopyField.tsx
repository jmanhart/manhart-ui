import { useCallback, useEffect, useRef, useState } from "react";
import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from "react";
import "./copy-field.css";

/** Copy a string to the clipboard, falling back to execCommand for older
 *  browsers. Resolves to true on success. Safe to call only from handlers. */
async function copyToClipboard(value: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      /* fall through to legacy path */
    }
  }

  if (typeof document === "undefined") return false;

  try {
    const textarea = document.createElement("textarea");
    textarea.value = value;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "absolute";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, value.length);
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export interface CopyButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Text copied to the clipboard when the button is pressed. */
  value: string;
  /** Resting label; swapped for "Copied" feedback for ~1.5s after a copy. */
  children?: ReactNode;
}

/**
 * CopyButton — the shared copy-to-clipboard button primitive. Styling is driven
 * entirely by manhart-ui tokens, so it adapts across every theme the host app
 * loads. Copies its `value`, then shows transient "Copied" feedback.
 */
export function CopyButton({
  value,
  children = "Copy",
  className = "",
  onClick,
  type = "button",
  "aria-label": ariaLabel,
  ...rest
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(
    () => () => clearTimeout(timer.current),
    [],
  );

  const handleClick = useCallback(
    async (event: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(event);
      if (event.defaultPrevented) return;
      const ok = await copyToClipboard(value);
      if (!ok) return;
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1500) as unknown as number;
    },
    [onClick, value],
  );

  const classes = ["mui-copy-button", copied && "mui-copy-button--copied", className]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type={type}
      className={classes}
      onClick={handleClick}
      aria-live="polite"
      {...rest}
      // An aria-label hides the visible text, so it must flip with it or
      // "Copied" is never announced.
      aria-label={ariaLabel && (copied ? "Copied" : ariaLabel)}
    >
      {copied ? "Copied" : children}
    </button>
  );
}

export interface CopyFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "type" | "className"> {
  /** Value shown in the field and copied to the clipboard. */
  value: string;
  /** Accessible label for the field (skip it when a `<Label htmlFor>` names the `id`). */
  label?: string;
  /** Whether the field is read-only. Defaults to true; pass `onChange` with `false`. */
  readOnly?: boolean;
  /** Render the value in a monospace font. Defaults to false. */
  mono?: boolean;
  /** Extra class names merged onto the field wrapper. */
  className?: string;
}

/**
 * CopyField — the shared copy-to-clipboard field primitive: a read-only input
 * paired with a trailing CopyButton. Styling is driven entirely by manhart-ui
 * tokens, so it adapts across every theme the host app loads.
 */
export function CopyField({
  value,
  label,
  readOnly = true,
  mono = false,
  className = "",
  onFocus,
  ...inputProps
}: CopyFieldProps) {
  const classes = ["mui-copy-field", mono && "mui-copy-field--mono", className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      <input
        aria-label={label}
        {...inputProps}
        type="text"
        className="mui-copy-field__input"
        value={value}
        readOnly={readOnly}
        onFocus={(event) => {
          event.currentTarget.select();
          onFocus?.(event);
        }}
      />
      <CopyButton value={value} aria-label={label ? `Copy ${label}` : "Copy"} />
    </div>
  );
}
