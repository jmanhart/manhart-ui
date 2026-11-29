import { useEffect, useRef, useState } from "react";
import type { HTMLAttributes, MouseEvent as ReactMouseEvent } from "react";
import "./table-of-contents.css";

export interface TocItem {
  /** Target element id (the link points at `#id`). */
  id: string;
  /** Visible label. */
  label: string;
}

interface TocBaseProps {
  /**
   * Explicit items. Omit to auto-collect from elements matching `selector`
   * (each collected element must have an `id`; its label comes from
   * `data-toc-title` or its text content).
   */
  items?: TocItem[];
  /** Selector for headings to collect when `items` is omitted. */
  selector?: string;
  /** IntersectionObserver rootMargin for active-section detection. */
  rootMargin?: string;
  /** Smooth-scroll to the target on click. */
  smooth?: boolean;
  ariaLabel?: string;
}

export type TableOfContentsProps = TocBaseProps &
  Omit<HTMLAttributes<HTMLElement>, keyof TocBaseProps>;

/**
 * TableOfContents — the shared scroll-spy navigation primitive. Auto-discovers
 * headings (or takes explicit `items`), highlights the section in view via an
 * IntersectionObserver, and smooth-scrolls on click. Styling is token-driven,
 * so it adapts across every theme. Renders nothing when there are no items.
 * Positioning (sticky rail, etc.) belongs to the surrounding layout.
 */
export function TableOfContents({
  items,
  selector = "[data-toc-title]",
  rootMargin = "-20% 0px -60% 0px",
  smooth = true,
  ariaLabel = "Table of contents",
  className = "",
  ...rest
}: TableOfContentsProps) {
  const [collected, setCollected] = useState<TocItem[]>(items ?? []);
  const [activeId, setActiveId] = useState<string | null>(null);
  const smoothRef = useRef(smooth);
  smoothRef.current = smooth;

  // Collect headings from the DOM when no explicit items were given.
  useEffect(() => {
    if (items != null || typeof document === "undefined") return;
    const found: TocItem[] = [];
    document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
      if (!el.id) return;
      found.push({ id: el.id, label: el.dataset.tocTitle ?? el.textContent ?? el.id });
    });
    setCollected(found);
  }, [items, selector]);

  // Highlight the section currently in view.
  useEffect(() => {
    if (collected.length === 0 || typeof IntersectionObserver === "undefined") return;
    const targets = collected
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el != null);
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin, threshold: 0 },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [collected, rootMargin]);

  if (collected.length === 0) return null;

  function handleClick(event: ReactMouseEvent<HTMLAnchorElement>, id: string) {
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: smoothRef.current ? "smooth" : "auto", block: "start" });
    setActiveId(id);
  }

  const classes = ["mui-toc", className].filter(Boolean).join(" ");

  return (
    <nav className={classes} aria-label={ariaLabel} {...rest}>
      <ul className="mui-toc__list">
        {collected.map((item) => {
          const active = item.id === activeId;
          return (
            <li key={item.id} className="mui-toc__item">
              <a
                className={"mui-toc__link" + (active ? " mui-toc__link--active" : "")}
                href={`#${item.id}`}
                aria-current={active ? "true" : undefined}
                onClick={(event) => handleClick(event, item.id)}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
