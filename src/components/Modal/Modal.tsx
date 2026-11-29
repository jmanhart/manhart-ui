import { useEffect, useRef } from "react";
import type { HTMLAttributes, MouseEvent, ReactNode } from "react";
import { createPortal } from "react-dom";
import "./modal.css";

export type ModalSize = "sm" | "md" | "lg";

interface ModalBaseProps {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  children?: ReactNode;
  size?: ModalSize;
  closeOnBackdrop?: boolean;
  closeOnEscape?: boolean;
}

export type ModalProps = ModalBaseProps &
  Omit<HTMLAttributes<HTMLDivElement>, keyof ModalBaseProps>;

let labelCounter = 0;

/**
 * Modal — the shared dialog primitive. Styling is driven entirely by
 * manhart-ui tokens, so it adapts across every theme the host app loads.
 * Headless and dependency-free: renders a scrim-backed panel into a portal
 * on `document.body`, with backdrop-click, Escape, focus and body-scroll
 * handling built in. App-specific content composes inside via `children`.
 */
export function Modal({
  open,
  onClose,
  title,
  size = "md",
  closeOnBackdrop = true,
  closeOnEscape = true,
  className = "",
  children,
  ...rest
}: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const labelIdRef = useRef<string | undefined>(undefined);
  if (labelIdRef.current == null) {
    labelCounter += 1;
    labelIdRef.current = `mui-modal-title-${labelCounter}`;
  }

  useEffect(() => {
    if (!open) return;
    panelRef.current?.focus();
    if (typeof document !== "undefined") {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = previousOverflow;
      };
    }
  }, [open]);

  useEffect(() => {
    if (!open || !closeOnEscape) return;
    if (typeof window === "undefined") return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, closeOnEscape, onClose]);

  if (!open) return null;
  if (typeof document === "undefined") return null;

  function handleBackdropClick() {
    if (closeOnBackdrop) onClose();
  }

  function handlePanelClick(event: MouseEvent<HTMLDivElement>) {
    event.stopPropagation();
  }

  const classes = ["mui-modal__panel", `mui-modal__panel--${size}`, className]
    .filter(Boolean)
    .join(" ");

  return createPortal(
    <div className="mui-modal__backdrop" onClick={handleBackdropClick}>
      <div
        ref={panelRef}
        className={classes}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title != null ? labelIdRef.current : undefined}
        tabIndex={-1}
        onClick={handlePanelClick}
        {...rest}
      >
        {title != null && (
          <div className="mui-modal__header">
            <div className="mui-modal__title" id={labelIdRef.current}>
              {title}
            </div>
            <button
              type="button"
              className="mui-modal__close"
              aria-label="Close"
              onClick={onClose}
            >
              <svg
                className="mui-modal__close-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>
        )}
        {children}
      </div>
    </div>,
    document.body,
  );
}
