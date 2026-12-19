---
name: CopyField
category: Forms
status: stable
since: 0.19.0
import: 'import { CopyField, CopyButton } from "manhart-ui";'
exports: [CopyField, CopyButton, CopyFieldProps, CopyButtonProps]
related: [Input, Button, FormGroup]
---

# CopyField

> Copy-to-clipboard primitives. `CopyField` is a bordered read-only text
> field with a trailing `CopyButton`. `CopyButton` alone copies its `value`
> and shows "Copied" for 1.5s.

## When to use

- Showing an API key, URL, invite link, CLI command the user should copy.
- `CopyButton` alone: a copy action next to a code block or any text.

## When not to use

- Editable input → **`Input`**.
- Secret that must stay masked → not supported; the value is shown in plain text.

## Import

```tsx
import { CopyField, CopyButton } from "manhart-ui";
```

## Props — `CopyFieldProps`

Extends the input's native attributes (minus `type` / `value` / `className`):
`id`, `name`, `onChange`, `style`, `aria-*`, … pass to the `<input>`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `string` | — | Required. Shown in the input and copied. |
| `label` | `string` | — | `aria-label` of the input; button gets `"Copy <label>"` (else `"Copy"`). |
| `readOnly` | `boolean` | `true` | Input `readOnly`. With `false`, also pass `onChange` and update `value`. |
| `id` | `string` | — | Input id, so `<Label htmlFor>` can name it (then `label` is optional). |
| `mono` | `boolean` | `false` | Monospace font (Monaco/Menlo/Ubuntu Mono). |
| `className` | `string` | `""` | Appended to the wrapper `mui-copy-field`. |

## Props — `CopyButtonProps`

Extends `ButtonHTMLAttributes<HTMLButtonElement>`; rest is spread on the
`<button>` (after its own `aria-live`, so overridable).

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `string` | — | Required. Text written to the clipboard on click. |
| `children` | `ReactNode` | `"Copy"` | Resting label; replaced by the text "Copied" for 1.5s after a successful copy. |
| `onClick` | `(event: MouseEvent<HTMLButtonElement>) => void` | — | Receives the **event**; runs before copying. `event.preventDefault()` cancels the copy. |
| `type` | `button` attr | `"button"` | Won't submit forms by default. |
| `className` | `string` | `""` | Appended to `mui-copy-button`. |

## Behavior

- Copy uses `navigator.clipboard.writeText`, falling back to a hidden
  `<textarea>` + `document.execCommand("copy")`.
- On success: `mui-copy-button--copied` class + label "Copied" for 1500ms
  (timer resets on repeat clicks, cleared on unmount). On failure: nothing
  happens, no error surfaced.
- No `onCopy` callback; there's no way to observe success.
- Focusing the CopyField input selects its whole value.

## Accessibility

- CopyButton has `aria-live="polite"` so the "Copied" swap is announced. When
  it carries an `aria-label` (CopyField's does), the label flips to "Copied"
  too, so the feedback is announced either way.
- Name the field with `id` + `<Label htmlFor>`, or `label`.

## Theming

Field: `--border-width` `--divider` border (hover `--surface300`), `--radius-md`,
`--surface000` bg, `--text-primary`, `--label-size`, padding `--space-2`/`--space-4`;
focus-within outline + border `--link`. Button: `--surface300` border,
`--radius-sm`, transparent bg, hover `--surface100`, active `--surface200`,
copied text `--text-secondary`, focus outline `--link`.

## Composition

- `FormGroup` > `<Label htmlFor="key">` + `<CopyField id="key" …>`.
- `CopyButton` beside a `<pre>` / code block.

## Gotchas

- `readOnly={false}` with no `onChange` is a frozen controlled input — pass `onChange` too, or leave it read-only.
- `CopyButton` `onClick` gets the click event, not the copied value; there is no success callback.
- The "Copied" text is hard-coded English; `children` only sets the resting label.
- Clipboard APIs need a secure context (HTTPS/localhost); failures are silent.

## Example

```tsx
import { CopyButton, CopyField, FormGroup, Label } from "manhart-ui";

<>
<FormGroup>
  <Label htmlFor="api-key">API key</Label>
  <CopyField id="api-key" value={apiKey} mono />
</FormGroup>

<div style={{ display: "flex", gap: 8, alignItems: "center" }}>
  <code>npm i manhart-ui</code>
  <CopyButton value="npm i manhart-ui" />
</div>
</>
```
