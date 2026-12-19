<!-- GENERATED from CopyField.md — do not edit. Run `pnpm build:prompts`. -->

Use the `CopyField` component from manhart-ui (already installed in this project).

Copy-to-clipboard primitives. `CopyField` is a bordered read-only text field with a trailing `CopyButton`. `CopyButton` alone copies its `value` and shows "Copied" for 1.5s.

Import:
```tsx
import { CopyField, CopyButton } from "manhart-ui";
```

Props:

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

Example:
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

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- `readOnly={false}` with no `onChange` is a frozen controlled input — pass `onChange` too, or leave it read-only.
- `CopyButton` `onClick` gets the click event, not the copied value; there is no success callback.
- The "Copied" text is hard-coded English; `children` only sets the resting label.
- Clipboard APIs need a secure context (HTTPS/localhost); failures are silent.
