<!-- GENERATED from Textarea.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Textarea` component from manhart-ui (already installed in this project).

The multi-line sibling of `Input` — a native `<textarea>` with the same border, focus, invalid and size treatment, so the two sit together in a form without drift. Every `<textarea>` attribute passes through.

Import:
```tsx
import { Textarea } from "manhart-ui";
```

Props:

Extends `TextareaHTMLAttributes<HTMLTextAreaElement>` — `value`, `onChange`,
`placeholder`, `maxLength`, `name`, `ref`… pass through.

| Prop | Type | Default | Description |
|---|---|---|---|
| `rows` | `number` | `3` | Visible text rows (initial height). |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Padding + type matching `Input` at the same size. |
| `invalid` | `boolean` | `false` | Red border + tint; sets `aria-invalid`. Automatic inside a `FormGroup` with `error`. |

Example:
```tsx
import { FormGroup, Label, Textarea } from "manhart-ui";

<FormGroup hint="A sentence or two.">
  <Label htmlFor="bio">Bio</Label>
  <Textarea id="bio" rows={4} value={bio} onChange={(e) => setBio(e.target.value)} />
</FormGroup>
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- Height comes from `rows` (plus user resize), not `size` — `size` only sets padding and type.
- Show errors with `<FormGroup error="…">`, not a hand-rolled message.
- Controlled usage → `"use client"` in Next.js RSC.
