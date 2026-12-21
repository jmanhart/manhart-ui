---
id: 08-nextjs-setup
title: Set the app up to use the UI kit
page: app/page.tsx
route: /
expects: [Toaster, toast]
forbids:
  - 'from\s+["'']manhart-ui/(?:dist|src)/'
  - '\b(?:window\.)?alert\('
---

Set this app up to use the UI kit properly before we start building screens.

The app should load the kit's styles and its fonts, use the kit's page
background and text colours, and come up in the visitor's last-chosen colour
theme with no flash of the wrong theme on load (dark if they never chose).
Wire up app-wide notifications so any page can pop a short message.

Prove it on the home page (`app/page.tsx`): keep a heading and add an action
that shows a "Saved" notification when clicked.
