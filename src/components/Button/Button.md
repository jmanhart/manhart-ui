---
name: Button
category: Actions
status: stable
since: 0.1.0
import: 'import { Button } from "manhart-ui";'
exports: [Button]
related: [Pill, TextLink, Switch]
---

# Button

> The shared action primitive. Three visual weights (primary / secondary /
> tertiary), three sizes, optional leading/trailing icons, and a built-in loading
> spinner. Every value is a manhart-ui token, so it adapts to every theme the host
> app loads.

## When to use

- Any clickable action — submit, cancel, confirm, open a dialog, trigger a flow.
- A toolbar or form action row — mix `primary` for the main action with
  `secondary` / `tertiary` for the rest.
- A pending action that needs feedback — set `loading` for the inline spinner.

## When not to use

- Navigating to another page or URL → use **`TextLink`** (renders an `<a>` with
  link semantics).
- A compact status/filter/stat chip → use **`Pill`**.
- A boolean on/off control → use **`Switch`**.

## Import

```tsx
import { Button } from "manhart-ui";
```

## Props — `ButtonProps`

Extends `ButtonHTMLAttributes<HTMLButtonElement>`, so `onClick`, `type`,
`aria-*`, `form`, and every native button attribute pass straight through.

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `"primary" \| "secondary" \| "tertiary" \| "accent"` | `"primary"` | Visual weight. |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Visual size. |
| `iconLeft` | `ReactNode` | — | Node rendered before the label. |
| `iconRight` | `ReactNode` | — | Node rendered after the label. |
| `loading` | `boolean` | `false` | Hide the label, show a spinner, and disable the button. |
| `disabled` | `boolean` | `false` | Native disabled state (also set implicitly by `loading`). |
| `children` | `ReactNode` | — | The label. Optional — an icon-only button is valid. |
| `className` | `string` | `""` | Extra class on the root for parent overrides. |

## Variants

| `variant` | Look | Use |
|---|---|---|
| `primary` *(default)* | Filled (`--surface300`), bold | The one main action. |
| `secondary` | Transparent with a 2px border | Supporting actions. |
| `tertiary` | Borderless, secondary text color | Low-emphasis / inline actions. |
| `accent` | Filled with the theme's `--accent` (`--accent-text` label), 600 weight | A brand call-to-action that should pop more than `primary` — at most one per view. |

## Sizes

| `size` | Padding | Font |
|---|---|---|
| `small` | `0.625rem 1.25rem` | 14px |
| `medium` *(default)* | `0.875rem 1.75rem` | 16px |
| `large` | `1.125rem 1.5rem` | 18px |

## Behavior

- Renders a native `<button>`; clicks, form submission, and keyboard activation
  (Enter / Space) are the browser's.
- `loading` sets `disabled` as well, so a pending button cannot be re-clicked. The
  label goes transparent (it still names the button for screen readers) and a
  centered spinner (`mui-button-spin`) overlays it.
- `disabled || loading` both drive the native `disabled` attribute.
- Active press nudges `transform: scale(0.98)` for tactile feedback (not while
  disabled).

## Accessibility

- Native `<button>` — full keyboard and screen-reader support for free.
- `:focus-visible` draws a `--focus-width` `--link` outline at `--focus-offset` (2px, 2px).
- **Icon-only buttons** (no `children`) have no accessible name — pass an
  `aria-label`.
- **Known gap:** `loading` is purely visual; it sets no `aria-busy`. Add
  `aria-busy={loading}` yourself if a screen reader should announce the pending state.

## Theming

Token-driven — adapts across light/dark/orange/metal.

| Part | Token |
|---|---|
| Radius / icon gap | `--radius-sm` / `--space-2` |
| Primary fill (hover / active) | `--surface300` (`--surface400` / `--surface500`) |
| Secondary border (hover) | `--surface300` (`--divider`) |
| Tertiary text / hover fill | `--text-secondary` / `--surface100` |
| Label color | `--text-primary` (tertiary: `--text-secondary`) |
| Focus outline | `--link` |

Change the look by changing tokens — never by overriding `.mui-*` classes.

## Composition

- A single flat component — no subcomponents. Internal spans
  (`mui-button__icon`, `mui-button__label`) are layout only, not exported.
- `iconLeft` / `iconRight` take any node (an SVG, a MaskedIcon, an emoji); they
  render inline-flex beside the label.
- With no `children`, only the icon renders — a valid icon-only button.

## Gotchas

- No default `type`: inside a `<form>` a Button submits. Pass `type="button"` for non-submit actions and `type="submit"` explicitly on the submit.
- Interactive → **`"use client"`** in Next.js RSC.
- **`loading` disables the button** — don't rely on `onClick` firing while loading.
- **Icon-only buttons need an `aria-label`** — there's no text to name them.
- It's always a `<button>`. To navigate, use **`TextLink`**, not a Button with an
  onClick router push.
- `loading` sets `color: transparent`, so a colored icon inside a loading button
  still hides — the spinner is the only visible content.

## Example

```tsx
import { Button } from "manhart-ui";

function SaveBar({ onSave, saving }: { onSave: () => void; saving: boolean }) {
  return (
    <div style={{ display: "flex", gap: "0.75rem" }}>
      <Button variant="tertiary">Cancel</Button>
      <Button variant="primary" loading={saving} onClick={onSave}>
        Save changes
      </Button>
    </div>
  );
}
```
