"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Button,
  Checkbox,
  List,
  ListRow,
  Pill,
  SearchBar,
  Sidebar,
  SidebarGroup,
  Skeleton,
  Switch,
} from "manhart-ui";
import styles from "./library.module.css";

type Genre = "Fantasy" | "Science fiction" | "Mystery" | "Literary fiction" | "History" | "Biography";
type Status = "available" | "on-loan" | "overdue";

interface Book {
  id: number;
  title: string;
  author: string;
  genre: Genre;
  status: Status;
}

const GENRES: Genre[] = ["Fantasy", "Science fiction", "Mystery", "Literary fiction", "History", "Biography"];

const STATUS_PILL: Record<Status, { label: string; tone: "success" | "warning" | "error" }> = {
  available: { label: "Available", tone: "success" },
  "on-loan": { label: "On loan", tone: "warning" },
  overdue: { label: "Overdue", tone: "error" },
};

const BOOKS: Book[] = [
  { id: 1, title: "The Lantern Keeper", author: "Mara Ellison", genre: "Fantasy", status: "available" },
  { id: 2, title: "Salt and Starlight", author: "Idris Okafor", genre: "Fantasy", status: "on-loan" },
  { id: 3, title: "The Ninth Orchard", author: "Helena Brandt", genre: "Fantasy", status: "overdue" },
  { id: 4, title: "Glass Meridian", author: "Tomas Reyes", genre: "Science fiction", status: "available" },
  { id: 5, title: "Signals from Kepler Drift", author: "Anya Volkova", genre: "Science fiction", status: "available" },
  { id: 6, title: "The Quiet Engine", author: "Jun Takahashi", genre: "Science fiction", status: "on-loan" },
  { id: 7, title: "Orbit of Small Things", author: "Priya Raman", genre: "Science fiction", status: "overdue" },
  { id: 8, title: "Death at Harrow Lane", author: "Celia Marsh", genre: "Mystery", status: "available" },
  { id: 9, title: "The Fourth Key", author: "Oliver Grant", genre: "Mystery", status: "on-loan" },
  { id: 10, title: "A Murder in Low Tide", author: "Celia Marsh", genre: "Mystery", status: "available" },
  { id: 11, title: "The Vanishing Ledger", author: "Rafael Moreno", genre: "Mystery", status: "overdue" },
  { id: 12, title: "Winter Wheat", author: "Elena Novak", genre: "Literary fiction", status: "available" },
  { id: 13, title: "The House on Copper Street", author: "Samuel Achebe", genre: "Literary fiction", status: "on-loan" },
  { id: 14, title: "Everything the River Took", author: "Lucia Ferraro", genre: "Literary fiction", status: "available" },
  { id: 15, title: "Empires of Dust", author: "Margaret Hollis", genre: "History", status: "on-loan" },
  { id: 16, title: "The Silk Roads Revisited", author: "Farid Haddad", genre: "History", status: "available" },
  { id: 17, title: "A Short History of Maps", author: "Peter Lindqvist", genre: "History", status: "overdue" },
  { id: 18, title: "Ada: A Life in Numbers", author: "Rosalind Kerr", genre: "Biography", status: "available" },
  { id: 19, title: "The Gardener of Kew", author: "Thomas Whitfield", genre: "Biography", status: "on-loan" },
  { id: 20, title: "Notes from the Lighthouse", author: "Ingrid Sørensen", genre: "Biography", status: "available" },
];

/** Stands in for a real API call. */
function fetchBooks(): Promise<Book[]> {
  return new Promise((resolve) => setTimeout(() => resolve(BOOKS), 1500));
}

// One placeholder row per width; varied so they read as titles of different lengths.
const PLACEHOLDER_WIDTHS = ["55%", "40%", "65%", "45%", "60%", "35%", "50%", "70%"];

export default function LibraryPage() {
  const [books, setBooks] = useState<Book[] | null>(null);
  const [genres, setGenres] = useState<Set<Genre>>(() => new Set());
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

  const genreCounts = useMemo(() => {
    const counts = new Map<Genre, number>();
    for (const book of books ?? []) counts.set(book.genre, (counts.get(book.genre) ?? 0) + 1);
    return counts;
  }, [books]);

  const visibleBooks = useMemo(() => {
    if (!books) return [];
    const needle = query.trim().toLowerCase();
    return books.filter(
      (book) =>
        (genres.size === 0 || genres.has(book.genre)) &&
        (!availableOnly || book.status === "available") &&
        (needle === "" ||
          book.title.toLowerCase().includes(needle) ||
          book.author.toLowerCase().includes(needle)),
    );
  }, [books, genres, availableOnly, query]);

  const toggleGenre = (genre: Genre, checked: boolean) => {
    setGenres((prev) => {
      const next = new Set(prev);
      if (checked) next.add(genre);
      else next.delete(genre);
      return next;
    });
  };

  const clearFilters = () => {
    setGenres(new Set());
    setAvailableOnly(false);
    setQuery("");
  };

  const filters = (
    <Sidebar navLabel="Library filters">
      <SidebarGroup title="Genre" role="group" aria-label="Genre">
        {GENRES.map((genre) => (
          <Checkbox
            key={genre}
            size="small"
            label={books ? `${genre} (${genreCounts.get(genre) ?? 0})` : genre}
            checked={genres.has(genre)}
            onChange={(e) => toggleGenre(genre, e.target.checked)}
          />
        ))}
      </SidebarGroup>
      <SidebarGroup title="Availability" role="group" aria-label="Availability">
        <Switch
          size="small"
          label="Available only"
          checked={availableOnly}
          onChange={(e) => setAvailableOnly(e.target.checked)}
        />
      </SidebarGroup>
    </Sidebar>
  );

  return (
    <main className={styles.page}>
      <h1 className={styles.heading}>Library</h1>

      <div className={styles.layout}>
        <div className={styles.filters}>{filters}</div>
        <div className={styles.results}>
          <SearchBar
            size="compact"
            value={query}
            onValueChange={setQuery}
            placeholder="Search by title or author…"
            aria-label="Search books by title or author"
          />

          <p role="status" className={styles.count}>
            {books && `Showing ${visibleBooks.length} of ${books.length} books`}
          </p>

          {books === null ? (
            <List aria-busy="true" aria-label="Books">
              {PLACEHOLDER_WIDTHS.map((width, i) => (
                <ListRow
                  key={i}
                  title={<Skeleton height={16} width={width} />}
                  description={<Skeleton height={12} width="25%" />}
                  end={<Skeleton height={20} width={72} radius="var(--radius-pill)" />}
                />
              ))}
            </List>
          ) : visibleBooks.length === 0 ? (
            <div className={styles.empty}>
              <p>No books match your search and filters.</p>
              <Button type="button" variant="secondary" size="small" onClick={clearFilters}>
                Clear search and filters
              </Button>
            </div>
          ) : (
            <List aria-label="Books">
              {visibleBooks.map((book) => {
                const status = STATUS_PILL[book.status];
                return (
                  <ListRow
                    key={book.id}
                    title={book.title}
                    description={`${book.author} · ${book.genre}`}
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
        </div>
      </div>
    </main>
  );
}
