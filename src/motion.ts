// Motion tokens as JS values — the same durations and easings as the CSS
// tokens in src/tokens/_motion.scss (--duration-*, --ease-*), in the shape
// Framer Motion / `motion` expects: seconds, and cubic-bezier control points.
// Keep the two in sync: CSS for transitions, these for JS-driven animation.

const duration = {
  /** 180ms — state changes: hover, focus, toggles, colour. */
  fast: 0.18,
  /** 300ms — enter / exit: overlays, menus, progress. */
  medium: 0.3,
  /** 400ms — large surfaces, image fade-ins. */
  slow: 0.4,
  /** 800ms — one turn of a loading spinner (loop). */
  spin: 0.8,
  /** 1.5s — one sweep of a skeleton shimmer (loop). */
  shimmer: 1.5,
  /** 40ms — gap between items entering one after another (`staggerChildren`). */
  stagger: 0.04,
} as const;

const ease = {
  /** CSS `ease` — state changes (default). */
  standard: [0.25, 0.1, 0.25, 1],
  /** Entering: fast start, soft landing. */
  out: [0.16, 1, 0.3, 1],
  /** Leaving: gentle start, quick exit. */
  in: [0.7, 0, 0.84, 0],
  /** Moving between two places. */
  inOut: [0.65, 0, 0.35, 1],
  /** Light spring as a curve: overshoots ~5% and settles (CSS `--ease-spring`). */
  spring: [0.34, 1.4, 0.64, 1],
} as const;

export type MotionDuration = keyof typeof duration;
export type MotionEase = keyof typeof ease;

/**
 * The kit's motion values for JS-driven animation, e.g. with Framer Motion:
 * `<motion.div transition={motionTokens.enter} />`. Named `motionTokens` so it
 * never clashes with Framer's own `motion` export.
 * Pair with Framer's `useReducedMotion()` (or `MotionConfig reducedMotion="user"`)
 * so they respect the OS setting like the CSS tokens do.
 */
export const motionTokens = {
  duration,
  ease,
  /** Hover / focus / toggle state changes. */
  state: { duration: duration.fast, ease: ease.standard },
  /** Something appearing: menus, toasts, overlays. */
  enter: { duration: duration.medium, ease: ease.out },
  /** Something leaving. Slightly quicker than entering. */
  exit: { duration: duration.fast, ease: ease.in },
  /** Moving or resizing between two positions. */
  move: { duration: duration.medium, ease: ease.inOut },
  /** A real physics spring with a little give — for drags, toggles, playful
   *  arrivals. Settles in about `duration.slow`. */
  spring: { type: "spring", bounce: 0.25, duration: duration.slow },
} as const;
