<!-- GENERATED from Calendar.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Calendar` component from manhart-ui (already installed in this project).

A month grid for picking a day or a range, right on the page: a booking sidebar, an availability panel, a filter. One month or two side by side, 40px or slim 32px cells. Values are `"YYYY-MM-DD"` strings, month and weekday names come from `Intl`, and the week starts where the locale says. `DatePicker` puts the same grid in a popover under a field.

Import:
```tsx
import { Calendar } from "manhart-ui";
```

Props:

| Prop | Type | Default | Description |
|---|---|---|---|
| `mode` | `"single" \| "range"` (`CalendarMode`) | `"single"` | One day, or a start and an end. |
| `value` | `string \| null` (`DateRange \| null` with `range`) | — | Controlled value. `DateRange` is `{ start, end }`; `end` is null between the two clicks. |
| `defaultValue` | same as `value` | — | Initial value when uncontrolled. |
| `onChange` | `(value) => void` | — | Single: every pick. Range: the first click (`end: null`), then the second. |
| `min` / `max` | `string` | — | Earliest / latest pickable `"YYYY-MM-DD"`. Paging stops at their months. |
| `isDateDisabled` | `(date: string) => boolean` | — | Block dates (weekends, booked days). Blocked days stay focusable but can't be picked. |
| `month` | `string` (`"YYYY-MM"`) | — | Controlled visible month (the first one with `months={2}`). |
| `defaultMonth` | `string` | selection's month, else today's | Initial visible month when uncontrolled. |
| `onMonthChange` | `(month: string) => void` | — | Called when paging or keyboard moves change the month. |
| `months` | `1 \| 2` | `1` | Months side by side; they wrap onto two rows when there's no room. |
| `weekStartsOn` | `number` (0 = Sunday … 6) | the locale's | First column. |
| `locale` | `string` | the browser's | BCP 47 tag for month and weekday names and day labels. |
| `size` | `"small" \| "medium"` (`CalendarSize`) | `"medium"` | Cells 32px or 40px. |
| `showOutsideDays` | `boolean` | `true` with 1 month, `false` with 2 | Fill the first and last weeks with the neighbouring months' days. |
| `name` | `string` | — | Form field: posts `"YYYY-MM-DD"`, or `"start/end"` for a range (empty until both are picked). |
| `autoFocus` | `boolean` | `false` | Focus the active day on mount (marks it `data-autofocus` for Popover / Modal). |
| `aria-label` | `string` | — | Name for the whole calendar group. |
| `className` | `string` | — | Added to the root. |

Example:
```tsx
import { Calendar } from "manhart-ui";
import type { DateRange } from "manhart-ui";

const [stay, setStay] = useState<DateRange | null>(null);

<Calendar
  mode="range"
  months={2}
  min="2026-12-21"
  value={stay}
  onChange={setStay}
  aria-label="Stay"
/>
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- Values are strings, not `Date`s. Build one with `new Date(value + "T00:00")` if you need it; `new Date(value)` alone parses as UTC midnight and can show the day before.
- `isDateDisabled` blocks the ends of a range, not the days between them; check the span yourself if blocked days can't be inside it.
- Controlled range: store the partial `{ start, end: null }` too, or the first click is lost.
- Uses state and effects → **`"use client"`** in Next.js RSC.
