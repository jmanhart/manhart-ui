---
id: 01-settings-form
title: Account settings form with validation and save result
page: app/settings/page.tsx
route: /settings
expects: [FormGroup, Label, Input, Switch, Button, Alert]
forbids:
  - '\b(?:window\.)?alert\('
  - 'from\s+["'']manhart-ui/(?:dist|src)/'
---

Add an account settings page at `/settings` (`app/settings/page.tsx`).

It edits the user's display name, email address and whether they get the
weekly newsletter (on/off). Name and email are required, and the email has to
look like an email. When something's wrong, point at the field that needs
fixing instead of a generic popup.

There's no backend yet — fake the save: wait about a second, then succeed,
unless the name is "fail", in which case it fails. After submitting, show a
clear "saved" or "couldn't save" message at the top of the form, and don't let
people double-submit while it's saving.
