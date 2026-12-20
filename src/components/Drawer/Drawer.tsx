import { useEffect, useId, useRef, useState } from "react";
import type { HTMLAttributes, PointerEvent as ReactPointerEvent, ReactNode } from "react";
import { createPortal } from "react-dom";
import { focusables } from "../../lib/focus";
import { CloseIcon } from "../icons/CloseIcon";
import "./drawer.css";

export type DrawerSide = "left" | "right" | "top" | "bottom";
export type DrawerSize = "sm" | "md" | "lg";

interface DrawerBaseProps {
  open: boolean;
  /** Called by ✕, Escape, a backdrop press or a swipe. Set `open` to false in it. */
  onClose: () => void;
  /** The edge it slides in from. Defaults to "right". */
  side?: DrawerSide;
  /** Width (left / right) or height (top / bottom): sm / md / lg. Defaults to "md". */
  size?: DrawerSize;
  /** Adds a header row with this heading and a ✕, and labels the dialog. */
  title?: ReactNode;
  /** Action row pinned under the body (e.g. Cancel + Save). */
  footer?: ReactNode;
  /**
   * Modal (default): backdrop, focus kept inside, page scroll locked.
   * `false`: slides over the page with no backdrop; the page stays usable.
   */
  modal?: boolean;
  /** Close on a backdrop press (modal only). Defaults to true. */
  closeOnBackdrop?: boolean;
  /** Close on Escape. Defaults to true. */
  closeOnEscape?: boolean;
  /** Swipe toward the edge to close, on touch. Defaults to true. */
  swipe?: boolean;
  children?: ReactNode;
}

export type DrawerProps = DrawerBaseProps & Omit<HTMLAttributes<HTMLDivElement>, keyof DrawerBaseProps>;

const SWIPE_START = 10; // px of movement before a touch counts as a swipe
const SWIPE_CLOSE = 0.3; // fraction of the drawer's size that closes it on release
const SWIPE_FLICK = 0.5; // px / ms: a faster release closes it whatever the distance

/** Unit vector pointing from the drawer toward its edge (the closing direction). */
const OUTWARD: Record<DrawerSide, [number, number]> = {
  left: [-1, 0],
  right: [1, 0],
  top: [0, -1],
  bottom: [0, 1],
};

interface Drag {
  id: number;
  x: number;
  y: number;
  t: number;
  active: boolean;
  offset: number;
  velocity: number;
}

/**
 * Drawer — a full-height (or full-width) panel that slides in from an edge,
 * for navigation, details, settings and carts. Portalled. Modal by default:
 * backdrop, focus moved in and kept inside, page scroll locked, focus returned
 * to the opener on close. `modal={false}` slides over the page instead.
 * Escape, ✕, a backdrop press and (on touch) a swipe toward the edge close it.
 */
export function Drawer({
  open,
  onClose,
  side = "right",
  size = "md",
  title,
  footer,
  modal = true,
  closeOnBackdrop = true,
  closeOnEscape = true,
  swipe = true,
  className = "",
  children,
  ...rest
}: DrawerProps) {
  const titleId = `mui-drawer-${useId().replace(/:/g, "")}-title`;
  const panel = useRef<HTMLDivElement | null>(null);
  const [present, setPresent] = useState(open);
  const [mounted, setMounted] = useState(false);
  const [offset, setOffset] = useState(0);
  const drag = useRef<Drag | null>(null);
  const swipedOut = useRef(false);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => setMounted(true), []);

  // Stay mounted through the exit animation; skip it after a swipe (already
  // off screen) or when motion is reduced to 0ms.
  useEffect(() => {
    if (open) {
      swipedOut.current = false;
      setOffset(0);
      setPresent(true);
      return;
    }
    if (!present) return;
    const node = panel.current;
    const seconds = node ? parseFloat(getComputedStyle(node).animationDuration) || 0 : 0;
    if (swipedOut.current || seconds === 0) {
      setPresent(false);
      return;
    }
    const done = () => setPresent(false);
    node?.addEventListener("animationend", done, { once: true });
    const fallback = window.setTimeout(done, seconds * 1000 + 100);
    return () => {
      node?.removeEventListener("animationend", done);
      window.clearTimeout(fallback);
    };
  }, [open, present]);

  // Open: remember the opener, move focus in ([data-autofocus], else the first
  // control in the body / footer, else the panel), lock scroll when modal.
  // Close: restore scroll and the opener's focus.
  // Waits for `present` so the panel exists on the first opening.
  useEffect(() => {
    if (!open || !mounted || !present) return;
    const opener = document.activeElement as HTMLElement | null;
    const root = panel.current;
    if (root) {
      const marked = root.querySelector<HTMLElement>("[data-autofocus], [autofocus]");
      const first = focusables(root).find((el) => !el.closest(".mui-drawer__header"));
      (marked ?? first ?? root).focus({ preventScroll: true });
    }
    const overflow = document.body.style.overflow;
    if (modal) document.body.style.overflow = "hidden";
    return () => {
      if (modal) document.body.style.overflow = overflow;
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, [open, mounted, modal, present]);

  // Escape closes (modal: from anywhere; non-modal: while focus is inside).
  // Modal also keeps Tab / Shift+Tab cycling inside the panel.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      const root = panel.current;
      if (!root) return;
      if (event.key === "Escape") {
        if (closeOnEscape && (modal || root.contains(document.activeElement))) onCloseRef.current();
        return;
      }
      if (event.key !== "Tab" || !modal) return;
      const items = focusables(root);
      if (items.length === 0) {
        event.preventDefault();
        root.focus();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      const outside = !root.contains(active);
      if (event.shiftKey && (active === first || active === root || outside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || outside)) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, modal, closeOnEscape]);

  // ---- Swipe to close (touch only) ----
  // Left / right: anywhere on the panel (it allows vertical scrolling only).
  // Top / bottom: from the grab handle and header, so the body still scrolls.
  const [ox, oy] = OUTWARD[side];
  const vertical = side === "top" || side === "bottom";

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!swipe || event.pointerType !== "touch") return;
    if (vertical && !(event.target as HTMLElement).closest(".mui-drawer__handle, .mui-drawer__header")) return;
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, t: event.timeStamp, active: false, offset: 0, velocity: 0 };
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    const dx = event.clientX - d.x;
    const dy = event.clientY - d.y;
    const along = dx * ox + dy * oy; // + = toward the edge
    const across = vertical ? dx : dy;
    if (!d.active) {
      if (Math.abs(along) < SWIPE_START && Math.abs(across) < SWIPE_START) return;
      if (along <= 0 || Math.abs(across) > Math.abs(along)) {
        drag.current = null; // scrolling, or pushing inward: not a swipe
        return;
      }
      d.active = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    const next = Math.max(0, along);
    const dt = event.timeStamp - d.t;
    if (dt > 0) d.velocity = (next - d.offset) / dt;
    d.offset = next;
    d.t = event.timeStamp;
    setOffset(next);
  };

  const onPointerEnd = (event: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    drag.current = null;
    if (!d.active) return;
    const extent = vertical ? event.currentTarget.offsetHeight : event.currentTarget.offsetWidth;
    if (event.type === "pointerup" && (d.offset > extent * SWIPE_CLOSE || d.velocity > SWIPE_FLICK)) {
      swipedOut.current = true;
      setOffset(extent);
      window.setTimeout(() => onCloseRef.current(), 180);
    } else {
      setOffset(0);
    }
  };

  if (!mounted || !present) return null;

  const closing = !open;
  const dragging = offset > 0 && !swipedOut.current && drag.current?.active;
  const classes = [
    "mui-drawer",
    `mui-drawer--${side}`,
    `mui-drawer--${size}`,
    !modal && "mui-drawer--floating",
    swipe && "mui-drawer--swipe",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return createPortal(
    <>
      {modal && (
        <div
          className="mui-drawer__backdrop"
          data-state={closing ? "closed" : "open"}
          style={offset ? { opacity: Math.max(0, 1 - offset / 400) } : undefined}
          aria-hidden="true"
          onClick={() => closeOnBackdrop && onClose()}
        />
      )}
      <div
        ref={panel}
        className={classes}
        role="dialog"
        aria-modal={modal || undefined}
        aria-labelledby={title != null ? titleId : undefined}
        tabIndex={-1}
        data-state={closing ? "closed" : "open"}
        data-dragging={dragging || undefined}
        style={offset ? { transform: `translate(${ox * offset}px, ${oy * offset}px)` } : undefined}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        {...rest}
      >
        {swipe && vertical && <div className="mui-drawer__handle" aria-hidden="true" />}
        {title != null && (
          <div className="mui-drawer__header">
            <h2 className="mui-drawer__title" id={titleId}>
              {title}
            </h2>
            <button type="button" className="mui-drawer__close" aria-label="Close" onClick={onClose}>
              <CloseIcon size={18} />
            </button>
          </div>
        )}
        <div className="mui-drawer__body">{children}</div>
        {footer != null && <div className="mui-drawer__footer">{footer}</div>}
      </div>
    </>,
    document.body,
  );
}
