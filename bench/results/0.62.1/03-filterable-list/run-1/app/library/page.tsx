"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Button,
  Card,
  Checkbox,
  ContentLayout,
  FormGroup,
  Input,
  Label,
  List,
  ListRow,
  Pill,
  Skeleton,
  Switch,
} from "manhart-ui";
import { fetchBooks, GENRES, type Book, type BookStatus } from "./books";
import styles from "./library.module.css";

const STATUS: Record<BookStatus, { label: string; tone: "success" | "warning" | "error" }> = {
  available: { label: "Available", tone: "success" },
  "on-loan": { label: "On loan", tone: "warning" },
  overdue: { label: "Overdue", tone: "error" },
};

/** Varied widths so the placeholder rows don't look stamped out. */
const PLACEHOLDER_ROWS = [
  ["58%", "28%"],
  ["42%", "22%"],
  ["66%", "31%"],
  ["37%", "25%"],
  ["51%", "19%"],
  ["45%", "27%"],
  ["61%", "23%"],
] as const;

export default function LibraryPage() {
  const [books, setBooks] = useState<Book[] | null>(null);
  const [genres, setGenres] = useState<ReadonlySet<string>>(() => new Set());
  const [availableOnly, setAvailableOnly] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    let cancelled = false;
    fetchBooks().then((result) => {
      if (!cancelled) setBooks(result);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const visible = useMemo(() => {
    if (!books) return [];
    const needle = query.trim().toLocaleLowerCase();
    return books.filter(
      (book) =>
        (genres.size === 0 || genres.has(book.genre)) &&
        (!availableOnly || book.status === "available") &&
        (needle === "" ||
          book.title.toLocaleLowerCase().includes(needle) ||
          book.author.toLocaleLowerCase().includes(needle)),
    );
  }, [books, genres, availableOnly, query]);

  const filtersActive = genres.size > 0 || availableOnly;

  function toggleGenre(genre: string, checked: boolean) {
    setGenres((prev) => {
      const next = new Set(prev);
      if (checked) next.add(genre);
      else next.delete(genre);
      return next;
    });
  }

  function clearFilters() {
    setGenres(new Set());
    setAvailableOnly(false);
  }

  function clearAll() {
    clearFilters();
    setQuery("");
  }

  const filters = (
    <Card>
      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>Genre</legend>
        {GENRES.map((genre) => (
          <FormGroup key={genre}>
            <Checkbox
              label={genre}
              checked={genres.has(genre)}
              onChange={(e) => toggleGenre(genre, e.target.checked)}
            />
          </FormGroup>
        ))}
      </fieldset>
      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>Availability</legend>
        <FormGroup>
          <Switch
            label="Available only"
            checked={availableOnly}
            onChange={(e) => setAvailableOnly(e.target.checked)}
          />
        </FormGroup>
      </fieldset>
      <Button variant="tertiary" size="small" onClick={clearFilters} disabled={!filtersActive}>
        Clear filters
      </Button>
    </Card>
  );

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Library</h1>
        <p className={styles.intro}>Browse the collection and see what&rsquo;s on the shelf.</p>
      </header>

      <ContentLayout sidebar={filters} leftRatio={1} rightRatio={3} stickyLeft>
        <FormGroup>
          <Label htmlFor="library-search">Search</Label>
          <Input
            id="library-search"
            enterKeyHint="search"
            placeholder="Title or author"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </FormGroup>

        <p className={styles.count} aria-live="polite">
          {books && visible.length > 0
            ? `Showing ${visible.length} of ${books.length} books`
            : null}
        </p>

        {books === null ? (
          <List aria-busy="true" aria-label="Loading books">
            {PLACEHOLDER_ROWS.map(([titleWidth, authorWidth], i) => (
              <ListRow
                key={i}
                variant="dense"
                title={<Skeleton width={titleWidth} height="0.9em" className={styles.skeletonLine} />}
                description={<Skeleton width={authorWidth} height="1em" className={styles.skeletonLine} />}
                end={<Skeleton width={76} height={23} />}
              />
            ))}
          </List>
        ) : visible.length === 0 ? (
          <div className={styles.empty} role="status">
            <p className={styles.emptyTitle}>No books match your search and filters.</p>
            <p className={styles.emptyHint}>Try another title or author, or widen the filters.</p>
            <Button variant="secondary" size="small" onClick={clearAll}>
              Clear search and filters
            </Button>
          </div>
        ) : (
          <List aria-label="Books">
            {visible.map((book) => {
              const status = STATUS[book.status];
              return (
                <ListRow
                  key={book.id}
                  variant="dense"
                  title={book.title}
                  description={book.author}
                  end={
                    <Pill tone={status.tone} interactive={false}>
                      {status.label}
                    </Pill>
                  }
                />
              );
            })}
          </List>
        )}
      </ContentLayout>
    </main>
  );
}
