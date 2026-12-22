---
name: MonthPicker
category: Forms
status: beta
since: 0.64.0
import: 'import { MonthPicker } from "manhart-ui";'
exports: [MonthPicker, MonthPickerProps]
related: [DatePicker, Calendar, Select]
---

# MonthPicker

> A compact button that opens a 3 × 4 grid of months, for billing periods,
> monthly reports and card expiry. The grid's title opens twelve years at a
> time. The value is a `"YYYY-MM"` string; the button shows "Dec 2026" in the
> user's locale. It looks and behaves like `DatePicker variant="trigger"`.

## When to use

- A whole month is the unit: a statement, a report, a subscription period.
- Card expiry or anything else that's "month and year".

## When not to use

- A specific day → `DatePicker`.
- The last few months only ("This month", "Last month") → `SegmentedControl`.

## Import

```tsx
import { MonthPicker } from "manhart-ui";
```

## Props — `MonthPickerProps`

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

## Behavior

- **Open:** click, Enter or Space. Focus lands on the picked month, else this month.
- **Grid keys:** ← → a month, ↑ ↓ three months, Home / End the row's ends, Page Up / Down a year; moving off either end pages the year. Enter picks and closes.
- **Years:** the title ("2026") opens twelve years; pick one to see its months.
- **Footer:** Clear (with a value) and This month (when allowed).
- **Phones:** a bottom sheet, like every Popover.

## Accessibility

- The button: `aria-haspopup="dialog"` / `aria-expanded`; named by `aria-label` plus the value ("Statement, Dec 2026").
- Months and years are `role="grid"` with full names ("December 2026"); this month has `aria-current="date"`, the picked one `aria-selected`.

## Theming

As `DatePicker`'s trigger and `Calendar`: field tokens (`--divider`,
`--surface000`, `--text-primary`, `--red100`), picked cell `--text-primary` /
`--surface000`, hover `--text-primary` mixed into transparent, focus `--link`.

## Gotchas

- The value is `"YYYY-MM"`, not a date. For a range of days use `dates.startOfMonth` / `dates.endOfMonth` on `value + "-01"`.
- Uses state and a portal → **`"use client"`** in Next.js RSC.

## Example

```tsx
import { MonthPicker } from "manhart-ui";

const [period, setPeriod] = useState<string | null>(null);

<MonthPicker aria-label="Statement" value={period} onChange={setPeriod} max="2026-12" />
```
