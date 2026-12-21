<!-- GENERATED from Section.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Section` component from manhart-ui (already installed in this project).

A full-width band of the page: a surface colour, vertical padding and an optional rule above and below. It owns the band, not the content width; put a `Container` inside it for that.

Import:
```tsx
import { Section } from "manhart-ui";
```

Props:

`SectionProps` extends the native element attributes, so `className`,
`style`, `id` and `aria-*` pass straight through.

| Prop | Type | Default | Description |
|---|---|---|---|
| `tone` | `"none" \| "page" \| "raised"` | `"none"` | Band colour: transparent, the page surface (`--surface000`), or one step up (`--surface100`). |
| `spacing` | `"none" \| "sm" \| "md" \| "lg"` | `"md"` | Vertical padding: 0 / 32 / 64 / 96px. |
| `ruled` | `boolean` | `false` | A divider rule above and below the band. |
| `as` | `"section" \| "div" \| "header" \| "footer" \| "main" \| "aside"` | `"section"` | The element to render. |
| `children` | `ReactNode` | — | The band's content, usually a `Container`. |

Example:
```tsx
import { Background, Container, Grid, Section } from "manhart-ui";

function Landing() {
  return (
    <>
      <Section tone="page" spacing="lg">
        <Background intensity="medium">
          <Container size="xl">
            <h1>Records</h1>
          </Container>
        </Background>
      </Section>
      <Section tone="raised" ruled aria-labelledby="new">
        <Container size="xl">
          <h2 id="new">New this week</h2>
          <Grid cols={4}>{/* cards */}</Grid>
        </Container>
      </Section>
    </>
  );
}
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- It doesn't limit the content width. Without a `Container` inside, text runs edge to edge.
- `tone="none"` is transparent: the band shows whatever the page behind it is.
- Setting the `background` shorthand on it in CSS overrides `--section-bg`; retint with `--section-bg` instead.
