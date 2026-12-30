// Glitch: the picture breaks up for a moment, a little differently every time.
// `glitch()` does it to one element, `glitchPage()` to the whole screen, usually
// around a theme change. Framework-free (no React), so an Astro <script> can
// import it from "manhart-ui/glitch"; React apps can use "manhart-ui".

/**
 * How hard an element breaks up. 1 is a twitch, for something small like
 * selecting. 2 is interference, for something worth noticing. 3 is a breakup,
 * for something going wrong. 4 is a dark screen coming alive, for an entrance.
 */
export type GlitchLevel = 1 | 2 | 3 | 4;

export interface GlitchOptions {
  /** How long it takes, in ms. Each level has its own default: 220, 360, 480, 1700. */
  duration?: number;
}

/**
 * How hard the whole screen breaks up. "full" is an entrance: it tears, drops out
 * and comes back from a slit. "lite" is one quick tear, for the way back out.
 */
export type GlitchStrength = "full" | "lite";

export interface GlitchPageOptions {
  /** Default "full". */
  strength?: GlitchStrength;
  /** How long it takes, in ms. Default 800, or 360 for "lite". */
  duration?: number;
}

const between = (low: number, high: number) => low + Math.random() * (high - low);
const isStill = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The part of an element that's on screen, as percentages of its height. */
interface View {
  top: number;
  bottom: number;
}

const FULL: View = { top: 0, bottom: 100 };

/** So a glitch on something taller than the screen happens where it can be seen. */
function viewOf(element: Element): View {
  const { top, bottom, height } = element.getBoundingClientRect();
  const from = Math.max(0, -top);
  const to = height - Math.max(0, bottom - innerHeight);
  if (from >= to) return FULL;
  return { top: (from / height) * 100, bottom: (to / height) * 100 };
}

/** Slices of the picture, torn somewhere else every time. */
interface Tear {
  /** Every other slice from the top, and the ones in between. */
  odd: string;
  even: string;
}

function tear(view: View): Tear {
  const count = 7;
  const at = (part: number) => view.top + part * (view.bottom - view.top);
  const cuts = [at(-0.2)];
  // Uneven, but never two in the same place.
  for (let i = 1; i <= count; i++) cuts.push(at((i + between(-0.35, 0.35)) / (count + 1)));
  cuts.push(at(1.2));
  const slices = (first: 0 | 1) => {
    const corners: string[] = [];
    for (let i = first; i < cuts.length - 1; i += 2) {
      const [top, bottom] = [`${cuts[i].toFixed(2)}%`, `${cuts[i + 1].toFixed(2)}%`];
      // Well past the sides, so nothing that slides out is cut off.
      corners.push(`-50% ${top}`, `150% ${top}`, `150% ${bottom}`, `-50% ${bottom}`);
    }
    return `polygon(${corners.join(",")})`;
  };
  return { odd: slices(0), even: slices(1) };
}

/** A strip across the middle of what's on screen. `part` is how much of the height it leaves. */
function slit(view: View, part: number, side = "0"): string {
  const middle = (view.top + view.bottom) / 2;
  const half = ((view.bottom - view.top) * part) / 2;
  return `inset(${(middle - half).toFixed(2)}% ${side} ${(100 - middle - half).toFixed(2)}%)`;
}

const GHOST = "drop-shadow(-3px 0 var(--glitch-ghost))";
const ALARM = "drop-shadow(5px 0 var(--glitch-alarm))";
const ALARM_FLASH = "color-mix(in srgb, var(--glitch-alarm) 25%, var(--surface000))";
/** Swaps dark for light without changing the hue, so a dark picture becomes a bright strip. */
const WHITE_HOT = "invert(1) hue-rotate(180deg)";

/** Sideways by about this many px, to whichever side this glitch starts from. */
type Shift = (px: number) => string;

function shifter(): Shift {
  const side = Math.random() < 0.5 ? -1 : 1;
  return (px) => `${(px * side * between(0.7, 1.3)).toFixed(1)}px 0`;
}

/** One moment of a glitch. Anything left out is as it is at rest. */
interface Frame {
  offset?: number;
  clipPath?: string;
  translate?: string;
  /** Added after the element's own filter. */
  filter?: string;
  /** Times the element's own opacity. */
  opacity?: number;
  backgroundColor?: string;
}

interface Level {
  duration: number;
  /**
   * Showing half the slices, then the other half, moved the other way, looks
   * like all of them sliding.
   */
  frames: (tear: Tear, shift: Shift, view: View) => Frame[];
}

const LEVELS: Record<GlitchLevel, Level> = {
  // Like the one NVG gives headings and buttons every so often.
  1: {
    duration: 220,
    frames: (_, shift) => [
      { translate: shift(1.5), filter: GHOST },
      { offset: 0.2, translate: shift(-0.9), filter: GHOST },
      { offset: 0.42 },
      { offset: 0.8, opacity: 0.8 },
      {},
    ],
  },
  2: {
    duration: 360,
    frames: ({ odd, even }, shift) => [
      { clipPath: odd, translate: shift(7) },
      { offset: 0.13, clipPath: even, translate: shift(-5) },
      { offset: 0.26, clipPath: odd, translate: shift(-9), opacity: 0.8 },
      { offset: 0.4, translate: shift(3), filter: GHOST },
      { offset: 0.54, opacity: 0.55 },
      { offset: 0.68 },
      { offset: 0.82, opacity: 0.8 },
      {},
    ],
  },
  3: {
    duration: 480,
    frames: ({ odd, even }, shift) => [
      { clipPath: odd, translate: shift(18), filter: ALARM },
      { offset: 0.1, clipPath: even, translate: shift(-14), filter: ALARM },
      { offset: 0.2, opacity: 0 },
      { offset: 0.33, clipPath: even, translate: shift(10) },
      { offset: 0.43, clipPath: odd, translate: shift(-22), filter: ALARM },
      { offset: 0.54, translate: shift(4), filter: ALARM, backgroundColor: ALARM_FLASH },
      { offset: 0.7, opacity: 0.6 },
      { offset: 0.85 },
      {},
    ],
  },
  // A bright slit opens, then the picture catches, drops out, slips and holds.
  4: {
    duration: 1700,
    frames: ({ odd, even }, shift, view) => [
      { opacity: 0 },
      { offset: 0.1, clipPath: slit(view, 0.004, "38%"), filter: WHITE_HOT },
      { offset: 0.13, clipPath: slit(view, 0.004), filter: WHITE_HOT },
      { offset: 0.18, clipPath: slit(view, 0.05), filter: WHITE_HOT, opacity: 0.8 },
      { offset: 0.21, opacity: 0 },
      { offset: 0.29, clipPath: odd, translate: shift(40), opacity: 0.45 },
      { offset: 0.33, clipPath: even, translate: shift(-28), opacity: 0.35 },
      { offset: 0.37, opacity: 0.05 },
      { offset: 0.45, translate: "0 5%", opacity: 0.4 },
      { offset: 0.49, translate: "0 -3%", opacity: 0.5 },
      { offset: 0.53, clipPath: even, translate: shift(22), opacity: 0.6 },
      { offset: 0.57, opacity: 0.15 },
      { offset: 0.65, opacity: 0.7 },
      { offset: 0.73, clipPath: odd, translate: shift(-14), opacity: 0.85 },
      { offset: 0.76, clipPath: even, translate: shift(9), opacity: 0.85 },
      { offset: 0.79 },
      { offset: 0.86, translate: shift(3), opacity: 0.75 },
      { offset: 0.89, translate: shift(-2) },
      { offset: 0.92 },
      {},
    ],
  },
};

interface Rest {
  clipPath: string;
  translate: string;
  filter: string;
  opacity: number;
  backgroundColor: string;
}

/**
 * Fills in what each frame leaves out, or it would slide on to the next one that
 * has it. Each frame holds until the next.
 */
function toKeyframes(frames: Frame[], rest: Rest): Keyframe[] {
  const { backgroundColor, ...always } = rest;
  // Left alone unless it's used, so a hover or selected colour can still fade in.
  const paints = frames.some((frame) => frame.backgroundColor);
  return frames.map(({ filter, opacity = 1, ...frame }) => ({
    ...always,
    ...(paints && { backgroundColor }),
    ...frame,
    filter: [rest.filter, filter].filter((part) => part && part !== "none").join(" ") || "none",
    opacity: rest.opacity * opacity,
    easing: "steps(1)",
  }));
}

const NAME = "mui-glitch-";
const LONGEST_STILL = 480; // ms, under reduced motion

/**
 * Glitches an element once, never quite the same way twice. Clicks still get
 * through. One that's already playing is only cut short by a stronger one, so a
 * lot happening at once can't make it strobe; then there's nothing to return.
 * Under reduced motion it only brightens.
 */
export function glitch(element: Element, level: GlitchLevel, options: GlitchOptions = {}): Animation | null {
  const playing = element.getAnimations().filter(({ id }) => id.startsWith(NAME));
  if (playing.some(({ id }) => Number(id.slice(NAME.length)) >= level)) return null;
  for (const animation of playing) animation.cancel();

  const { frames, duration: usual } = LEVELS[level];
  const { duration = usual } = options;
  const id = NAME + level;
  const { clipPath, translate, filter, opacity, backgroundColor } = getComputedStyle(element);
  if (isStill()) {
    const own = filter === "none" ? "" : `${filter} `;
    return element.animate(
      [{ filter: `${own}brightness(${1 + level * 0.25})` }, { filter: `${own}brightness(1)` }],
      { id, duration: Math.min(duration, LONGEST_STILL), easing: "ease-out" },
    );
  }
  const view = viewOf(element);
  const rest = { clipPath, translate, filter, opacity: Number(opacity), backgroundColor };
  return element.animate(toKeyframes(frames(tear(view), shifter(), view), rest), { id, duration });
}

/** What's behind the pictures. */
const BACKDROP = "--glitch-backdrop";
const PICTURE: Rest = { clipPath: "none", translate: "none", filter: "none", opacity: 1, backgroundColor: "transparent" };

interface PageGlitch {
  duration: number;
  /** The old screen, and the new one on top of it. */
  frames: (tear: Tear, shift: Shift) => { before: Frame[]; after: Frame[] };
}

const PAGE: Record<GlitchStrength, PageGlitch> = {
  // The old screen tears into the new one, drops out, and the new one comes up
  // from a slit. No part of the screen goes dark and back more than twice, since
  // from a dark theme to a light one that's a flash.
  full: {
    duration: 800,
    frames: ({ odd, even }, shift) => ({
      before: [
        { translate: shift(14) },
        { offset: 0.08, translate: shift(-24), filter: "contrast(1.4)" },
        { offset: 0.22, translate: shift(12) },
        { offset: 0.32, opacity: 0 },
        { opacity: 0 },
      ],
      after: [
        { opacity: 0 },
        { offset: 0.14, clipPath: odd, translate: shift(36) },
        { offset: 0.22, clipPath: even, translate: shift(-30) },
        { offset: 0.32, opacity: 0 },
        { offset: 0.4, clipPath: slit(FULL, 0.006), filter: WHITE_HOT },
        { offset: 0.47, clipPath: slit(FULL, 0.06), filter: WHITE_HOT },
        { offset: 0.53, clipPath: odd, translate: shift(26) },
        { offset: 0.61, translate: "0 2%", opacity: 0.8 },
        { offset: 0.69, translate: shift(-14), filter: "contrast(1.4)" },
        { offset: 0.78, translate: shift(5) },
        { offset: 0.88 },
        {},
      ],
    }),
  },
  // The old screen slips, the new one tears through it once, and it settles. Every
  // part changes once and never goes back, so there's no flash at all.
  lite: {
    duration: 360,
    frames: ({ odd }, shift) => ({
      before: [
        { translate: shift(8) },
        { offset: 0.22, translate: shift(-6) },
        { offset: 0.52, opacity: 0 },
        { opacity: 0 },
      ],
      after: [
        { opacity: 0 },
        { offset: 0.22, clipPath: odd, translate: shift(20) },
        { offset: 0.52, translate: shift(-9) },
        { offset: 0.7, translate: shift(3) },
        { offset: 0.86 },
        {},
      ],
    }),
  },
};

let page: ViewTransition | null = null;

/**
 * Breaks up the whole screen, fixed headers and all, and runs `update` in the
 * middle of it: the old screen tears into the new one. Without an `update`, the
 * same screen comes back. Resolves when it's over.
 *
 * `update` always runs, exactly once, but in the next frame rather than at once.
 * It runs by itself, with nothing to see, under reduced motion and in a browser
 * without view transitions, and while another page glitch is still playing.
 */
export async function glitchPage(update: () => void = () => {}, options: GlitchPageOptions = {}): Promise<void> {
  if (page) {
    // After the one before it, so the last call always wins.
    await page.updateCallbackDone;
    update();
    return;
  }
  if (isStill() || !document.startViewTransition) {
    update();
    return;
  }

  const root = document.documentElement;
  root.setAttribute("data-glitch-page", ""); // Styled in tokens.css (_system.scss).
  const transition = document.startViewTransition(() => {
    update();
    skipPowerOn();
    // From <body>, since a theme can be a class there, and then <html> has another theme's.
    root.style.setProperty(BACKDROP, getComputedStyle(document.body).getPropertyValue("--surface000"));
  });
  page = transition;
  const playing: Animation[] = [];
  try {
    // Rejects if there's nothing to show, like in a hidden tab. The update still ran.
    const canPlay = await transition.ready.then(
      () => true,
      () => false,
    );
    if (canPlay) {
      const { frames: pageFrames, duration: usual } = PAGE[options.strength ?? "full"];
      const { duration = usual } = options;
      const { before, after } = pageFrames(tear(FULL), shifter());
      const play = (frames: Frame[], pseudoElement: string) =>
        playing.push(root.animate(toKeyframes(frames, PICTURE), { duration, fill: "both", pseudoElement }));
      play(before, "::view-transition-old(root)");
      play(after, "::view-transition-new(root)");
    }
    await transition.finished;
  } finally {
    page = null;
    // They'd still hold their last frame, and hide the old picture in the app's next view transition.
    for (const animation of playing) animation.cancel();
    root.removeAttribute("data-glitch-page");
    root.style.removeProperty(BACKDROP);
  }
}

/** NVG powers on by itself when it's applied (_nvg.scss), which would play over the glitch. */
function skipPowerOn() {
  for (const animation of document.getAnimations()) {
    if (animation instanceof CSSAnimation && animation.animationName === "nvg-power-on") animation.finish();
  }
}
