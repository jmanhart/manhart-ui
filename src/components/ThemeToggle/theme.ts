// Theme application logic, shared by <ThemeToggle> and by apps that need to
// apply the stored theme before hydration (inline <head> script) to avoid a
// flash. Keeping it here is the single source of truth so the two never drift.

import { glitchPage } from "../../glitch";
import type { GlitchStrength } from "../../glitch";

export interface ThemeOption {
  /** Value written to `data-theme` on <html> and persisted to storage. */
  name: string;
  /** Human-readable label shown in the toggle. */
  label: string;
}

/**
 * The canonical manhart.io theme set, mirroring `themes.json`. `light` is the
 * `:root` default; `dark` is the product default (first on cycle).
 */
export const MANHART_THEMES: ThemeOption[] = [
  { name: "dark", label: "Dark" },
  { name: "orange", label: "Orange" },
  { name: "metal", label: "Metal" },
  { name: "nvg", label: "NVG" },
  { name: "light", label: "Light" },
];

/** Product default — not the CSS `:root` default (which is `light`). */
export const DEFAULT_THEME = "dark";

export const THEME_STORAGE_KEY = "manhart-theme";

export interface ApplyThemeOptions {
  storageKey?: string;
  /** Persist the choice to localStorage. Defaults to true. */
  persist?: boolean;
  /** Suppress CSS transitions during the swap (instant snap). Defaults to true. */
  transition?: boolean;
  /** Break the whole page up into the new theme, in place of any exit. `true` is "full". Defaults to false. */
  glitch?: boolean | GlitchStrength;
}

// A theme exit in progress: the timer that will swap to the next theme.
let pendingExit: number | undefined;

/** The current theme's `--theme-exit-duration`, in ms (0 when none or reduced motion). */
function exitDuration(root: HTMLElement): number {
  if (typeof getComputedStyle !== "function") return 0;
  if (typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches) return 0;
  const value = getComputedStyle(root).getPropertyValue("--theme-exit-duration").trim();
  const ms = parseFloat(value);
  if (!ms) return 0;
  return value.endsWith("ms") ? ms : ms * 1000;
}

/**
 * Apply a theme by setting `data-theme` on <html>, momentarily adding the
 * `theme-transitioning` class so colours snap instead of animating. No-op on
 * the server. Returns the applied theme name.
 *
 * A theme that sets `--theme-exit-duration` (NVG) gets `data-theme-exit` on
 * <html> for that long first, so its CSS can play a power-off, then the swap
 * happens. Calling again during an exit finishes it at once.
 *
 * With `glitch`, the page breaks up into the new theme instead (`glitchPage`),
 * and the swap happens in the next frame.
 */
export function applyTheme(name: string, options: ApplyThemeOptions = {}): string {
  if (typeof document === "undefined") return name;

  const { storageKey = THEME_STORAGE_KEY, persist = true, transition = true, glitch = false } =
    options;
  const root = document.documentElement;

  if (persist) {
    try {
      localStorage.setItem(storageKey, name);
    } catch {
      /* storage unavailable (private mode, blocked) — ignore */
    }
  }

  if (pendingExit !== undefined) {
    window.clearTimeout(pendingExit);
    pendingExit = undefined;
    root.removeAttribute("data-theme-exit");
  } else if (glitch && root.getAttribute("data-theme") !== name) {
    void glitchPage(() => swap(root, name, transition), { strength: glitch === true ? "full" : glitch });
    return name;
  } else if (transition && root.getAttribute("data-theme") !== name) {
    const exit = exitDuration(root);
    if (exit > 0) {
      root.setAttribute("data-theme-exit", "");
      pendingExit = window.setTimeout(() => {
        pendingExit = undefined;
        root.removeAttribute("data-theme-exit");
        swap(root, name, transition);
      }, exit);
      return name;
    }
  }

  swap(root, name, transition);
  return name;
}

function swap(root: HTMLElement, name: string, transition: boolean) {
  if (transition) root.classList.add("theme-transitioning");
  root.setAttribute("data-theme", name);
  if (transition) {
    // Force a reflow so the attribute swap takes effect with transitions off,
    // then re-enable them on the next frame.
    void root.offsetHeight;
    if (typeof requestAnimationFrame === "function") {
      requestAnimationFrame(() => root.classList.remove("theme-transitioning"));
    } else {
      root.classList.remove("theme-transitioning");
    }
  }
}

/** Read the persisted theme, or null if none/unavailable. */
export function getStoredTheme(storageKey: string = THEME_STORAGE_KEY): string | null {
  if (typeof localStorage === "undefined") return null;
  try {
    return localStorage.getItem(storageKey);
  } catch {
    return null;
  }
}
