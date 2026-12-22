<!-- GENERATED from MonthPicker.md — do not edit. Run `pnpm build:prompts`. -->

Use the `MonthPicker` component from manhart-ui (already installed in this project).

A compact button that opens a 3 × 4 grid of months, for billing periods, monthly reports and card expiry. The grid's title opens twelve years at a time. The value is a `"YYYY-MM"` string; the button shows "Dec 2026" in the user's locale. It looks and behaves like `DatePicker variant="trigger"`.

Import:
```tsx
import { MonthPicker } from "manhart-ui";
```

Props:

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `string \| null` | — | Controlled value, `"YYYY-MM"`. |
| `defaultValue` | `string \| null` | `null` | Initial value when uncontrolled. |
| `onChange` | `(value: string \| null) => void` | — | Called on a pick, This month and Clear. |
| `min` / `max` | `string` | — | Earliest / latest month, `"YYYY-MM"` (a full date works too). |
| `locale` | `string` | the browser's | Month names. |
| `format` | `Intl.DateTimeFormatOptions` | `{ month: "short", year: "numeric" }` | How the button shows the value. |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | 40 / 52 / 64px, matching `Input` and `DatePicker`. |
| `placeholder` | `string` | `"Pick a month"` | Empty text. |
| `clearable` | `boolean` | `true` | Clear and This month in the panel's footer. |
| `align` | `"start" \| "end"` | `"start"` | Which end of the button the panel lines up with. |
| `invalid` / `disabled` | `boolean` | `false` | States; `invalid` is also picked up from a `FormGroup` error. |
| `name` | `string` | — | Form field: posts `"YYYY-MM"`. |
| `id`, `aria-label`, `aria-labelledby`, `aria-describedby` | | — | On the button. Its name is the label plus what it shows. |
| `className` | `string` | — | Added to the root. |

Example:
```tsx
import { MonthPicker } from "manhart-ui";

const [period, setPeriod] = useState<string | null>(null);

<MonthPicker aria-label="Statement" value={period} onChange={setPeriod} max="2026-12" />
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- The value is `"YYYY-MM"`, not a date. For a range of days use `dates.startOfMonth` / `dates.endOfMonth` on `value + "-01"`.
- Uses state and a portal → **`"use client"`** in Next.js RSC.
