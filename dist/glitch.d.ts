/**
 * How hard an element breaks up. 1 is a twitch, for something small like
 * selecting. 2 is interference, for something worth noticing. 3 is a breakup,
 * for something going wrong. 4 is a dark screen coming alive, for an entrance.
 */
type GlitchLevel = 1 | 2 | 3 | 4;
interface GlitchOptions {
    /** How long it takes, in ms. Each level has its own default: 220, 360, 480, 1700. */
    duration?: number;
}
/**
 * How hard the whole screen breaks up. "full" is an entrance: it tears, drops out
 * and comes back from a slit. "lite" is one quick tear, for the way back out.
 */
type GlitchStrength = "full" | "lite";
interface GlitchPageOptions {
    /** Default "full". */
    strength?: GlitchStrength;
    /** How long it takes, in ms. Default 800, or 360 for "lite". */
    duration?: number;
}
/**
 * Glitches an element once, never quite the same way twice. Clicks still get
 * through. One that's already playing is only cut short by a stronger one, so a
 * lot happening at once can't make it strobe; then there's nothing to return.
 * Under reduced motion it only brightens.
 */
declare function glitch(element: Element, level: GlitchLevel, options?: GlitchOptions): Animation | null;
/**
 * Breaks up the whole screen, fixed headers and all, and runs `update` in the
 * middle of it: the old screen tears into the new one. Without an `update`, the
 * same screen comes back. Resolves when it's over.
 *
 * `update` always runs, exactly once, but in the next frame rather than at once.
 * It runs by itself, with nothing to see, under reduced motion and in a browser
 * without view transitions, and while another page glitch is still playing.
 */
declare function glitchPage(update?: () => void, options?: GlitchPageOptions): Promise<void>;

export { type GlitchLevel, type GlitchOptions, type GlitchPageOptions, type GlitchStrength, glitch, glitchPage };
