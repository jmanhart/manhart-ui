import {
  useEffect,
  useRef,
  type ElementType,
  type HTMLAttributes,
  type LiHTMLAttributes,
  type ReactNode,
} from "react";
import "./timeline.css";

export type TimelineVariant = "rail" | "alternating";
export type TimelineWeight = "micro" | "minor" | "major";

export interface TimelineProps extends HTMLAttributes<HTMLOListElement> {
  /**
   * `rail` — one line down the left edge, content to the right (manhart.io's
   * resume). `alternating` — a centred line with items alternating left and
   * right (manhart.io's main page); collapses to `rail` on narrow screens.
   */
  variant?: TimelineVariant;
  /** Put each item's content on a Card surface; dots still align to the titles. */
  card?: boolean;
  /** Close the line with a small dot below the last item. */
  endCap?: boolean;
  /** Fill the line and the dots as the page scrolls past them (scroll-linked). */
  progress?: boolean;
  /** Fade each item up as it scrolls into view. Off under reduced motion. */
  reveal?: boolean;
  children?: ReactNode;
}

/**
 * Timeline — a vertical line of dated events. Ported from manhart.io: the
 * resume (`rail`) and the main page (`alternating`). Compose `TimelineItem`s
 * inside. SSR-safe: the line and dots are pure CSS; `progress` and `reveal`
 * enhance after hydration and never hide content without JavaScript.
 */
export function Timeline({
  variant = "rail",
  card = false,
  endCap = false,
  progress = false,
  reveal = false,
  className = "",
  children,
  ...rest
}: TimelineProps) {
  const ref = useRef<HTMLOListElement>(null);

  // Scroll-linked fill: the line fills down to the viewport's midline and each
  // dot it passes turns active. Measured from the dots, so any layout works;
  // drawn by CSS from two custom properties (no extra element inside the <ol>).
  useEffect(() => {
    const root = ref.current;
    if (!progress || !root) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const dots = root.querySelectorAll<HTMLElement>(":scope > li > .mui-timeline__dot");
      if (!dots.length) return;
      const box = root.getBoundingClientRect();
      const centre = (d: HTMLElement) => {
        const r = d.getBoundingClientRect();
        return r.top + r.height / 2;
      };
      const start = centre(dots[0]);
      const end = centre(dots[dots.length - 1]);
      const edge = window.innerHeight / 2;
      root.style.setProperty("--mui-timeline-fill-top", `${start - box.top}px`);
      root.style.setProperty("--mui-timeline-fill", `${Math.max(0, Math.min(edge, end) - start)}px`);
      dots.forEach((d) => d.classList.toggle("mui-timeline__dot--active", centre(d) <= edge));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    // Capture phase so scrolling inside any scroll container also updates.
    window.addEventListener("scroll", schedule, { passive: true, capture: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule, { capture: true });
      window.removeEventListener("resize", schedule);
    };
  }, [progress, children]);

  // Reveal: items already on screen stay put; the rest fade up on entry.
  useEffect(() => {
    const root = ref.current;
    if (!reveal || !root || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = [...root.querySelectorAll<HTMLElement>(":scope > .mui-timeline__item")];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("mui-timeline__item--visible");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
    );
    for (const item of items) {
      if (item.getBoundingClientRect().top < window.innerHeight) {
        item.classList.add("mui-timeline__item--visible");
      } else {
        io.observe(item);
      }
    }
    root.classList.add("mui-timeline--reveal");
    return () => {
      io.disconnect();
      root.classList.remove("mui-timeline--reveal");
    };
  }, [reveal, children]);

  const classes = ["mui-timeline", `mui-timeline--${variant}`, card && "mui-timeline--card", progress && "mui-timeline--progress", className]
    .filter(Boolean)
    .join(" ");

  return (
    <ol ref={ref} className={classes} {...rest}>
      {children}
      {endCap && (
        <li className="mui-timeline__cap" aria-hidden="true">
          <span className="mui-timeline__dot mui-timeline__dot--minor" />
        </li>
      )}
    </ol>
  );
}

export interface TimelineItemProps extends Omit<LiHTMLAttributes<HTMLLIElement>, "title"> {
  /** The event: a company, a version, a milestone. */
  title: ReactNode;
  /** Heading element for the title. Default `h3`. */
  titleAs?: ElementType;
  /** Link the title. */
  href?: string;
  /** Secondary line under the title — a date range, a location. */
  meta?: ReactNode;
  /** Dot size: `micro` 8px, `minor` 12px (default), `major` 32px with `icon`. */
  weight?: TimelineWeight;
  /** Icon or logo inside a `major` dot (an icon component, inherits colour). */
  icon?: ReactNode;
  /** Body: roles, bullets, notes, media. */
  children?: ReactNode;
}

/** TimelineItem — one event in a `Timeline`: a dot on the line, title, meta and body. */
export function TimelineItem({
  title,
  titleAs: Title = "h3",
  href,
  meta,
  weight = "minor",
  icon,
  className = "",
  children,
  ...rest
}: TimelineItemProps) {
  const classes = ["mui-timeline__item", `mui-timeline__item--${weight}`, className]
    .filter(Boolean)
    .join(" ");
  return (
    <li className={classes} {...rest}>
      <span className={`mui-timeline__dot mui-timeline__dot--${weight}`} aria-hidden="true">
        {weight === "major" && icon}
      </span>
      <div className="mui-timeline__content">
        <Title className="mui-timeline__title">
          {href ? (
            <a className="mui-timeline__link" href={href}>
              {title}
            </a>
          ) : (
            title
          )}
        </Title>
        {meta != null && <p className="mui-timeline__meta">{meta}</p>}
        {children != null && <div className="mui-timeline__body">{children}</div>}
      </div>
    </li>
  );
}
