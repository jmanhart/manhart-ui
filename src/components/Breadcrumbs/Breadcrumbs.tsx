import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { ChevronIcon } from "../icons/ChevronIcon";
import { Popover } from "../Popover/Popover";
import "./breadcrumbs.css";

export interface BreadcrumbItem {
  label: ReactNode;
  /** Link target. Leave it off for a level with no page of its own. */
  href?: string;
}

export type BreadcrumbsSize = "small" | "medium";

interface BreadcrumbsBaseProps {
  /** The trail, root first; the last item is the current page. */
  items: BreadcrumbItem[];
  /** Past this many items the middle collapses into a "…" menu. Defaults to 4. */
  maxItems?: number;
  /** Link component, e.g. a router's `Link`. Defaults to `a`. */
  linkAs?: ElementType;
  /** The prop `linkAs` takes the URL in: "href" (default) or "to" for React Router. */
  linkProp?: string;
  /** On phones (≤640px) show only a "‹ Parent" back link. Defaults to true. */
  backOnMobile?: boolean;
  size?: BreadcrumbsSize;
  /** Names the nav landmark. Defaults to "Breadcrumb". */
  "aria-label"?: string;
}

export type BreadcrumbsProps = BreadcrumbsBaseProps & Omit<HTMLAttributes<HTMLElement>, keyof BreadcrumbsBaseProps>;

const Separator = () => (
  <span className="mui-breadcrumbs__separator" aria-hidden="true">
    <ChevronIcon size={10} />
  </span>
);

/**
 * Breadcrumbs — where the current page sits: Home › Components › Combobox.
 * A `nav` with an ordered list; the last item is the current page
 * (`aria-current="page"`). Long trails collapse the middle into a "…" menu of
 * links; on phones only a "‹ Parent" back link shows. Works with router links
 * via `linkAs` + `linkProp`.
 */
export function Breadcrumbs({
  items,
  maxItems = 4,
  linkAs: LinkAs = "a",
  linkProp = "href",
  backOnMobile = true,
  size = "medium",
  "aria-label": ariaLabel = "Breadcrumb",
  className = "",
  ...rest
}: BreadcrumbsProps) {
  if (items.length === 0) return null;

  const link = (item: BreadcrumbItem, className: string, onClick?: () => void) =>
    item.href != null ? (
      <LinkAs className={className} onClick={onClick} {...{ [linkProp]: item.href }}>
        {item.label}
      </LinkAs>
    ) : (
      <span className={`${className} mui-breadcrumbs__text`}>{item.label}</span>
    );

  const last = items.length - 1;
  // Collapse: keep the root and the last (maxItems - 2) items, hide the rest behind "…".
  const collapse = items.length > maxItems && maxItems >= 3;
  const tail = Math.max(1, maxItems - 2);
  const hidden = collapse ? items.slice(1, items.length - tail) : [];
  const shown = collapse
    ? [{ item: items[0], index: 0 }, ...items.slice(items.length - tail).map((item, i) => ({ item, index: items.length - tail + i }))]
    : items.map((item, index) => ({ item, index }));

  // Back link: the nearest ancestor that has a page.
  const parent = [...items.slice(0, last)].reverse().find((item) => item.href != null);

  const crumb = ({ item, index }: { item: BreadcrumbItem; index: number }) => (
    <li key={index} className="mui-breadcrumbs__item">
      {index > 0 && <Separator />}
      {index === last ? (
        <span className="mui-breadcrumbs__current" aria-current="page">
          {item.label}
        </span>
      ) : (
        link(item, "mui-breadcrumbs__link")
      )}
    </li>
  );

  return (
    <nav
      aria-label={ariaLabel}
      className={[
        "mui-breadcrumbs",
        `mui-breadcrumbs--${size}`,
        backOnMobile && parent && "mui-breadcrumbs--back-on-mobile",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      <ol className="mui-breadcrumbs__list">
        {crumb(shown[0])}
        {collapse && (
          <li className="mui-breadcrumbs__item">
            <Separator />
            <Popover
              aria-label="Hidden levels"
              width="auto"
              sheet={false}
              content={({ close }) => (
                // Close on follow: in-app routes and hash links don't unmount the trail.
                <ul className="mui-breadcrumbs__menu">
                  {hidden.map((item, i) => (
                    <li key={i}>{link(item, "mui-breadcrumbs__menu-link", close)}</li>
                  ))}
                </ul>
              )}
            >
              <button type="button" className="mui-breadcrumbs__more" aria-label={`Show ${hidden.length} more levels`}>
                …
              </button>
            </Popover>
          </li>
        )}
        {shown.slice(1).map(crumb)}
      </ol>
      {backOnMobile && parent && (
        <LinkAs className="mui-breadcrumbs__back" {...{ [linkProp]: parent.href }}>
          <span className="mui-breadcrumbs__back-chevron" aria-hidden="true">
            <ChevronIcon size={10} />
          </span>
          {parent.label}
        </LinkAs>
      )}
    </nav>
  );
}
