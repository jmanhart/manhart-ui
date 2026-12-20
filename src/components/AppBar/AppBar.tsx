import { useEffect, useRef, useState } from "react";
import type { HTMLAttributes, MouseEvent as ReactMouseEvent, ReactNode } from "react";
import "./app-bar.css";

export interface AppBarLink {
  label: ReactNode;
  href: string;
  /** Marks the link as current (sets `aria-current="page"`). */
  active?: boolean;
  /** Opens in a new tab with safe rel. */
  external?: boolean;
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

const CloseGlyph = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <line x1="6" y1="6" x2="18" y2="18" />
    <line x1="18" y1="6" x2="6" y2="18" />
  </svg>
);

/**
 * AppBar — the shared sticky header/nav primitive. A composable shell with
 * three zones (brand, links, actions) plus a mobile hamburger that toggles a
 * full-screen overlay. The overlay locks body scroll, traps focus, and closes
 * on Escape, backdrop click, or link click. App-specific brand, links and
 * actions come in as props. Styling is token-driven, so it adapts across every
 * theme the host app loads.
 */
export function AppBar({
  brand,
  links = [],
  actions,
  className = "",
  ...rest
}: AppBarProps) {
  const [open, setOpen] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  // While the overlay is open: lock body scroll, move focus in, trap Tab, and
  // close on Escape; on close, return focus to the hamburger. All listeners
  // live only while open and are SSR-guarded.
  useEffect(() => {
    if (!open || typeof document === "undefined") return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusables = () =>
      Array.from(
        overlayRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        ) ?? [],
      );
    focusables()[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      burgerRef.current?.focus();
    };
  }, [open]);

  const classes = ["mui-app-bar", className].filter(Boolean).join(" ");
  const linkAttrs = (link: AppBarLink) =>
    link.external ? { target: "_blank", rel: "noopener noreferrer" } : {};

  const closeOnBackdrop = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) setOpen(false);
  };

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
              {...linkAttrs(link)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}

      <div className="mui-app-bar__actions">
        {/* While the overlay is open, actions render there instead — never twice. */}
        {!open && actions}
        {links.length > 0 && (
          <button
            type="button"
            ref={burgerRef}
            className="mui-app-bar__burger"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
          </button>
        )}
      </div>

      {open && (
        <div
          className="mui-app-bar__overlay"
          role="dialog"
          aria-modal="true"
          ref={overlayRef}
          onClick={closeOnBackdrop}
        >
          <div className="mui-app-bar__overlay-top">
            <button
              type="button"
              className="mui-app-bar__burger"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              {CloseGlyph}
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
                {...linkAttrs(link)}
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
