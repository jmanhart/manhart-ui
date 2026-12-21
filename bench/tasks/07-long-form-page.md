---
id: 07-long-form-page
title: Long-form article page
page: app/blog/release-notes/page.tsx
route: /blog/release-notes
expects: [Prose]
forbids:
  - 'list-style'
  - '(?:padding|margin)-left|padding-inline-start'
  - 'from\s+["'']manhart-ui/(?:dist|src)/'
---

Add a blog post page at `/blog/release-notes` (`app/blog/release-notes/page.tsx`)
for an article called "What we shipped this quarter".

Write the content inline as normal article markup: an intro paragraph, a few
section headings, a bulleted list of features, a numbered list of upgrade
steps, a pull quote from a customer, a horizontal rule before a short
"Thanks" section, some inline code and a link. It should read like a
well-typeset article: comfortable line length, consistent spacing between
blocks, and lists and quotes that look like they belong to the site.
