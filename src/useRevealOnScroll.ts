import { useEffect } from "react";
import type { DependencyList, RefObject } from "react";
import { revealOnScroll } from "./reveal";
import type { RevealOptions } from "./reveal";

/**
 * React wrapper for `revealOnScroll`: watches `data-enter="view"` elements
 * under `ref` (or the whole document) after mount. Pass `deps` that change
 * when new items render (e.g. a list's length) to watch those too.
 */
export function useRevealOnScroll(ref?: RefObject<HTMLElement | null>, options?: RevealOptions, deps: DependencyList = []) {
  useEffect(() => revealOnScroll(ref?.current ?? document, options), deps);
}
