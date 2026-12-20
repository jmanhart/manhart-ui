import { useEffect, useRef, useState } from "react";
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
  /** Action row pinned under the body, right-aligned (e.g. Cancel + Confirm). */
  footer?: ReactNode;
}

export type ModalProps = ModalBaseProps &
  Omit<HTMLAttributes<HTMLDivElement>, keyof ModalBaseProps>;

let labelCounter = 0;

const FOCUSABLE =
  'a[href], area[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), iframe, [contenteditable="true"], [tabindex]:not([tabindex="-1"])';

function focusables(root: HTMLElement): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (el) => !el.closest("[inert]") && el.getClientRects().length > 0,
  );
}

/**
 * Modal — the shared dialog primitive. Styling is driven entirely by
 * manhart-ui tokens, so it adapts across every theme the host app loads.
 * Headless and dependency-free: renders a scrim-backed panel into a portal
 * on `document.body`, with backdrop-click, Escape, body-scroll lock and modal
 * focus (moved in on open, trapped while open, returned to the opener on
 * close). App-specific content composes inside via `children` + `footer`.
 */
export function Modal({
  open,
  onClose,
  title,
  size = "md",
  closeOnBackdrop = true,
  closeOnEscape = true,
  footer,
  className = "",
  children,
  ...rest
}: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(false);
  const labelIdRef = useRef<string | undefined>(undefined);
  if (labelIdRef.current == null) {
    labelCounter += 1;
    labelIdRef.current = `mui-modal-title-${labelCounter}`;
  }

  // Open: lock scroll, remember the opener, move focus in ([data-autofocus]
  // first, else the panel). Close/unmount: restore scroll and the opener's focus.
  useEffect(() => {
    if (!open || typeof document === "undefined") return;
    const opener = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const panel = panelRef.current;
    const initial = panel?.querySelector<HTMLElement>("[data-autofocus], [autofocus]");
    (initial ?? panel)?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      if (opener?.isConnected) opener.focus();
    };
  }, [open]);

  // Track whether the body overflows, to rule off the pinned header/footer.
  useEffect(() => {
    const body = bodyRef.current;
    if (!open || !body || typeof ResizeObserver === "undefined") return;
    const measure = () => setScrolls(body.scrollHeight > body.clientHeight + 1);
    const observer = new ResizeObserver(measure);
    observer.observe(body);
    for (const child of Array.from(body.children)) observer.observe(child);
    measure();
    return () => observer.disconnect();
  }, [open, children]);

  // Escape closes; Tab / Shift+Tab cycle inside the panel.
  useEffect(() => {
    if (!open || typeof document === "undefined") return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        if (closeOnEscape) onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const items = focusables(panel);
      if (items.length === 0) {
        event.preventDefault();
        panel.focus();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      const outside = !panel.contains(active);
      if (event.shiftKey && (active === first || active === panel || outside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || outside)) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, closeOnEscape, onClose]);

  if (!open) return null;
  if (typeof document === "undefined") return null;

  function handleBackdropClick() {
    if (closeOnBackdrop) onClose();
  }

  function handlePanelClick(event: MouseEvent<HTMLDivElement>) {
    event.stopPropagation();
  }

  const classes = [
    "mui-modal__panel",
    `mui-modal__panel--${size}`,
    scrolls && "mui-modal__panel--scrolls",
    className,
  ]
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
        <div ref={bodyRef} className="mui-modal__body">
          {children}
        </div>
        {footer != null && <div className="mui-modal__footer">{footer}</div>}
      </div>
    </div>,
    document.body,
  );
}
