import type { ReactNode } from "react";
import { SunIcon, MoonIcon, MetalIcon, OrangeIcon, NvgIcon } from "../icons";

/**
 * Default glyph per manhart theme, for `<ThemeToggle icons={MANHART_THEME_ICONS} />`.
 * Keyed by theme name; sized a touch larger than the toggle's text. Opt-in, so
 * importing ThemeToggle alone never pulls these icons into the bundle.
 */
export const MANHART_THEME_ICONS: Record<string, ReactNode> = {
  light: <SunIcon size={18} />,
  dark: <MoonIcon size={18} />,
  metal: <MetalIcon size={18} />,
  orange: <OrangeIcon size={18} />,
  nvg: <NvgIcon size={18} />,
};
