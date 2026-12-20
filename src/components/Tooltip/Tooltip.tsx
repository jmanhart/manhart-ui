import { Children, cloneElement, isValidElement, useEffect, useId, useRef, useState } from "react";
import type { FocusEvent, KeyboardEvent as ReactKeyboardEvent, PointerEvent, ReactElement, ReactNode } from "react";
import { createPortal } from "react-dom";
import { chain, place, useIsoLayoutEffect } from "../../lib/anchor";
import type { AnchorAlign, AnchorPosition, AnchorSide } from "../../lib/anchor";
import "./tooltip.css";

export type TooltipPlacement = AnchorSide;
export type TooltipAlign = AnchorAlign;

export interface TooltipProps {
  /** The label. Short, plain text; interactive content belongs in a Popover. */
  content: ReactNode;
  /** Optional key hint shown after the label, e.g. "⌘K". */
  shortcut?: ReactNode;
  /** Preferred side; flips when there's no room. Defaults to "top". */
  placement?: TooltipPlacement;
  /** Alignment along that side. Defaults to "center". */
  align?: TooltipAlign;
  /** ms of hover before opening. Defaults to 300. Neighbours open instantly right after one closes. */
  delay?: number;
  /** Controlled open state. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Never show. */
  disabled?: boolean;
  className?: string;
  /** Exactly one element that accepts pointer / focus handlers (Button, a, button, span…). */
  children: ReactElement;
}

const GAP = 8; // trigger ↔ tooltip
const CLOSE_GRACE = 100; // ms to move the pointer from trigger onto the tooltip
const SKIP_WINDOW = 300; // ms after a close during which the next tooltip opens instantly

// Shared across every Tooltip: lets a row of icon buttons read like a toolbar,
// and keeps it to one tooltip on screen at a time.
let lastClosedAt = 0;
const openTooltips = new Set<() => void>();

type Handler<E> = ((event: E) => void) | undefined;

/**
 * Tooltip — a short label for the element it wraps, on hover (after `delay`)
 * and keyboard focus. Portalled, flips and shifts to stay on screen, follows
 * the trigger on scroll. role="tooltip" + aria-describedby; Escape closes;
 * the pointer can move onto it. Never shown for touch.
 */
export function Tooltip({
  content,
  shortcut,
  placement = "top",
  align = "center",
  delay = 300,
  open: openProp,
  onOpenChange,
  disabled = false,
  className = "",
  children,
}: TooltipProps) {
  const id = `mui-tooltip-${useId().replace(/:/g, "")}`;
  const [openState, setOpenState] = useState(false);
  const open = !disabled && (openProp ?? openState);
  const [mounted, setMounted] = useState(false);
  const [position, setPosition] = useState<AnchorPosition | null>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const tip = useRef<HTMLDivElement | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => setMounted(true), []);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const setOpen = (next: boolean) => {
    if (openProp === undefined) setOpenState(next);
    onOpenChange?.(next);
  };

  const show = (immediate: boolean) => {
    window.clearTimeout(timer.current);
    if (open) return;
    if (immediate || openTooltips.size > 0 || Date.now() - lastClosedAt < SKIP_WINDOW) setOpen(true);
    else timer.current = window.setTimeout(() => setOpen(true), delay);
  };

  const hide = (immediate: boolean) => {
    window.clearTimeout(timer.current);
    if (!open) return;
    if (immediate) setOpen(false);
    else timer.current = window.setTimeout(() => setOpen(false), CLOSE_GRACE);
  };

  // One at a time: opening closes any other open tooltip at once (no overlap
  // during its close grace). Stamps the close time for the instant follow-on.
  const closeNow = useRef(() => {});
  closeNow.current = () => hide(true);
  useEffect(() => {
    if (!open) return;
    const close = () => closeNow.current();
    openTooltips.forEach((other) => other());
    openTooltips.add(close);
    return () => {
      openTooltips.delete(close);
      lastClosedAt = Date.now();
    };
  }, [open]);

  // Measure before paint, then follow the trigger on scroll / resize.
  useIsoLayoutEffect(() => {
    if (!open) {
      setPosition(null);
      return;
    }
    let frame = 0;
    const update = () => {
      if (!trigger.current || !tip.current) return;
      setPosition(place(trigger.current.getBoundingClientRect(), tip.current.getBoundingClientRect(), placement, align, GAP));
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
  }, [open, placement, align, content, shortcut]);

  // Escape closes from anywhere while open (WCAG 1.4.13 dismissible).
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") hide(true);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  const child = Children.only(children);
  if (!isValidElement(child)) return children;
  const props = child.props as Record<string, unknown>;

  // Skip the description when it would repeat the trigger's own aria-label.
  const redundant = typeof content === "string" && props["aria-label"] === content;
  const describedBy = [props["aria-describedby"], open && !redundant ? id : null].filter(Boolean).join(" ") || undefined;

  const triggerProps = {
    "aria-describedby": describedBy,
    onPointerEnter: chain(props.onPointerEnter as Handler<PointerEvent<HTMLElement>>, (event) => {
      if (event.pointerType === "touch") return;
      trigger.current = event.currentTarget;
      show(false);
    }),
    onPointerLeave: chain(props.onPointerLeave as Handler<PointerEvent<HTMLElement>>, (event) => {
      if (event.pointerType !== "touch") hide(false);
    }),
    onPointerDown: chain(props.onPointerDown as Handler<PointerEvent<HTMLElement>>, () => hide(true)),
    onFocus: chain(props.onFocus as Handler<FocusEvent<HTMLElement>>, (event) => {
      trigger.current = event.currentTarget;
      // Keyboard focus only: a click also focuses, and shouldn't reopen it.
      if (event.currentTarget.matches(":focus-visible")) show(true);
    }),
    onBlur: chain(props.onBlur as Handler<FocusEvent<HTMLElement>>, () => hide(true)),
    onKeyDown: chain(props.onKeyDown as Handler<ReactKeyboardEvent<HTMLElement>>, (event) => {
      if (event.key === "Enter" || event.key === " ") hide(true);
    }),
  };

  return (
    <>
      {cloneElement(child, triggerProps)}
      {mounted &&
        open &&
        createPortal(
          <div
            ref={tip}
            id={id}
            role="tooltip"
            className={["mui-tooltip", className].filter(Boolean).join(" ")}
            data-side={position?.side ?? placement}
            style={position ? { top: position.top, left: position.left } : { top: 0, left: 0, visibility: "hidden" }}
            onPointerEnter={() => window.clearTimeout(timer.current)}
            onPointerLeave={() => hide(false)}
          >
            <span className="mui-tooltip__label">{content}</span>
            {shortcut != null && <kbd className="mui-tooltip__shortcut">{shortcut}</kbd>}
          </div>,
          document.body,
        )}
    </>
  );
}
