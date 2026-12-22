import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent, RefObject } from "react";
import { createPortal } from "react-dom";
import { place, useIsoLayoutEffect } from "../../lib/anchor";
import type { AnchorAlign, AnchorPosition } from "../../lib/anchor";

/** One row in the time list. */
export interface TimeOption {
  value: string;
  label: string;
  /** Muted text after the label, e.g. a duration. */
  hint?: string;
  disabled?: boolean;
}

interface TimeListProps {
  id: string;
  open: boolean;
  options: TimeOption[];
  /** Index of the highlighted row (-1 for none). */
  active: number;
  selected: string | null;
  /** The element to sit under. */
  anchor: RefObject<HTMLElement | null>;
  align: AnchorAlign;
  size: string;
  /** Heading shown above the rows ("Start", "End"). */
  heading?: string;
  "aria-label": string;
  /** Focus the list itself (trigger variant); the field keeps focus in its input. */
  focusable?: boolean;
  onPick: (option: TimeOption) => void;
  onActive: (index: number) => void;
  onKeyDown?: (event: ReactKeyboardEvent<HTMLUListElement>) => void;
  onClose: () => void;
  listRef?: RefObject<HTMLUListElement | null>;
}

export const optionId = (listId: string, index: number) => `${listId}-opt-${index}`;

/**
 * The portalled listbox under a TimePicker field or trigger. Positions itself
 * like Combobox's list (flips above when there's no room, follows scroll),
 * keeps the active row in view and closes on a press outside. Internal.
 */
export function TimeList({
  id,
  open,
  options,
  active,
  selected,
  anchor,
  align,
  size,
  heading,
  "aria-label": ariaLabel,
  focusable = false,
  onPick,
  onActive,
  onKeyDown,
  onClose,
  listRef,
}: TimeListProps) {
  const own = useRef<HTMLUListElement | null>(null);
  const list = listRef ?? own;
  const [position, setPosition] = useState<AnchorPosition | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useIsoLayoutEffect(() => {
    if (!open) {
      setPosition(null);
      return;
    }
    let frame = 0;
    const update = () => {
      if (!anchor.current || !list.current) return;
      setPosition(place(anchor.current.getBoundingClientRect(), list.current.getBoundingClientRect(), "bottom", align, 6));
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
  }, [open, mounted, align, options.length]);

  // Keep the highlighted row in view (centred when the list first opens).
  const first = useRef(true);
  useEffect(() => {
    if (!open) {
      first.current = true;
      return;
    }
    if (!position) return;
    const row = document.getElementById(optionId(id, active));
    if (row) row.scrollIntoView({ block: first.current ? "center" : "nearest" });
    first.current = false;
    if (focusable) list.current?.focus({ preventScroll: true });
  }, [open, active, position !== null]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (list.current?.contains(target) || anchor.current?.contains(target)) return;
      onClose();
    };
    document.addEventListener("pointerdown", onPointer, true);
    return () => document.removeEventListener("pointerdown", onPointer, true);
  }, [open]);

  if (!mounted || !open) return null;
  const width = anchor.current?.getBoundingClientRect().width;

  return createPortal(
    <ul
      ref={list}
      id={id}
      role="listbox"
      aria-label={ariaLabel}
      tabIndex={focusable ? 0 : -1}
      aria-activedescendant={focusable && active >= 0 ? optionId(id, active) : undefined}
      className={`mui-time-picker__list mui-time-picker__list--${size}`}
      data-side={position?.side}
      style={{
        minWidth: width,
        ...(position ? { top: position.top, left: position.left } : { top: 0, left: 0, visibility: "hidden" as const }),
      }}
      onKeyDown={onKeyDown}
      onMouseDown={(event) => event.preventDefault()}
    >
      {heading && (
        <li role="presentation" className="mui-time-picker__heading">
          {heading}
        </li>
      )}
      {options.map((option, index) => (
        <li
          key={option.value}
          id={optionId(id, index)}
          role="option"
          aria-selected={option.value === selected}
          aria-disabled={option.disabled || undefined}
          className={["mui-time-picker__option", index === active && "mui-time-picker__option--active"].filter(Boolean).join(" ")}
          onPointerEnter={() => !option.disabled && onActive(index)}
          onClick={() => !option.disabled && onPick(option)}
        >
          <span className="mui-time-picker__time">{option.label}</span>
          {option.hint && <span className="mui-time-picker__hint">{option.hint}</span>}
        </li>
      ))}
      {options.length === 0 && (
        <li role="presentation" className="mui-time-picker__empty">
          No times
        </li>
      )}
    </ul>,
    document.body,
  );
}
