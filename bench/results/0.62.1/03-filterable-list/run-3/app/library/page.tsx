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

type Genre = "Fantasy" | "Science fiction" | "Mystery" | "Literary fiction" | "Non-fiction" | "History";
type Status = "available" | "on-loan" | "overdue";

interface Book {
  id: number;
  title: string;
  author: string;
  genre: Genre;
  status: Status;
}

const GENRES: Genre[] = ["Fantasy", "Science fiction", "Mystery", "Literary fiction", "Non-fiction", "History"];

const STATUS_PILL: Record<Status, { label: string; tone: "success" | "warning" | "error" }> = {
  available: { label: "Available", tone: "success" },
  "on-loan": { label: "On loan", tone: "warning" },
  overdue: { label: "Overdue", tone: "error" },
};

const BOOKS: Book[] = [
  { id: 1, title: "The Lantern of Hollow Vale", author: "Mira Castellane", genre: "Fantasy", status: "available" },
  { id: 2, title: "Salt and Starlight", author: "Owen Thackeray", genre: "Fantasy", status: "on-loan" },
  { id: 3, title: "The Glass Cartographer", author: "Ines Waldmann", genre: "Fantasy", status: "overdue" },
  { id: 4, title: "Orbit of Small Things", author: "Kenji Arato", genre: "Science fiction", status: "available" },
  { id: 5, title: "The Last Relay Station", author: "Priya Narayan", genre: "Science fiction", status: "available" },
  { id: 6, title: "Cold Signal", author: "Tomasz Bielecki", genre: "Science fiction", status: "on-loan" },
  { id: 7, title: "Murder at Fenwick Hall", author: "Harriet Quill", genre: "Mystery", status: "available" },
  { id: 8, title: "The Ninth Key", author: "Lucas Moreau", genre: "Mystery", status: "overdue" },
  { id: 9, title: "A Quiet Poison", author: "Harriet Quill", genre: "Mystery", status: "on-loan" },
  { id: 10, title: "Where the River Bends", author: "Adaeze Okafor", genre: "Literary fiction", status: "available" },
  { id: 11, title: "The Summer Houses", author: "Clara Lindqvist", genre: "Literary fiction", status: "on-loan" },
  { id: 12, title: "Paper Birds", author: "Samuel Achterberg", genre: "Literary fiction", status: "available" },
  { id: 13, title: "A Field Guide to Attention", author: "Nadia Brennan", genre: "Non-fiction", status: "available" },
  { id: 14, title: "The Bread Book", author: "Rafael Ortega", genre: "Non-fiction", status: "overdue" },
  { id: 15, title: "How Cities Breathe", author: "Yuki Hayashida", genre: "Non-fiction", status: "on-loan" },
  { id: 16, title: "Thinking in Systems, Slowly", author: "Grace Ellery", genre: "Non-fiction", status: "available" },
  { id: 17, title: "The Copper Road", author: "Edmund Hale", genre: "History", status: "available" },
  { id: 18, title: "Empires of Ice", author: "Signe Aaltonen", genre: "History", status: "on-loan" },
  { id: 19, title: "The Weavers' Revolt", author: "Mira Castellane", genre: "History", status: "overdue" },
  { id: 20, title: "Harbour Lights: A Port History", author: "Declan Moriarty", genre: "History", status: "available" },
];

const LOAD_DELAY_MS = 1500;
const SKELETON_ROWS = 8;

/** Stand-in for a network request. */
function fetchBooks(): Promise<Book[]> {
  return new Promise((resolve) => setTimeout(() => resolve(BOOKS), LOAD_DELAY_MS));
}

export default function LibraryPage() {
  const [books, setBooks] = useState<Book[] | null>(null);
  const [genres, setGenres] = useState<Set<Genre>>(() => new Set());
  const [availableOnly, setAvailableOnly] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    let cancelled = false;
    fetchBooks().then((data) => {
      if (!cancelled) setBooks(data);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const visible = useMemo(() => {
    if (!books) return [];
    const q = query.trim().toLowerCase();
    return books.filter(
      (b) =>
        (genres.size === 0 || genres.has(b.genre)) &&
        (!availableOnly || b.status === "available") &&
        (q === "" || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)),
    );
  }, [books, genres, availableOnly, query]);

  const hasFilters = genres.size > 0 || availableOnly || query.trim() !== "";

  function toggleGenre(genre: Genre, checked: boolean) {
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
    setQuery("");
  }

  const filters = (
    <Card>
      <h2 style={{ margin: 0, marginBottom: "var(--space-4)", fontFamily: "var(--font-heading)", fontSize: "var(--h5-size)", fontWeight: 600 }}>
        Filters
      </h2>
      <FormGroup>
        <Label id="genre-filter-label">Genre</Label>
        <div role="group" aria-labelledby="genre-filter-label" style={{ display: "grid", gap: "var(--space-2)" }}>
          {GENRES.map((genre) => (
            <Checkbox
              key={genre}
              size="small"
              label={genre}
              checked={genres.has(genre)}
              onChange={(e) => toggleGenre(genre, e.target.checked)}
            />
          ))}
        </div>
      </FormGroup>
      <FormGroup>
        <Switch
          size="small"
          label="Available only"
          checked={availableOnly}
          onChange={(e) => setAvailableOnly(e.target.checked)}
        />
      </FormGroup>
      <Button variant="secondary" size="small" onClick={clearFilters} disabled={!hasFilters}>
        Clear filters
      </Button>
    </Card>
  );

  return (
    <main style={{ maxWidth: "var(--container-lg)", margin: "0 auto", padding: "var(--space-6) var(--space-5)" }}>
      <h1
        style={{
          margin: 0,
          marginBottom: "var(--space-6)",
          fontFamily: "var(--font-heading)",
          fontSize: "var(--h1-size)",
          fontWeight: "var(--h1-weight)",
        }}
      >
        Library
      </h1>

      <ContentLayout sidebar={filters} leftRatio={1} rightRatio={3} style={{ gap: "var(--space-6)" }}>
        <section aria-labelledby="results-heading">
          <h2 id="results-heading" style={visuallyHidden}>
            Books
          </h2>

          <FormGroup>
            <Label htmlFor="library-search">Search</Label>
            <Input
              id="library-search"
              type="search"
              placeholder="Title or author"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoComplete="off"
            />
          </FormGroup>

          {books === null ? (
            <List aria-busy="true" aria-label="Loading books">
              {Array.from({ length: SKELETON_ROWS }, (_, i) => (
                <ListRow
                  key={i}
                  variant="detailed"
                  aria-hidden="true"
                  title={<Skeleton height="1.25em" width={`${55 + ((i * 17) % 35)}%`} />}
                  description={<Skeleton height={12} width={`${25 + ((i * 11) % 20)}%`} />}
                  end={<Skeleton height={20} width={76} radius="var(--radius-pill)" />}
                />
              ))}
            </List>
          ) : (
            <>
              <p
                aria-live="polite"
                style={{ margin: 0, marginBottom: "var(--space-3)", color: "var(--text-secondary)", fontSize: "0.875rem" }}
              >
                {visible.length === 0
                  ? "No books match your search and filters."
                  : `Showing ${visible.length} of ${books.length} books`}
              </p>

              {visible.length > 0 ? (
                <List aria-label="Books">
                  {visible.map((book) => {
                    const status = STATUS_PILL[book.status];
                    return (
                      <ListRow
                        key={book.id}
                        variant="detailed"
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
              ) : (
                <Card>
                  <p style={{ margin: 0, marginBottom: "var(--space-4)", color: "var(--text-secondary)" }}>
                    Try a different search, or widen the genres you&rsquo;ve ticked.
                  </p>
                  <Button variant="secondary" size="small" onClick={clearFilters}>
                    Clear search and filters
                  </Button>
                </Card>
              )}
            </>
          )}
        </section>
      </ContentLayout>
    </main>
  );
}

const visuallyHidden = {
  position: "absolute",
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
  border: 0,
} as const;
