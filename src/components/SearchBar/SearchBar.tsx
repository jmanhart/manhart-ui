import { useState, useEffect, useRef, useMemo } from "react";
import type { ChangeEvent, KeyboardEvent, SVGProps } from "react";
import { SuggestionMenu } from "./SuggestionMenu";
import type { Suggestion } from "./types";
import "./search-bar.css";

export type SearchBarSize = "small" | "medium" | "large" | "compact";

export interface SearchBarProps {
  onSearch?: (query: string) => void;
  suggestions?: Suggestion[];
  /** Controlled value — when set, SearchBar is a controlled filter input. */
  value?: string;
  /** Fired on every keystroke (and on clear/select) — use for live filtering. */
  onValueChange?: (query: string) => void;
  onSelectSuggestion?: (suggestion: Suggestion) => void;
  size?: SearchBarSize;
  /** Enable debug mode (shows per-row type badges). */
  debug?: boolean;
  /** Placeholder text. */
  placeholder?: string;
  /** Keep the suggestions dropdown open for styling/testing — prevents auto-close. */
  keepOpen?: boolean;
  /** Additional CSS class for parent override. */
  className?: string;
}

/* Magnifier — ported from trad-directory, re-tinted via `currentColor` so the
   icon wrapper's CSS (a manhart-ui token) drives the colour per theme. */
function SearchIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <g clipPath="url(#mui-search-icon-clip)">
        <circle cx="16.5" cy="15.5" r="12" stroke="currentColor" strokeWidth="3" />
        <path
          d="M36.6465 37.3536C37.2322 37.9393 38.182 37.9393 38.7678 37.3536C39.3536 36.7678 39.3536 35.818 38.7678 35.2322L37.7071 36.2929L36.6465 37.3536ZM25.4142 24L24.3536 25.0607L36.6465 37.3536L37.7071 36.2929L38.7678 35.2322L26.4749 22.9393L25.4142 24Z"
          fill="currentColor"
        />
      </g>
      <defs>
        <clipPath id="mui-search-icon-clip">
          <rect width="40" height="40" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

/**
 * Centralized search bar for artists, shops, and locations — ported 1:1 from
 * manhart.io / trad-directory. Features:
 * - Four sizes (small / medium / large / compact)
 * - Controlled (`value` + `onValueChange`) or uncontrolled use
 * - Grouped, keyboard-navigable suggestions (artists -> shops -> locations)
 * - Keyboard nav (arrow keys, Enter, Escape), click-outside + touch close
 * Fully token-driven, so it adapts across every theme the host app loads.
 */
export function SearchBar({
  onSearch,
  suggestions = [],
  onSelectSuggestion,
  value,
  onValueChange,
  size = "medium",
  debug = false,
  placeholder = "Search by artist, shop, city, or country...",
  keepOpen = false,
  className,
}: SearchBarProps) {
  const [internalQuery, setInternalQuery] = useState(keepOpen ? "test" : "");
  const query = value !== undefined ? value : internalQuery;
  const setQuery = (next: string) => {
    if (value === undefined) setInternalQuery(next);
    onValueChange?.(next);
  };
  const [showSuggestions, setShowSuggestions] = useState(keepOpen);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Filter and group suggestions by type
  const filteredSuggestions = useMemo(() => {
    // If keepOpen and no query, show all suggestions (first 20 for performance)
    if (keepOpen && !query.trim()) {
      const allSuggestions = suggestions.slice(0, 20);
      const grouped: Record<string, Suggestion[]> = { artist: [], shop: [], location: [] };
      allSuggestions.forEach((suggestion) => {
        grouped[suggestion.type]?.push(suggestion);
      });
      return [...grouped.artist, ...grouped.shop, ...grouped.location];
    }

    if (!query.trim()) return [];

    const normalizedQuery = query.toLowerCase().trim().replace(/^@/, "");
    if (!normalizedQuery) return [];

    const filtered = suggestions.filter((suggestion) => {
      const labelMatch = suggestion.label.toLowerCase().includes(normalizedQuery);
      const detailMatch = suggestion.detail?.toLowerCase().includes(normalizedQuery);
      return labelMatch || detailMatch;
    });

    const grouped: Record<string, Suggestion[]> = { artist: [], shop: [], location: [] };
    filtered.forEach((suggestion) => {
      grouped[suggestion.type]?.push(suggestion);
    });

    // Artists first, then shops, then locations
    return [...grouped.artist, ...grouped.shop, ...grouped.location];
  }, [query, suggestions, keepOpen]);

  // Click/touch outside closes the suggestions (disabled when keepOpen)
  useEffect(() => {
    if (keepOpen) return;

    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
        setHighlightedIndex(-1);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [keepOpen]);

  // Auto-scroll the active suggestion into view (menu items carry ids).
  useEffect(() => {
    if (highlightedIndex >= 0) {
      document
        .getElementById(`mui-sb-suggestion-${highlightedIndex}`)
        ?.scrollIntoView({ block: "nearest" });
    }
  }, [highlightedIndex]);

  // Reset highlight when the filtered list changes
  useEffect(() => {
    if (query.trim() && filteredSuggestions.length > 0) {
      setHighlightedIndex(0);
    } else if (query.trim()) {
      setHighlightedIndex(-1);
    }
  }, [query, filteredSuggestions.length]);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const newQuery = e.target.value;
    setQuery(newQuery);

    if (newQuery.trim()) {
      setShowSuggestions(true);
    } else if (keepOpen) {
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
      setHighlightedIndex(-1);
    }
  };

  const selectSuggestion = (suggestion: Suggestion) => {
    setQuery(suggestion.label);

    if (!keepOpen) {
      setShowSuggestions(false);
      setHighlightedIndex(-1);
    }

    if (onSelectSuggestion) {
      onSelectSuggestion(suggestion);
    } else {
      onSearch?.(suggestion.label);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown" && showSuggestions && filteredSuggestions.length > 0) {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        prev < filteredSuggestions.length - 1 ? prev + 1 : 0
      );
      return;
    }

    if (e.key === "ArrowUp" && showSuggestions && filteredSuggestions.length > 0) {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        prev > 0 ? prev - 1 : filteredSuggestions.length - 1
      );
      return;
    }

    if (e.key === "Enter") {
      e.preventDefault();
      if (showSuggestions && filteredSuggestions.length > 0) {
        const index = highlightedIndex >= 0 ? highlightedIndex : 0;
        selectSuggestion(filteredSuggestions[index]);
      } else if (query.trim() !== "") {
        onSearch?.(query);
        setShowSuggestions(false);
      }
      return;
    }

    if (e.key === "Escape") {
      if (!keepOpen) {
        setShowSuggestions(false);
        setHighlightedIndex(-1);
        inputRef.current?.blur();
      }
    }
  };

  const handleInputFocus = () => {
    if (query.trim() || keepOpen) {
      setShowSuggestions(true);
    }
  };

  const classes = [
    "mui-search-bar",
    `mui-search-bar--${size}`,
    keepOpen && "mui-search-bar--keep-open",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={classes}
      ref={wrapperRef}
      data-debug={debug ? "true" : undefined}
      data-keep-open={keepOpen ? "true" : undefined}
      data-testid="search-bar"
    >
      <div className="mui-search-bar__wrapper">
        <span
          className={`mui-search-bar__icon mui-search-bar__icon--${size}`}
          aria-hidden="true"
        >
          <SearchIcon />
        </span>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={handleInputFocus}
          placeholder={placeholder}
          className="mui-search-bar__input"
          aria-label="Search"
          aria-autocomplete="list"
          aria-expanded={showSuggestions}
          aria-controls="mui-search-suggestions"
          data-testid="search-input"
        />

        {query && (
          <button
            className="mui-search-bar__clear"
            onClick={() => {
              setQuery("");
              setShowSuggestions(false);
              setHighlightedIndex(-1);
              inputRef.current?.focus();
            }}
            aria-label="Clear search"
            type="button"
          >
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            >
              <line x1="4" y1="4" x2="12" y2="12" />
              <line x1="12" y1="4" x2="4" y2="12" />
            </svg>
          </button>
        )}

        {showSuggestions && filteredSuggestions.length > 0 && (
          <SuggestionMenu
            id="mui-search-suggestions"
            className="mui-search-bar__menu"
            itemIdPrefix="mui-sb-suggestion"
            items={filteredSuggestions}
            activeIndex={highlightedIndex}
            onSelect={selectSuggestion}
            showTypeBadge={debug}
          />
        )}
      </div>
    </div>
  );
}
