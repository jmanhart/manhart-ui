import { Children, cloneElement, isValidElement, useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent, MouseEvent, ReactElement, ReactNode } from "react";
import { createPortal } from "react-dom";
import { chain, place, useIsoLayoutEffect } from "../../lib/anchor";
import type { AnchorAlign, AnchorPosition, AnchorSide } from "../../lib/anchor";
import { CloseIcon } from "../icons/CloseIcon";
import "./popover.css";

export type PopoverPlacement = AnchorSide;
export type PopoverAlign = AnchorAlign;

/** Passed to `content` / `footer` when they're functions. */
export interface PopoverApi {
  /** Close the popover and return focus to the trigger. */
  close: () => void;
}

type Slot = ReactNode | ((api: PopoverApi) => ReactNode);

export interface PopoverProps {
  /** The panel body: filters, a small form, settings. A function gets `{ close }`. */
  content: Slot;
  /** Adds a header row with this heading and a ✕, and labels the dialog. */
  title?: ReactNode;
  /** Action row pinned under the body (e.g. Reset + Apply). A function gets `{ close }`. */
  footer?: Slot;
  /** Accessible name when there's no `title`. */
  "aria-label"?: string;
  /** Preferred side; flips when there's no room. Defaults to "bottom". */
  placement?: PopoverPlacement;
  /** Alignment along that side. Defaults to "start". */
  align?: PopoverAlign;
  /** Panel width (px number or any CSS length). Defaults to 20rem. */
  width?: number | string;
  /** Controlled open state. Leave undefined to let the Popover manage it. */
  open?: boolean;
  /** Initial state when uncontrolled. */
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** On phones (≤640px) open as a bottom sheet instead of anchored. Defaults to true. */
  sheet?: boolean;
  className?: string;
  /** The trigger: one element that forwards props (Button, a native button…). */
  children: ReactElement;
}

const GAP = 8; // trigger ↔ panel
const SHEET_QUERY = "(max-width: 640px)";

const FOCUSABLE =
  'a[href], area[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), iframe, [contenteditable="true"], [tabindex]:not([tabindex="-1"])';

function focusables(root: HTMLElement): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (el) => !el.closest("[inert]") && el.getClientRects().length > 0,
  );
}

function usePhone(enabled: boolean) {
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    if (!enabled) {
      setPhone(false);
      return;
    }
    const query = window.matchMedia(SHEET_QUERY);
    const update = () => setPhone(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [enabled]);
  return phone;
}

/**
 * Popover — a click-opened panel anchored to its trigger, for filters, small
 * forms and settings. Portalled, flips and shifts to stay on screen, follows
 * the trigger on scroll. Non-modal: focus moves in on open, Escape / ✕ / an
 * outside click close it, and Tab past either end leaves it (closing it) and
 * carries on through the page. On phones it opens as a bottom sheet.
 */
export function Popover({
  content,
  title,
  footer,
  "aria-label": ariaLabel,
  placement = "bottom",
  align = "start",
  width,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  sheet: sheetProp = true,
  className = "",
  children,
}: PopoverProps) {
  const id = `mui-popover-${useId().replace(/:/g, "")}`;
  const titleId = `${id}-title`;
  const [openState, setOpenState] = useState(defaultOpen);
  const open = openProp ?? openState;
  const [mounted, setMounted] = useState(false);
  const [position, setPosition] = useState<AnchorPosition | null>(null);
  const panel = useRef<HTMLDivElement | null>(null);
  const sheet = usePhone(sheetProp);

  useEffect(() => setMounted(true), []);

  const getTrigger = () => document.querySelector<HTMLElement>(`[data-mui-popover-trigger="${id}"]`);

  const setOpen = (next: boolean) => {
    if (openProp === undefined) setOpenState(next);
    onOpenChange?.(next);
  };

  /** Close; `focus` says where focus goes: back to the trigger, past it, or stays put. */
  const close = (focus: "trigger" | "after" | "none") => {
    const trigger = getTrigger();
    setOpen(false);
    if (!trigger || focus === "none") return;
    if (focus === "trigger") {
      trigger.focus({ preventScroll: true });
      return;
    }
    const order = focusables(document.body).filter((el) => !panel.current?.contains(el));
    (order[order.indexOf(trigger) + 1] ?? trigger).focus();
  };
  const closeRef = useRef(close);
  closeRef.current = close;
  const api: PopoverApi = { close: () => close("trigger") };

  // Measure before paint, then follow the trigger on scroll / resize. The
  // sheet is laid out by CSS instead.
  useIsoLayoutEffect(() => {
    if (!open || sheet) {
      setPosition(null);
      return;
    }
    let frame = 0;
    const update = () => {
      const trigger = getTrigger();
      if (!trigger || !panel.current) return;
      setPosition(place(trigger.getBoundingClientRect(), panel.current.getBoundingClientRect(), placement, align, GAP));
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, true);
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule, true);
      window.removeEventListener("resize", schedule);
    };
  }, [open, sheet, placement, align, width, mounted]);

  // Focus in once per opening, after the panel is placed (it's
  // visibility: hidden until then, and hidden elements can't take focus):
  // [data-autofocus], else the first control in the body / footer, else the panel.
  const ready = open && mounted && (sheet || position !== null);
  const focused = useRef(false);
  useEffect(() => {
    if (!open) {
      focused.current = false;
      return;
    }
    if (!ready || focused.current || !panel.current) return;
    focused.current = true;
    const root = panel.current;
    const marked = root.querySelector<HTMLElement>("[data-autofocus], [autofocus]");
    const first = focusables(root).find((el) => !el.closest(".mui-popover__header"));
    (marked ?? first ?? root).focus({ preventScroll: true });
  }, [open, ready]);

  // Escape (handled before anything else, so an enclosing Modal stays open)
  // and outside presses close it. The sheet also locks page scroll.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.stopPropagation();
      closeRef.current("trigger");
    };
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (panel.current?.contains(target) || getTrigger()?.contains(target)) return;
      closeRef.current("none");
    };
    document.addEventListener("keydown", onKey, true);
    document.addEventListener("pointerdown", onPointer, true);
    const overflow = document.body.style.overflow;
    if (sheet) document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey, true);
      document.removeEventListener("pointerdown", onPointer, true);
      if (sheet) document.body.style.overflow = overflow;
    };
  }, [open, sheet]);

  // Non-modal Tab: past the last control continues after the trigger; before
  // the first goes back to the trigger. Either way the popover closes.
  const onPanelKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab" || !panel.current) return;
    const items = focusables(panel.current);
    const active = document.activeElement;
    if (!event.shiftKey && (items.length === 0 || active === items[items.length - 1])) {
      event.preventDefault();
      close("after");
    } else if (event.shiftKey && (items.length === 0 || active === items[0] || active === panel.current)) {
      event.preventDefault();
      close("trigger");
    }
  };

  const child = Children.only(children);
  if (!isValidElement(child)) return children;
  const props = child.props as Record<string, unknown>;

  const triggerProps = {
    "data-mui-popover-trigger": id,
    "aria-haspopup": "dialog" as const,
    "aria-expanded": open,
    "aria-controls": open ? id : undefined,
    onClick: chain(props.onClick as ((event: MouseEvent<HTMLElement>) => void) | undefined, (event) => {
      if (event.defaultPrevented) return;
      if (open) close("none");
      else setOpen(true);
    }),
  };

  const render = (slot: Slot) => (typeof slot === "function" ? slot(api) : slot);
  const size = typeof width === "number" ? `${width}px` : width;

  return (
    <>
      {cloneElement(child, triggerProps)}
      {mounted &&
        open &&
        createPortal(
          <>
            {sheet && <div className="mui-popover__scrim" aria-hidden="true" />}
            <div
              ref={panel}
              id={id}
              role="dialog"
              aria-labelledby={title != null ? titleId : undefined}
              aria-label={title != null ? undefined : ariaLabel}
              tabIndex={-1}
              className={["mui-popover", sheet && "mui-popover--sheet", className].filter(Boolean).join(" ")}
              data-side={sheet ? undefined : (position?.side ?? placement)}
              style={{
                ...(size ? { ["--mui-popover-width" as string]: size } : null),
                ...(sheet ? null : position ? { top: position.top, left: position.left } : { top: 0, left: 0, visibility: "hidden" as const }),
              }}
              onKeyDown={onPanelKeyDown}
            >
              {title != null && (
                <div className="mui-popover__header">
                  <h2 className="mui-popover__title" id={titleId}>
                    {title}
                  </h2>
                  <button type="button" className="mui-popover__close" aria-label="Close" onClick={() => close("trigger")}>
                    <CloseIcon size={16} />
                  </button>
                </div>
              )}
              <div className="mui-popover__body">{render(content)}</div>
              {footer != null && <div className="mui-popover__footer">{render(footer)}</div>}
            </div>
          </>,
          document.body,
        )}
    </>
  );
}
