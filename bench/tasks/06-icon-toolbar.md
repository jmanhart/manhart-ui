---
id: 06-icon-toolbar
title: Icon-only toolbar with hover labels and a disabled action
page: app/editor/page.tsx
route: /editor
expects: [Button, Tooltip, '*Icon']
forbids:
  - '\btitle=\{?\s*["'']'
  - '<svg\b'
  - 'from\s+["'']manhart-ui/(?:dist|src)/'
---

Add a document editor page at `/editor` (`app/editor/page.tsx`): a heading,
a short paragraph of placeholder text, and a compact toolbar above it.

The toolbar has four icon-only actions: copy link, search, lock the document,
and close. Hovering or tabbing to an action shows a short hint saying what
it does. Lock isn't available for this document, so it's shown but can't be
used. Screen-reader users must still know what every action is. Wire copy
link to actually copy the page URL; the others can just log.
