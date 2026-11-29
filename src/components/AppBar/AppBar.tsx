import { useEffect, useState } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./app-bar.css";

export interface AppBarLink {
  label: ReactNode;
  href: string;
  active?: boolean;
}

interface AppBarBaseProps {
  /** Logo or wordmark node, rendered on the left. */
  brand?: ReactNode;
  /** Navigation links, rendered in the desktop row and the mobile overlay. */
  links?: AppBarLink[];
  /** Trailing content (e.g. a ThemeToggle), rendered on the right. */
  actions?: ReactNode;
}

export type AppBarProps = AppBarBaseProps &
  Omit<HTMLAttributes<HTMLElement>, keyof AppBarBaseProps>;

/**
 * AppBar — the shared sticky header/nav primitive. A composable shell with
 * three zones (brand, links, actions) plus a mobile hamburger that toggles a
 * full-screen overlay. App-specific brand, links and actions come in as props,
 * nothing is hardcoded. Styling is driven entirely by manhart-ui tokens, so it
 * adapts across every theme the host app loads.
 */
export function AppBar({
  brand,
  links = [],
  actions,
  className = "",
  ...rest
}: AppBarProps) {
  const [open, setOpen] = useState(false);

  // Escape closes the overlay. Listener only lives while open; SSR-guarded.
  useEffect(() => {
    if (!open || typeof document === "undefined") return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const classes = ["mui-app-bar", className].filter(Boolean).join(" ");

  return (
    <header className={classes} {...rest}>
      {brand != null && <div className="mui-app-bar__brand">{brand}</div>}

      {links.length > 0 && (
        <nav className="mui-app-bar__links" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="mui-app-bar__link"
              aria-current={link.active ? "page" : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}

      <div className="mui-app-bar__actions">
        {actions}
        {links.length > 0 && (
          <button
            type="button"
            className="mui-app-bar__burger"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
          </button>
        )}
      </div>

      {open && (
        <div className="mui-app-bar__overlay" role="dialog" aria-modal="true">
          <div className="mui-app-bar__overlay-top">
            <button
              type="button"
              className="mui-app-bar__burger"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="18" y1="6" x2="6" y2="18" />
              </svg>
            </button>
          </div>
          <nav className="mui-app-bar__overlay-links" aria-label="Primary">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="mui-app-bar__link"
                aria-current={link.active ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </nav>
          {actions != null && (
            <div className="mui-app-bar__overlay-actions">{actions}</div>
          )}
        </div>
      )}
    </header>
  );
}
