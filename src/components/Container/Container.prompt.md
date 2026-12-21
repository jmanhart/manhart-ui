<!-- GENERATED from Container.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Container` component from manhart-ui (already installed in this project).

Centres content at a max width with a side gutter. Every size shares one gutter, so containers of different widths on a page line up on the same left edge.

Import:
```tsx
import { Container } from "manhart-ui";
```

Props:

`ContainerProps` extends the native element attributes, so `className`,
`style`, `id` and `aria-*` pass straight through.

| Prop | Type | Default | Description |
|---|---|---|---|
| `size` | `"sm" \| "md" \| "lg" \| "xl" \| "full"` | `"lg"` | Content width: 640 / 820 / 1024 / 1200px, or `full` for no cap. |
| `as` | `"div" \| "section" \| "header" \| "footer" \| "main" \| "article" \| "nav" \| "aside"` | `"div"` | The element to render. |
| `children` | `ReactNode` | — | The content. |

Example:
```tsx
import { Container, Section } from "manhart-ui";

function Page() {
  return (
    <Section>
      <Container size="xl" as="main">
        <h1>Records</h1>
      </Container>
    </Section>
  );
}
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- `xl` reads `--container-wide`, not `--container-xl`. Tailwind v4 reads `--container-*` for `max-w-*`, so the kit avoids `--container-xl`.
- It adds horizontal padding. Nesting one Container in another doubles the gutter; nest a `Split` or `Grid` instead.
