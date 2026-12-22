---
name: DatePicker
category: Forms
status: beta
since: 0.64.0
import: 'import { DatePicker } from "manhart-ui";'
exports: [DatePicker, DatePickerProps, DatePickerSize, DatePickerVariant, DatePreset, dates]
related: [Calendar, Input, Popover, FormGroup]
---

# DatePicker

> A date field: type a date, or open a calendar from the button and click
> one. A single day or a range. The field shows the value in the user's
> locale ("Dec 21, 2026", "Dec 21 – 28, 2026") and reads typed dates the same
> way; the value is always `"YYYY-MM-DD"`. The calendar opens in a Popover
> under the field, and as a bottom sheet on phones. `variant="trigger"` is the
> slim version: a compact button showing "Dec 21" that only opens the calendar,
> for filter bars and toolbars.

## When to use

- A date in a form: a due date, a birthday, a start date.
- A date range in a form or filter bar: a stay, a report period.
- Anywhere people may already know the date and want to type it.
- A date filter in a toolbar or filter bar → `variant="trigger"`.

## When not to use

- The calendar is the UI (availability, bookings) → `Calendar` inline.
- A handful of fixed periods ("Last 7 days", "This month") → `SegmentedControl` or `Select`.
- A time of day → `Input type="time"`.

## Import

```tsx
import { DatePicker } from "manhart-ui";
```

## Props — `DatePickerProps`

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `"field" \| "trigger"` (`DatePickerVariant`) | `"field"` | `field`: a text input you can type into, with a calendar button. `trigger`: a compact button showing the date that only opens the calendar. |
| `mode` | `"single" \| "range"` | `"single"` | One day, or a start and an end. |
| `value` | `string \| null` (`DateRange \| null` with `range`) | — | Controlled value, `"YYYY-MM-DD"` / `{ start, end }`. |
| `defaultValue` | same as `value` | — | Initial value when uncontrolled. |
| `onChange` | `(value) => void` | — | Called on a pick, a valid typed date, or clearing the field. Range: only once both ends are set. |
| `min` / `max` | `string` | — | Earliest / latest allowed date, for clicks and typing. |
| `isDateDisabled` | `(date: string) => boolean` | — | Block dates in the calendar and when typed. |
| `months` | `1 \| 2` | `1` | Months in the popover. Phones always get 1. |
| `presets` | `DatePreset[]` | — | One-click choices beside the calendar: `{ label, value }`, `value` a date / range or a function returning one (run at click time). |
| `clearable` | `boolean` | `true` | ✕ in the field (with a value) and Clear in the calendar's footer. |
| `showToday` | `boolean` | `true` | Single: a Today button in the footer (when today is allowed). |
| `relative` | `boolean` | `true` | Trigger, single: "Today" / "Tomorrow" / "Yesterday" instead of the date. |
| `align` | `"start" \| "end"` | field `"end"`, trigger `"start"` | Which end the calendar lines up with. |
| `typedYear` | `"current" \| "upcoming"` | `"current"` | A typed date without a year: this year, or the next time it comes round. |
| `minDays` / `maxDays` / `allowBlockedInRange` | | — | Range rules, passed to `Calendar`. |
| `showWeekNumbers` / `renderDay` / `dayLabel` | | — | Passed to `Calendar`. |
| `weekStartsOn` | `number` (0 = Sunday … 6) | the locale's | First weekday column. |
| `locale` | `string` | the browser's | Display, typing and names. |
| `format` | `Intl.DateTimeFormatOptions` | field `{ dateStyle: "medium" }`; trigger `{ month: "short", day: "numeric" }`, plus `year` when it isn't this year | How the value is shown. |
| `size` | `"small" \| "medium" \| "large"` (`DatePickerSize`) | `"medium"` | Field height 40 / 52 / 64px, matching `Input`. |
| `placeholder` | `string` | trigger: `"Pick a date"` / `"Pick dates"` | Empty text. On the field, a format hint ("MM/DD/YYYY") helps typists. |
| `invalid` | `boolean` | `false` | Error border; also picked up from a `FormGroup` with `error`. |
| `disabled` | `boolean` | `false` | Not interactive. |
| `name` | `string` | — | Form field: posts `"YYYY-MM-DD"`, or `"start/end"` for a range. |
| `id`, `aria-label`, `aria-labelledby`, `aria-describedby` | | — | Passed to the text input. Give it a name. |
| `className` | `string` | — | Added to the root. |

## Behavior

- **Typing:** commits on blur or Enter. Reads ISO (`2026-12-21`), numbers in the locale's order (`12/21/2026` in en-US, `21.12.2026` in de), or a month name (`Dec 21`, `21 December 2026`). A missing year means this year. Ranges split on " – ", " - " or " to "; a side without a year borrows the other's (`Dec 28 – Jan 4` rolls into the new year). Anything unreadable, out of `min` / `max` or blocked snaps back to the last value. An empty field clears it.
- **Enter:** the first Enter after typing commits and doesn't submit the form; the next one does.
- **Calendar:** the button (or Alt + ↓ in the field) opens it under the field, right-aligned, with focus on the selected day (else today). Picking a day closes it (range: picking the end), returning focus to the button. Escape, a click outside and Tab out also close it; a half-picked range is dropped.
- **Trigger:** one button (calendar icon, the date, a chevron) at the same heights and border as `Input`, sized to its text. Click, Enter or Space opens the calendar under it; there's no typing. Empty, it shows the placeholder in the muted colour.
- **Presets:** a list beside the calendar (above it on phones); the one matching the value is marked (`aria-pressed`). A click sets the value and closes.
- **Footer:** Clear (with a value) on the left, Today (single, when allowed) on the right. Both close the calendar.
- **Clear:** ✕ in the field empties it and puts focus back in the input.
- **Phones (≤640px):** the calendar opens as a bottom sheet, one month, centred.

## Accessibility

- The text input carries the label, `aria-invalid` and any `FormGroup` message.
- The button is named "Choose date" ("Choose dates" for a range) plus the current value, and has `aria-haspopup="dialog"` / `aria-expanded`.
- Trigger: the button's name is its `aria-label` plus what it shows ("Due, Dec 21"), or `aria-labelledby` plus what it shows; without either, just what it shows. A `FormGroup` hint / error is linked with `aria-describedby`.
- The popover is a labelled non-modal dialog holding a `Calendar` grid; see `Calendar` for its keys and roles.

## Theming

Field and trigger: as `Input` (`--divider`, `--surface000`, `--surface300`
hover, `--text-primary` focus / open, `--red100` invalid); trigger icon and
chevron `--text-secondary`. Button: `--text-secondary`, `--surface200`
hover / open, `--radius-sm`, focus `--link`. Panel: as `Popover`
(`--popover-bg`, `--divider`, `--shadow-200`). Calendar: see `Calendar`.

## Composition

- Labelled field: `<FormGroup hint="MM/DD/YYYY">` › `<Label htmlFor="due">Due</Label>` + `<DatePicker id="due" name="due" />`.
- Stay: `<DatePicker mode="range" months={2} min={dates.today()} minDays={2} aria-label="Stay" />`.
- Report filter: `<DatePicker variant="trigger" mode="range" presets={[{ label: "Last 7 days", value: () => ({ start: dates.addDays(dates.today(), -6), end: dates.today() }) }]} />`.
- Filter bar: `<DatePicker variant="trigger" mode="range" size="small" aria-label="Dates" />` beside a `SearchBar` and `Select`.

## Gotchas

- Build preset values with the exported `dates` helpers (`dates.today()`, `dates.addDays(d, -6)`, `dates.startOfMonth(d)`) so they're computed at click time and stay "YYYY-MM-DD" strings.

- Values are strings, not `Date`s; `new Date(value)` parses as UTC midnight and can land on the previous day. Use `new Date(value + "T00:00")` for local midnight.
- Controlled: `onChange` only fires for complete, valid values; the field keeps the typed text until blur.
- Always name it (`aria-label`, `aria-labelledby` or a `Label htmlFor`).
- Uses state, effects and a portal → **`"use client"`** in Next.js RSC.

## Example

```tsx
import { DatePicker, FormGroup, Label } from "manhart-ui";

const [due, setDue] = useState<string | null>(null);

<FormGroup hint="Type it or pick it">
  <Label htmlFor="due">Due date</Label>
  <DatePicker id="due" name="due" value={due} onChange={setDue} />
</FormGroup>
```
