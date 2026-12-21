---
id: 02-confirm-dialog
title: Confirm before deleting a project
page: app/projects/page.tsx
route: /projects
expects: [Modal, Button]
forbids:
  - '\b(?:window\.)?confirm\('
  - '<dialog\b'
  - 'from\s+["'']manhart-ui/(?:dist|src)/'
---

Add a projects page at `/projects` (`app/projects/page.tsx`) that lists a
handful of hard-coded projects (name + last updated date), each with a way to
delete it.

Deleting is permanent, so ask first: a confirmation that names the project,
explains it can't be undone, and offers Cancel and a clearly destructive
Delete. Cancelling, pressing Escape or clicking outside leaves everything as
it was; confirming removes the project from the list. Keyboard users must be
able to do the whole thing without a mouse.
