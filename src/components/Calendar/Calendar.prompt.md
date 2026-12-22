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
| `showWeekNumbers` | `boolean` | `false` | An ISO week-number column (ISO weeks start Monday, whatever the first column). |
| `renderDay` | `(date: string) => ReactNode` | — | Tiny content under a day's number: a dot, a count, a price. |
| `dayLabel` | `(date: string) => string \| undefined` | — | Words added to a day's accessible name ("3 events"), to match `renderDay`. |
| `minDays` / `maxDays` | `number` | — | Range: shortest / longest pick in days, counting both ends. Days that would break it dim while picking. |
| `allowBlockedInRange` | `boolean` | `false` | Range: let a span cross blocked days. Off, the far end stops at the nearest blocked day. |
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
- A range won't cross a blocked day unless `allowBlockedInRange`; the check looks up to a year (or `maxDays`) either way.
- `renderDay` content has ~10px under a 40px cell; a dot or two digits, not words. Use `dayLabel` so screen readers get the same information.
- Controlled range: store the partial `{ start, end: null }` too, or the first click is lost.
- Uses state and effects → **`"use client"`** in Next.js RSC.
