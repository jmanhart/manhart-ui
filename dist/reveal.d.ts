interface RevealOptions {
    /** IntersectionObserver rootMargin. Default "0px 0px -10% 0px": starts a little before the bottom edge. */
    rootMargin?: string;
    /** How much of the element must show. Default 0.1. */
    threshold?: number;
}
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
declare function revealOnScroll(root?: ParentNode, { rootMargin, threshold }?: RevealOptions): () => void;

export { type RevealOptions, revealOnScroll };
