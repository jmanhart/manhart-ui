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

/** Quiet period after the last scroll event that ends a click's scroll lock. */
const SCROLL_SETTLE_MS = 150;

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
  const [collected, setCollected] = useState<TocItem[]>([]);
  const [targets, setTargets] = useState<HTMLElement[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const smoothRef = useRef(smooth);
  smoothRef.current = smooth;
  const itemsRef = useRef(items);
  itemsRef.current = items;
  // Ends the scroll lock of the last click (see handleClick); null when unlocked.
  const releaseRef = useRef<(() => void) | null>(null);

  const list = items ?? collected;
  const auto = items == null;
  const itemsKey = items?.map((item) => item.id).join("\u0000");

  // Resolve the target elements — and, when auto-collecting, the items — and
  // keep them in sync with the DOM: headings rendered, renamed or replaced
  // after mount are picked up on the next frame.
  useEffect(() => {
    if (typeof document === "undefined") return;
    const sync = () => {
      let els: HTMLElement[];
      if (auto) {
        els = Array.from(document.querySelectorAll<HTMLElement>(selector)).filter((el) => el.id);
        const found = els.map((el) => ({
          id: el.id,
          label: el.dataset.tocTitle ?? el.textContent ?? el.id,
        }));
        setCollected((prev) =>
          prev.length === found.length &&
          prev.every((item, i) => item.id === found[i].id && item.label === found[i].label)
            ? prev
            : found,
        );
      } else {
        els = (itemsRef.current ?? [])
          .map((item) => document.getElementById(item.id))
          .filter((el): el is HTMLElement => el != null);
      }
      setTargets((prev) =>
        prev.length === els.length && prev.every((el, i) => el === els[i]) ? prev : els,
      );
    };
    sync();
    if (typeof MutationObserver === "undefined") return;
    let frame = 0;
    const observer = new MutationObserver(() => {
      if (frame === 0) frame = requestAnimationFrame(() => {
        frame = 0;
        sync();
      });
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["id", "data-toc-title"],
    });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [auto, selector, itemsKey]);

  // Highlight the section being read: the first target inside the
  // rootMargin band, else the last one scrolled above it, else none.
  useEffect(() => {
    if (targets.length === 0 || typeof IntersectionObserver === "undefined") return;
    const ordered = [...targets].sort((a, b) =>
      a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1,
    );
    const inBand = new Set<Element>();
    let bandTop = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) inBand.add(entry.target);
          else inBand.delete(entry.target);
          if (entry.rootBounds) bandTop = entry.rootBounds.top;
        }
        if (releaseRef.current) return;
        const current = ordered.find((el) => inBand.has(el));
        if (current) {
          setActiveId(current.id);
          return;
        }
        let above: string | null = null;
        for (const el of ordered) {
          if (el.getBoundingClientRect().top >= bandTop) break;
          above = el.id;
        }
        setActiveId(above);
      },
      { rootMargin, threshold: 0 },
    );
    ordered.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [targets, rootMargin]);

  useEffect(() => () => releaseRef.current?.(), []);

  if (list.length === 0) return null;

  function handleClick(event: ReactMouseEvent<HTMLAnchorElement>, id: string) {
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    setActiveId(id);
    // Hold the clicked item active until the scroll settles, so sections the
    // scroll passes over (or one it can't reach the band of) don't steal it.
    releaseRef.current?.();
    let timer = 0;
    const onScroll = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(release, SCROLL_SETTLE_MS);
    };
    const release = () => {
      window.clearTimeout(timer);
      document.removeEventListener("scroll", onScroll, true);
      releaseRef.current = null;
    };
    releaseRef.current = release;
    document.addEventListener("scroll", onScroll, { capture: true, passive: true });
    onScroll();
    target.scrollIntoView({ behavior: smoothRef.current ? "smooth" : "auto", block: "start" });
  }

  const classes = ["mui-toc", className].filter(Boolean).join(" ");

  return (
    <nav className={classes} aria-label={ariaLabel} {...rest}>
      <ul className="mui-toc__list">
        {list.map((item) => {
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
