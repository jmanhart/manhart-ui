export type BookStatus = "available" | "on-loan" | "overdue";

export interface Book {
  id: string;
  title: string;
  author: string;
  genre: string;
  status: BookStatus;
}

export const GENRES = [
  "Fantasy",
  "Science fiction",
  "Mystery",
  "Literary fiction",
  "Historical fiction",
  "Nonfiction",
] as const;

const BOOKS: Book[] = [
  { id: "b01", title: "A Wizard of Earthsea", author: "Ursula K. Le Guin", genre: "Fantasy", status: "available" },
  { id: "b02", title: "The Hobbit", author: "J.R.R. Tolkien", genre: "Fantasy", status: "on-loan" },
  { id: "b03", title: "Piranesi", author: "Susanna Clarke", genre: "Fantasy", status: "available" },
  { id: "b04", title: "The Name of the Wind", author: "Patrick Rothfuss", genre: "Fantasy", status: "overdue" },
  { id: "b05", title: "Dune", author: "Frank Herbert", genre: "Science fiction", status: "on-loan" },
  { id: "b06", title: "The Left Hand of Darkness", author: "Ursula K. Le Guin", genre: "Science fiction", status: "available" },
  { id: "b07", title: "Project Hail Mary", author: "Andy Weir", genre: "Science fiction", status: "overdue" },
  { id: "b08", title: "Kindred", author: "Octavia E. Butler", genre: "Science fiction", status: "available" },
  { id: "b09", title: "The Murder of Roger Ackroyd", author: "Agatha Christie", genre: "Mystery", status: "available" },
  { id: "b10", title: "The Big Sleep", author: "Raymond Chandler", genre: "Mystery", status: "on-loan" },
  { id: "b11", title: "In the Woods", author: "Tana French", genre: "Mystery", status: "available" },
  { id: "b12", title: "Beloved", author: "Toni Morrison", genre: "Literary fiction", status: "on-loan" },
  { id: "b13", title: "Never Let Me Go", author: "Kazuo Ishiguro", genre: "Literary fiction", status: "available" },
  { id: "b14", title: "Stoner", author: "John Williams", genre: "Literary fiction", status: "overdue" },
  { id: "b15", title: "Wolf Hall", author: "Hilary Mantel", genre: "Historical fiction", status: "available" },
  { id: "b16", title: "The Remains of the Day", author: "Kazuo Ishiguro", genre: "Historical fiction", status: "on-loan" },
  { id: "b17", title: "All the Light We Cannot See", author: "Anthony Doerr", genre: "Historical fiction", status: "available" },
  { id: "b18", title: "Sapiens", author: "Yuval Noah Harari", genre: "Nonfiction", status: "overdue" },
  { id: "b19", title: "The Sixth Extinction", author: "Elizabeth Kolbert", genre: "Nonfiction", status: "available" },
  { id: "b20", title: "Educated", author: "Tara Westover", genre: "Nonfiction", status: "on-loan" },
  { id: "b21", title: "H Is for Hawk", author: "Helen Macdonald", genre: "Nonfiction", status: "available" },
];

/** Stand-in for a catalogue API call: resolves with the collection after a delay. */
export function fetchBooks(delayMs = 1500): Promise<Book[]> {
  return new Promise((resolve) => setTimeout(() => resolve(BOOKS), delayMs));
}
