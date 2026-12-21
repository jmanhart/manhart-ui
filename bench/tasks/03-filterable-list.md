---
id: 03-filterable-list
title: Filterable library with sidebar filters, search and loading state
page: app/library/page.tsx
route: /library
expects: [SearchBar, Checkbox, Skeleton, Pill]
forbids:
  - '>\s*Loading(?:\.\.\.|…)?\s*<'
  - '<span\b[^>]*style=\{\{[^}]*(?:background|color)'
  - 'from\s+["'']manhart-ui/(?:dist|src)/'
---

Add a library page at `/library` (`app/library/page.tsx`) for browsing a
collection of about 20 books (make up the data: title, author, genre, status).

On the left, filters: tick one or more genres to narrow the list, and an
option to only show books that are available. Above the results, a search box
that filters by title or author as you type. Each book shows its title,
author and a small status tag — Available, On loan or Overdue — that reads
differently for each status.

Pretend the data comes from an API: for the first ~1.5 seconds show
placeholder shapes where the books will appear, not a spinner or "Loading"
text. When the filters and search match nothing, say so.
