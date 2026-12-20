<!-- GENERATED from Prose.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Prose` component from manhart-ui (already installed in this project).

Typographic styles for long-form content whose markup you don't control — Markdown, CMS output, case studies, release notes. Wrap it and plain `ul`, `ol`, `li`, nested lists, `blockquote` and `hr` pick up the kit's styles (borrowed from manhart.io): hanging markers, tokenised spacing, tertiary markers. Also available as the `mui-prose` class for non-React apps.

Import:
```tsx
import { Prose } from "manhart-ui";
```

Props:

Extends `HTMLAttributes<HTMLElement>` (`id`, `className`, `style`…).

| Prop | Type | Default | Description |
|---|---|---|---|
| `as` | `ElementType` | `"div"` | Element to render (`"article"`, `"section"`…). |
| `marker` | `"disc" \| "circle" \| "square" \| "dash" \| "none"` | — (token: disc) | Bullet style for this block's top-level `ul`s. |

Example:
```tsx
import { Prose } from "manhart-ui";

function ReleaseNotes() {
  return (
    <Prose as="article">
      <h2>0.48.0</h2>
      <ul>
        <li>New: Prose for long-form content.</li>
        <li>
          Lists:
          <ul>
            <li>hanging disc markers</li>
            <li>nested circles</li>
          </ul>
        </li>
      </ul>
      <blockquote>
        <p>Make it work, make it right, make it fast.</p>
      </blockquote>
    </Prose>
  );
}
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- A list **with a class** is ignored on purpose. To style your own classed list like prose, drop the class or style it yourself.
- `marker` only changes top-level bullets; nested ones still use `--list-marker-nested`.
- `status: beta`: more bullet styles (custom glyphs, icons) are planned; the `marker` prop and tokens above won't change.
