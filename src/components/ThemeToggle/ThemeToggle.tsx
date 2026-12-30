import { useCallback, useEffect, useState } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import {
  MANHART_THEMES,
  DEFAULT_THEME,
  THEME_STORAGE_KEY,
  applyTheme,
  getStoredTheme,
  type ThemeOption,
} from "./theme";
import type { GlitchStrength } from "../../glitch";
import "./theme-toggle.css";

type ThemeGlitch = boolean | GlitchStrength;

interface ThemeToggleBaseProps {
  /** Themes to cycle through, in order. Defaults to the manhart.io set. */
  themes?: ThemeOption[];
  /** Theme used when nothing is persisted. Defaults to `"dark"`. */
  defaultTheme?: string;
  /** localStorage key for persistence. Defaults to `"manhart-theme"`. */
  storageKey?: string;
  /** Called with the new theme name after each switch. */
  onThemeChange?: (theme: string) => void;
  /** Custom label renderer; receives the active theme option. */
  renderLabel?: (theme: ThemeOption) => ReactNode;
  /** Map of theme name -> glyph. When set, the toggle shows the active theme's
   *  icon instead of its label. Pass `MANHART_THEME_ICONS` for the default set. */
  icons?: Record<string, ReactNode>;
  /** Break the whole page up into the next theme on each switch. `true` is "full"; "lite" is one quick tear. A
   *  function gets the theme names and picks per switch. Defaults to false. */
  glitch?: ThemeGlitch | ((next: string, current: string) => ThemeGlitch);
}

export type ThemeToggleProps = ThemeToggleBaseProps &
  Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    keyof ThemeToggleBaseProps | "onClick" | "type"
  >;

/**
 * ThemeToggle — cycles the host document through the manhart.io themes by
 * setting `data-theme` on <html> and persisting the choice. Client-safe
 * (island/RSC boundary friendly): SSR renders the default theme's label, then
 * syncs to the stored preference on mount to avoid a hydration mismatch. The
 * raw apply logic lives in `./theme` so apps can reuse it in a pre-hydration
 * script to prevent a flash of the wrong theme.
 */
export function ThemeToggle({
  themes = MANHART_THEMES,
  defaultTheme = DEFAULT_THEME,
  storageKey = THEME_STORAGE_KEY,
  onThemeChange,
  renderLabel,
  icons,
  glitch = false,
  className = "",
  ...rest
}: ThemeToggleProps) {
  const [theme, setTheme] = useState(defaultTheme);

  // Sync from storage on mount only, so SSR/first-paint markup stays stable.
  useEffect(() => {
    const stored = getStoredTheme(storageKey);
    const initial =
      stored && themes.some((t) => t.name === stored) ? stored : defaultTheme;
    setTheme(initial);
    // Don't persist here: a first-time visitor shouldn't get the default
    // written to storage until they actually interact.
    applyTheme(initial, { storageKey, persist: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Follow theme changes made elsewhere (another toggle, a page that sets its
  // own theme), so the glyph and the next step in the cycle stay right.
  useEffect(() => {
    const root = document.documentElement;
    const observer = new MutationObserver(() => {
      const current = root.getAttribute("data-theme");
      if (current && themes.some((t) => t.name === current)) setTheme(current);
    });
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, [themes]);

  const cycle = useCallback(() => {
    const index = themes.findIndex((t) => t.name === theme);
    const next = themes[(index + 1) % themes.length];
    setTheme(next.name);
    applyTheme(next.name, { storageKey, glitch: typeof glitch === "function" ? glitch(next.name, theme) : glitch });
    onThemeChange?.(next.name);
  }, [theme, themes, storageKey, glitch, onThemeChange]);

  const active = themes.find((t) => t.name === theme) ?? themes[0];
  const classes = ["mui-theme-toggle", className].filter(Boolean).join(" ");

  return (
    <button
      type="button"
      className={classes}
      onClick={cycle}
      aria-label={`Theme: ${active.label}. Activate to switch theme.`}
      {...rest}
    >
      {renderLabel ? (
        renderLabel(active)
      ) : icons && icons[active.name] != null ? (
        <span className="mui-theme-toggle__icon">{icons[active.name]}</span>
      ) : (
        <span className="mui-theme-toggle__label">{active.label}</span>
      )}
    </button>
  );
}
