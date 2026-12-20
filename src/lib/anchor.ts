// Shared positioning for floating elements anchored to a trigger (Tooltip,
// Popover). Pure geometry plus two tiny React helpers; no dependencies.
import { useEffect, useLayoutEffect } from "react";

export type AnchorSide = "top" | "bottom" | "left" | "right";
export type AnchorAlign = "start" | "center" | "end";

export interface AnchorPosition {
  top: number;
  left: number;
  /** The side actually used: the preferred one, or its opposite after a flip. */
  side: AnchorSide;
}

const EDGE = 8; // floating element ↔ viewport edge

const OPPOSITE: Record<AnchorSide, AnchorSide> = { top: "bottom", bottom: "top", left: "right", right: "left" };

/**
 * Where to put `floating` next to `trigger`: on `side` (flipped to the
 * opposite side when it doesn't fit there but does fit opposite), aligned
 * `start` / `center` / `end` along that side, `gap` px away, then shifted to
 * stay at least 8px inside the viewport. Coordinates are for `position: fixed`.
 */
export function place(
  trigger: DOMRect,
  floating: DOMRect,
  preferred: AnchorSide,
  align: AnchorAlign,
  gap: number,
): AnchorPosition {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const fits = (side: AnchorSide) =>
    side === "top"
      ? trigger.top - gap - floating.height >= EDGE
      : side === "bottom"
        ? trigger.bottom + gap + floating.height <= vh - EDGE
        : side === "left"
          ? trigger.left - gap - floating.width >= EDGE
          : trigger.right + gap + floating.width <= vw - EDGE;
  const side = fits(preferred) || !fits(OPPOSITE[preferred]) ? preferred : OPPOSITE[preferred];
  const vertical = side === "top" || side === "bottom";

  const cross = (start: number, length: number, size: number) =>
    align === "start" ? start : align === "end" ? start + length - size : start + (length - size) / 2;
  const clamp = (value: number, size: number, max: number) => Math.min(Math.max(value, EDGE), max - size - EDGE);

  if (vertical) {
    const top = side === "top" ? trigger.top - gap - floating.height : trigger.bottom + gap;
    return { side, top, left: clamp(cross(trigger.left, trigger.width, floating.width), floating.width, vw) };
  }
  const left = side === "left" ? trigger.left - gap - floating.width : trigger.right + gap;
  return { side, left, top: clamp(cross(trigger.top, trigger.height, floating.height), floating.height, vh) };
}

/** useLayoutEffect in the browser, useEffect on the server (no SSR warning). */
export const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

type Handler<E> = ((event: E) => void) | undefined;

/** Run the trigger's own handler first, then ours. For cloned trigger props. */
export const chain =
  <E,>(theirs: Handler<E>, ours: (event: E) => void) =>
  (event: E) => {
    theirs?.(event);
    ours(event);
  };
