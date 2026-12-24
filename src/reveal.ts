// Scroll reveal for the `mui-enter` classes: elements with
// data-enter="view" hold their entrance until they scroll into view, then
// play it once. Framework-free (no React), so an Astro <script> can import
// it from "manhart-ui/reveal"; React apps can use `useRevealOnScroll` from
// "manhart-ui".

export interface RevealOptions {
  /** IntersectionObserver rootMargin. Default "0px 0px -10% 0px": starts a little before the bottom edge. */
  rootMargin?: string;
  /** How much of the element must show. Default 0.1. */
  threshold?: number;
}

const SELECTOR = '[data-enter="view"]:not([data-entered])';

/**
 * Watches every `[data-enter="view"]` under `root` (default: the document)
 * and marks each `data-entered` the first time it's on screen, which plays
 * its `mui-enter` animation. Safe to call again for new content: elements
 * already entered are skipped. Returns a function that stops watching.
 *
 * With JS on, the CSS holds every `data-enter="view"` element hidden until
 * this marks it, so call it once your content is in the page. With JS off,
 * the entrances play on load and nothing stays hidden.
 */
export function revealOnScroll(root: ParentNode = document, { rootMargin = "0px 0px -10% 0px", threshold = 0.1 }: RevealOptions = {}) {
  const items = Array.from(root.querySelectorAll<HTMLElement>(SELECTOR));
  if (typeof IntersectionObserver === "undefined") {
    items.forEach((el) => el.setAttribute("data-entered", ""));
    return () => {};
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-entered", "");
        observer.unobserve(entry.target);
      }
    },
    { rootMargin, threshold },
  );
  items.forEach((el) => observer.observe(el));
  return () => observer.disconnect();
}
