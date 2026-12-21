---
id: 05-app-header
title: Site header with navigation and theme switching
page: app/layout.tsx
route: /
expects: [AppBar, ThemeToggle]
forbids:
  - 'setAttribute\(\s*["'']data-theme'
  - 'localStorage\.setItem\(\s*["'']manhart-theme'
  - 'from\s+["'']manhart-ui/(?:dist|src)/'
---

Give the whole site a header, rendered from the root layout
(`app/layout.tsx`) so it shows on every page, including the home page at `/`.

It has the site name on the left linking home, links to Work, Writing, About
and an external GitHub link, and a control on the right to switch the site's
colour theme. The current page's link should look current. On phones the
links shouldn't wrap or overflow — collapse them into a menu.

The chosen theme should stick when the page is reloaded.
