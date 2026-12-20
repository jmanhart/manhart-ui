import type { IconProps } from "./types";

/**
 * Accessibility defaults shared by every icon: decorative (`aria-hidden`)
 * unless labelled by `aria-label` / `aria-labelledby`, in which case it is
 * exposed as `role="img"`. Spread before the caller's props so an explicit
 * `aria-hidden` or `role` still wins.
 */
export function iconA11y(props: IconProps) {
  return props["aria-label"] != null || props["aria-labelledby"] != null
    ? { role: "img" }
    : { "aria-hidden": true };
}
