import type { SVGProps } from "react";
import type { Suggestion } from "./types";
import "./suggestion-item.css";

const TYPE_LABEL: Record<Suggestion["type"], string> = {
  artist: "Artist",
  shop: "Shop",
  location: "Location",
};

/* Type icons — ported from trad-directory, re-tinted via `currentColor` so the
   row's CSS (a manhart-ui token) drives the colour per theme. */
function ArtistsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <g clipPath="url(#mui-sugg-artist-clip)">
        <circle cx="20.5" cy="12.5" r="9" stroke="currentColor" strokeWidth="3" />
        <path
          d="M8.24856 26.6286L5.04856 34.6286C4.78581 35.2855 5.26957 36 5.97703 36H35.023C35.7304 36 36.2142 35.2855 35.9514 34.6286L32.7514 26.6286C32.5996 26.249 32.2319 26 31.823 26H9.17703C8.76813 26 8.40042 26.249 8.24856 26.6286Z"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="bevel"
        />
      </g>
      <defs>
        <clipPath id="mui-sugg-artist-clip">
          <rect width="40" height="40" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

function ShopsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <g clipPath="url(#mui-sugg-shop-clip)">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M4.97 12.7062C4.67762 12.889 4.5 13.2095 4.5 13.5542V35C4.5 35.5523 4.94772 36 5.5 36H14.5C15.0523 36 15.5 35.5523 15.5 35V22C15.5 21.4477 15.9477 21 16.5 21H25C25.5523 21 26 21.4477 26 22V35C26 35.5523 26.4477 36 27 36H35.5C36.0523 36 36.5 35.5523 36.5 35V13.5542C36.5 13.2095 36.3224 12.889 36.03 12.7062L21.03 3.33125C20.7057 3.12858 20.2943 3.12858 19.97 3.33125L4.97 12.7062Z"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="bevel"
        />
      </g>
      <defs>
        <clipPath id="mui-sugg-shop-clip">
          <rect width="40" height="40" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

function LocationIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
        fill="currentColor"
      />
    </svg>
  );
}

function TypeIcon({ type }: { type: Suggestion["type"] }) {
  const className = "mui-suggestion-item__icon";
  if (type === "artist") return <ArtistsIcon className={className} aria-hidden="true" />;
  if (type === "shop") return <ShopsIcon className={className} aria-hidden="true" />;
  return <LocationIcon className={className} aria-hidden="true" />;
}

export interface SuggestionItemProps {
  /** The suggestion to render. */
  suggestion: Suggestion;
  /**
   * Keyboard-highlighted row (sets aria-selected + the active style). Pointer
   * hover is handled purely in CSS; the parent menu owns which row is active.
   */
  active?: boolean;
  /** Called when the row is chosen (click / tap). */
  onSelect?: (suggestion: Suggestion) => void;
  /** DOM id so the parent listbox can point aria-activedescendant at it. */
  id?: string;
  /** Show the small type badge (Artist / Shop / Location). */
  showTypeBadge?: boolean;
}

/**
 * One row in the search suggestions menu: a typed icon, the label, an optional
 * detail, and (for locations) an artist count. States — rest, hover (pointer),
 * active (keyboard up/down), pressed — are all driven from suggestion-item.css.
 */
export function SuggestionItem({
  suggestion,
  active = false,
  onSelect,
  id,
  showTypeBadge = false,
}: SuggestionItemProps) {
  const { type, label, detail, artistCount } = suggestion;

  return (
    <li
      id={id}
      role="option"
      aria-selected={active}
      className={`mui-suggestion-item${active ? " mui-suggestion-item--active" : ""}`}
      data-suggestion-type={type}
      // Use mousedown/touchend (not click) so selection fires before the input
      // blur that would otherwise close the menu first.
      onMouseDown={(e) => {
        e.preventDefault();
        onSelect?.(suggestion);
      }}
      onTouchEnd={(e) => {
        e.preventDefault();
        onSelect?.(suggestion);
      }}
    >
      <TypeIcon type={type} />
      <span className="mui-suggestion-item__label">{label}</span>
      {detail && <span className="mui-suggestion-item__detail">{detail}</span>}
      {type === "location" && artistCount !== undefined && (
        <span className="mui-suggestion-item__count">
          {artistCount} {artistCount === 1 ? "artist" : "artists"}
        </span>
      )}
      {showTypeBadge && (
        <span className="mui-suggestion-item__badge">{TYPE_LABEL[type]}</span>
      )}
    </li>
  );
}
