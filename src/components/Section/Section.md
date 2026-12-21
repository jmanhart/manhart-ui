---
name: Section
category: Layout
status: stable
since: 0.65.0
import: 'import { Section } from "manhart-ui";'
exports: [Section, SectionProps, SectionTone, SectionSpacing, SectionElement]
related: [Container, Background, Split, Grid]
---

# Section

> A full-width band of the page: a surface colour, vertical padding and an
> optional rule above and below. It owns the band, not the content width; put
> a `Container` inside it for that.

## When to use

- Stacking a page out of horizontal bands: a hero, a feature row, a banner.
- A band that should read as a different surface from the one above it.

## When not to use

- A bordered, padded panel inside the content → use **`Card`**.
- Limiting how wide the content runs → use **`Container`** (inside the Section).
- Adding texture → wrap the content in **`Background`**.

## Import

```tsx
import { Section } from "manhart-ui";
```

## Props — `SectionProps`

`SectionProps` extends the native element attributes, so `className`,
`style`, `id` and `aria-*` pass straight through.

| Prop | Type | Default | Description |
|---|---|---|---|
| `tone` | `"none" \| "page" \| "raised"` | `"none"` | Band colour: transparent, the page surface (`--surface000`), or one step up (`--surface100`). |
| `spacing` | `"none" \| "sm" \| "md" \| "lg"` | `"md"` | Vertical padding: 0 / 32 / 64 / 96px. |
| `ruled` | `boolean` | `false` | A divider rule above and below the band. |
| `as` | `"section" \| "div" \| "header" \| "footer" \| "main" \| "aside"` | `"section"` | The element to render. |
| `children` | `ReactNode` | — | The band's content, usually a `Container`. |

## Behavior

- Full width, no horizontal padding: the `Container` inside sets the gutter.
- Two adjacent `ruled` bands share one rule instead of stacking two.

## Accessibility

- Renders a `<section>` by default. Give it an `aria-labelledby` pointing at
  its heading when it's a landmark-worthy region; use `as="div"` for a band
  that's only visual.

## Theming

Token-driven — the band follows light/dark/orange/metal.

| Part | Token |
|---|---|
| Colour | `--section-bg` → `page` `--surface000`, `raised` `--surface100` |
| Rule | `--divider`, `--border-width` |
| Padding | `--space-6` / `--space-10` / `--space-12` |

`--section-bg` is a per-instance override: set it through `style` (or an app
class) to retint one band, or to flip a band per theme.

## Composition

- `Section` › `Container` › content is the standard stack for a page band.
- `Section` › `Background` › `Container` adds texture to the band; set the
  band's colour with `tone`, the texture paints over it.
- Alternate `tone="page"` and `tone="raised"` bands to separate sections
  without rules.

## Gotchas

- It doesn't limit the content width. Without a `Container` inside, text runs edge to edge.
- `tone="none"` is transparent: the band shows whatever the page behind it is.
- Setting the `background` shorthand on it in CSS overrides `--section-bg`; retint with `--section-bg` instead.

## Example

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
