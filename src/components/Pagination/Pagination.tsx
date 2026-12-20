import { useId } from "react";
import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { ChevronIcon } from "../icons/ChevronIcon";
import { Select } from "../Select/Select";
import "./pagination.css";

export type PaginationVariant = "numbered" | "compact" | "simple";
export type PaginationSize = "small" | "medium";

interface PaginationBaseProps {
  /** The current page, 1-based. */
  page: number;
  /** Total pages. Required for "numbered" and "compact"; optional for "simple" (use `hasNext`). */
  pageCount?: number;
  /** Button mode: called with the page to go to. */
  onPageChange?: (page: number) => void;
  /** Link mode: the URL for a page. Every control becomes a link. */
  href?: (page: number) => string;
  /** Link component for link mode, e.g. a router's `Link`. Defaults to `a`. */
  linkAs?: ElementType;
  /** The prop `linkAs` takes the URL in: "href" (default) or "to" for React Router. */
  linkProp?: string;
  /**
   * "numbered" (default): ‹ 1 … 4 5 6 … 20 ›, collapsing to "compact" on narrow screens.
   * "compact": ‹ Page 5 of 20 ›. "simple": just previous / next.
   */
  variant?: PaginationVariant;
  /** Pages shown either side of the current one in "numbered". Defaults to 1. */
  siblings?: number;
  /** Add First / Last controls (« »). */
  showFirstLast?: boolean;
  /** "simple" without `pageCount`: whether there's a next page. */
  hasNext?: boolean;
  /** Previous / next labels. Default "Previous" / "Next". */
  prevLabel?: ReactNode;
  nextLabel?: ReactNode;
  /** Total items: with `pageSize`, shows "Showing 41–50 of 312". */
  total?: number;
  /** Items per page, for the summary and the page-size Select. */
  pageSize?: number;
  /** Offer a "Rows per page" Select with these sizes (needs `onPageSizeChange`). */
  pageSizeOptions?: number[];
  onPageSizeChange?: (size: number) => void;
  size?: PaginationSize;
  /** Names the nav landmark. Defaults to "Pagination". */
  "aria-label"?: string;
}

export type PaginationProps = PaginationBaseProps & Omit<HTMLAttributes<HTMLElement>, keyof PaginationBaseProps>;

type Item = number | "start-ellipsis" | "end-ellipsis";

/**
 * Page numbers to show: always the first and last page and `siblings` either
 * side of `page`, with an ellipsis for each gap. The count stays constant
 * (2 × siblings + 5 when it collapses) so the control doesn't change width as
 * you move through pages.
 */
export function paginationRange(page: number, pageCount: number, siblings = 1): Item[] {
  const slots = siblings * 2 + 5; // first, last, current, 2 ellipses, siblings
  if (pageCount <= slots) return Array.from({ length: pageCount }, (_, i) => i + 1);
  const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
  const left = Math.max(page - siblings, 2);
  const right = Math.min(page + siblings, pageCount - 1);
  const showStart = left > 3;
  const showEnd = right < pageCount - 2;
  if (!showStart) return [...range(1, slots - 2), "end-ellipsis", pageCount];
  if (!showEnd) return [1, "start-ellipsis", ...range(pageCount - (slots - 3), pageCount)];
  return [1, "start-ellipsis", ...range(left, right), "end-ellipsis", pageCount];
}

/**
 * Pagination — moves through pages of a list or table. Buttons with
 * `onPageChange`, or real links with `href(page)` (and `linkAs` for a router).
 * Numbered, compact or simple; optional First / Last, a "Showing x–y of n"
 * summary and a rows-per-page Select. A `nav` landmark with `aria-current`.
 */
export function Pagination({
  page,
  pageCount,
  onPageChange,
  href,
  linkAs: LinkAs = "a",
  linkProp = "href",
  variant = "numbered",
  siblings = 1,
  showFirstLast = false,
  hasNext,
  prevLabel = "Previous",
  nextLabel = "Next",
  total,
  pageSize,
  pageSizeOptions,
  onPageSizeChange,
  size = "medium",
  "aria-label": ariaLabel = "Pagination",
  className = "",
  ...rest
}: PaginationProps) {
  const sizeLabelId = `mui-pagination-${useId().replace(/:/g, "")}-size`;
  const current = Math.max(1, Math.min(page, pageCount ?? page));
  const canPrev = current > 1;
  const canNext = pageCount != null ? current < pageCount : hasNext ?? false;

  /** One control: a link (href mode), a button, or a disabled stand-in. */
  const control = (target: number, enabled: boolean, content: ReactNode, extra: { className: string; label?: string; current?: boolean }) => {
    const classes = ["mui-pagination__item", extra.className, extra.current && "mui-pagination__item--current"]
      .filter(Boolean)
      .join(" ");
    const shared = { className: classes, "aria-label": extra.label, "aria-current": extra.current ? ("page" as const) : undefined };
    if (!enabled) {
      return href ? (
        <span {...shared} aria-disabled="true" className={`${classes} mui-pagination__item--disabled`}>
          {content}
        </span>
      ) : (
        <button type="button" {...shared} disabled>
          {content}
        </button>
      );
    }
    if (href) {
      return (
        <LinkAs {...shared} {...{ [linkProp]: href(target) }}>
          {content}
        </LinkAs>
      );
    }
    return (
      <button type="button" {...shared} onClick={() => !extra.current && onPageChange?.(target)}>
        {content}
      </button>
    );
  };

  const chevron = (dir: "prev" | "next", double = false) => (
    <span className={`mui-pagination__chevron mui-pagination__chevron--${dir}`} aria-hidden="true">
      <ChevronIcon size={12} />
      {double && <ChevronIcon size={12} />}
    </span>
  );

  const first = showFirstLast && pageCount != null && (
    <li>{control(1, canPrev, chevron("prev", true), { className: "mui-pagination__edge", label: "First page" })}</li>
  );
  const lastCtl = showFirstLast && pageCount != null && (
    <li>{control(pageCount, canNext, chevron("next", true), { className: "mui-pagination__edge", label: "Last page" })}</li>
  );
  const prev = (
    <li>
      {control(current - 1, canPrev, <>{chevron("prev")}<span className="mui-pagination__step-label">{prevLabel}</span></>, {
        className: "mui-pagination__step",
        label: typeof prevLabel === "string" ? undefined : "Previous page",
      })}
    </li>
  );
  const next = (
    <li>
      {control(current + 1, canNext, <><span className="mui-pagination__step-label">{nextLabel}</span>{chevron("next")}</>, {
        className: "mui-pagination__step",
        label: typeof nextLabel === "string" ? undefined : "Next page",
      })}
    </li>
  );

  const status = pageCount != null && (
    <li className="mui-pagination__status" aria-live="polite">
      Page {current} of {pageCount}
    </li>
  );

  const pages =
    pageCount != null &&
    paginationRange(current, pageCount, siblings).map((item) =>
      typeof item === "number" ? (
        <li key={item} className="mui-pagination__page">
          {control(item, true, item, { className: "", label: `Page ${item}`, current: item === current })}
        </li>
      ) : (
        <li key={item} className="mui-pagination__page mui-pagination__ellipsis" aria-hidden="true">
          …
        </li>
      ),
    );

  const from = total != null && pageSize ? Math.min((current - 1) * pageSize + 1, total) : null;
  const to = total != null && pageSize ? Math.min(current * pageSize, total) : null;

  return (
    <nav
      aria-label={ariaLabel}
      className={["mui-pagination", `mui-pagination--${variant}`, `mui-pagination--${size}`, className].filter(Boolean).join(" ")}
      {...rest}
    >
      {total != null && from != null && (
        <p className="mui-pagination__summary">
          {total === 0 ? "No results" : <>Showing {from}–{to} of {total.toLocaleString()}</>}
        </p>
      )}
      <ul className="mui-pagination__list">
        {first}
        {prev}
        {variant === "numbered" && pages}
        {variant !== "simple" && status}
        {next}
        {lastCtl}
      </ul>
      {pageSizeOptions && onPageSizeChange && pageSize != null && (
        <div className="mui-pagination__size">
          <span id={sizeLabelId} className="mui-pagination__size-label">
            Rows per page
          </span>
          <Select
            aria-labelledby={sizeLabelId}
            size="small"
            value={String(pageSize)}
            onChange={(value) => onPageSizeChange(Number(value))}
            options={pageSizeOptions.map((n) => ({ value: String(n), label: String(n) }))}
          />
        </div>
      )}
    </nav>
  );
}
