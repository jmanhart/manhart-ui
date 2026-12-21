---
name: Container
category: Layout
status: stable
since: 0.65.0
import: 'import { Container } from "manhart-ui";'
exports: [Container, ContainerProps, ContainerSize, ContainerElement]
related: [Section, Split, Grid, ContentLayout]
---

# Container

> Centres content at a max width with a side gutter. Every size shares one
> gutter, so containers of different widths on a page line up on the same
> left edge.

## When to use

- Capping the content width of a page or of a `Section` band.
- Any page shell that needs a consistent gutter on small screens.

## When not to use

- A readable text column → use **`Prose`**, or **`ContentLayout variant="prose"`**, which cap to a reading measure in `ch`.
- Columns side by side → use **`Split`** or **`Grid`** inside the Container.

## Import

```tsx
import { Container } from "manhart-ui";
```

## Props — `ContainerProps`

`ContainerProps` extends the native element attributes, so `className`,
`style`, `id` and `aria-*` pass straight through.

| Prop | Type | Default | Description |
|---|---|---|---|
| `size` | `"sm" \| "md" \| "lg" \| "xl" \| "full"` | `"lg"` | Content width: 640 / 820 / 1024 / 1200px, or `full` for no cap. |
| `as` | `"div" \| "section" \| "header" \| "footer" \| "main" \| "article" \| "nav" \| "aside"` | `"div"` | The element to render. |
| `children` | `ReactNode` | — | The content. |

## Behavior

- The width is the content width: the gutter sits outside it, so `size="lg"`
  always gives 1024px of content when the viewport is wide enough.
- Below that, the content fills the viewport minus the gutter on each side.
- `full` keeps the gutter but has no max width.

## Accessibility

- Purely structural. Use `as="main"` (once per page) or another landmark
  element when the container is the region itself.

## Theming

| Part | Token |
|---|---|
| Width | `--container-sm` / `--container-md` / `--container-lg` / `--container-wide` |
| Gutter | `--container-gutter` → `--space-5` |

`--container-gutter` is a per-instance override: set it through `style` to
widen or remove the gutter for one container.

## Composition

- Put it inside a **`Section`** for a full-width band with centred content.
- Use the same `size` for every band on a page so their edges line up.

## Gotchas

- `xl` reads `--container-wide`, not `--container-xl`. Tailwind v4 reads `--container-*` for `max-w-*`, so the kit avoids `--container-xl`.
- It adds horizontal padding. Nesting one Container in another doubles the gutter; nest a `Split` or `Grid` instead.

## Example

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
