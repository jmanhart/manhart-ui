---
name: Calendar
category: Forms
status: beta
since: 0.64.0
import: 'import { Calendar } from "manhart-ui";'
exports: [Calendar, CalendarProps, CalendarSize, CalendarMode, DateRange]
related: [DatePicker, Popover, Card]
---

# Calendar

> A month grid for picking a day or a range, right on the page: a booking
> sidebar, an availability panel, a filter. One month or two side by side,
> 40px or slim 32px cells. Values are `"YYYY-MM-DD"` strings, month and
> weekday names come from `Intl`, and the week starts where the locale says.
> `DatePicker` puts the same grid in a popover under a field.

## When to use

- The calendar itself is the UI: availability, bookings, a date filter in a sidebar.
- Picking a range where seeing both ends at once matters (`mode="range" months={2}`).
- A compact inline picker in a toolbar or card (`size="small"`).

## When not to use

- A date field in a form → `DatePicker` (typing plus a popover calendar).
- A date and time → not supported yet; pair with an `Input type="time"`.
- Years-away dates (birthdays) → `DatePicker`; typing beats paging back decades.

## Import

```tsx
import { Calendar } from "manhart-ui";
```

## Props — `CalendarProps`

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

## Behavior

- **Picking:** click a day. Outside days pick and page to their month. Range: the first click sets the start, the second the end (swapped if it's earlier); hovering or arrowing between them previews the span with a lighter band and an outlined end. A third click starts a new range.
- **Paging:** ‹ › change the month; Page Up / Down too, Shift for a year. Disabled at `min` / `max`.
- **Jumping:** the (first) month title is a button: it opens a 3 × 4 grid of months; that grid's title opens twelve years. Pick a year → its months → its days. Arrows, Home / End and Page Up / Down work in both grids.
- **Range rules:** after the first click, days the end can't reach dim and can't be picked: beyond `maxDays`, closer than `minDays`, or past the nearest blocked day (unless `allowBlockedInRange`).
- **Keys** (on a day): ← → a day, ↑ ↓ a week, Home / End the start / end of the week, Page Up / Down a month (Shift: a year), Enter / Space pick. Moving past the visible months pages along; moves stop at `min` / `max`.
- **Roving focus:** only one day is tabbable (the selection, else today, clamped into range). Paging carries it to the same day in the new month.
- **Grid:** always six weeks, so the height never jumps between months.
- **Today:** bold with a dot underneath, from the user's own clock.

## Accessibility

- The month title button is named "December 2026, choose a month"; the month and year grids are `role="grid"` with full names ("January 2027").
- Week numbers are row headers (`<th scope="row">`).
- Each month is a `role="grid"` table labelled by its "December 2026" title, which is `aria-live="polite"` so paging is announced.
- Weekday headers are `<th scope="col">` with the full name in `<abbr title>`.
- Days are buttons labelled with the full date ("Monday, December 21, 2026"); today has `aria-current="date"`, blocked days `aria-disabled`, picked cells `aria-selected` (the whole span in a range, `aria-multiselectable` on the grid).
- ‹ › are named "Previous month" / "Next month".

## Theming

Picked day: `--text-primary` fill, `--surface000` text. Hover and range band:
`--text-primary` mixed into transparent (8% / 12%; 7% while previewing), so
they read on any surface. Muted: `--text-secondary` (arrows), `--text-tertiary`
(weekdays, outside and blocked days). Title: `--font-heading` (Pirata One in
metal). Focus: `--link`. Shape: `--radius-md` days, `--radius-sm` arrows.
Motion: `--duration-fast`, `--ease-standard`.

## Composition

- Booking sidebar: `<Card>` › `<Calendar mode="range" months={2} min={today} isDateDisabled={booked} minDays={2} />` (at least one night; won't cross a booked night).
- Availability: `renderDay={(d) => slots[d] ? <Dot /> : null}` + `dayLabel={(d) => slots[d] && \`${slots[d]} slots\`}`.
- Slim filter: `<Calendar size="small" />` in a `Sidebar` or toolbar `Popover`.
- In a form: `name="date"`; a range posts `"2026-12-21/2026-12-28"` (ISO 8601 interval).

## Gotchas

- Values are strings, not `Date`s. Build one with `new Date(value + "T00:00")` if you need it; `new Date(value)` alone parses as UTC midnight and can show the day before.
- A range won't cross a blocked day unless `allowBlockedInRange`; the check looks up to a year (or `maxDays`) either way.
- `renderDay` content has ~10px under a 40px cell; a dot or two digits, not words. Use `dayLabel` so screen readers get the same information.
- Controlled range: store the partial `{ start, end: null }` too, or the first click is lost.
- Uses state and effects → **`"use client"`** in Next.js RSC.

## Example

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
