// Theme application logic, shared by <ThemeToggle> and by apps that need to
// apply the stored theme before hydration (inline <head> script) to avoid a
// flash. Keeping it here is the single source of truth so the two never drift.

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
}

/**
 * Apply a theme by setting `data-theme` on <html>, momentarily adding the
 * `theme-transitioning` class so colours snap instead of animating. No-op on
 * the server. Returns the applied theme name.
 */
export function applyTheme(name: string, options: ApplyThemeOptions = {}): string {
  if (typeof document === "undefined") return name;

  const { storageKey = THEME_STORAGE_KEY, persist = true, transition = true } =
    options;
  const root = document.documentElement;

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

  if (persist) {
    try {
      localStorage.setItem(storageKey, name);
    } catch {
      /* storage unavailable (private mode, blocked) — ignore */
    }
  }

  return name;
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
