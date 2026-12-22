<!-- GENERATED from DatePicker.md — do not edit. Run `pnpm build:prompts`. -->

Use the `DatePicker` component from manhart-ui (already installed in this project).

A date field: type a date, or open a calendar from the button and click one. A single day or a range. The field shows the value in the user's locale ("Dec 21, 2026", "Dec 21 – 28, 2026") and reads typed dates the same way; the value is always `"YYYY-MM-DD"`. The calendar opens in a Popover under the field, and as a bottom sheet on phones. `variant="trigger"` is the slim version: a compact button showing "Dec 21" that only opens the calendar, for filter bars and toolbars.

Import:
```tsx
import { DatePicker } from "manhart-ui";
```

Props:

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

Example:
```tsx
import { DatePicker, FormGroup, Label } from "manhart-ui";

const [due, setDue] = useState<string | null>(null);

<FormGroup hint="Type it or pick it">
  <Label htmlFor="due">Due date</Label>
  <DatePicker id="due" name="due" value={due} onChange={setDue} />
</FormGroup>
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- Build preset values with the exported `dates` helpers (`dates.today()`, `dates.addDays(d, -6)`, `dates.startOfMonth(d)`) so they're computed at click time and stay "YYYY-MM-DD" strings.
- Values are strings, not `Date`s; `new Date(value)` parses as UTC midnight and can land on the previous day. Use `new Date(value + "T00:00")` for local midnight.
- Controlled: `onChange` only fires for complete, valid values; the field keeps the typed text until blur.
- Always name it (`aria-label`, `aria-labelledby` or a `Label htmlFor`).
- Uses state, effects and a portal → **`"use client"`** in Next.js RSC.
