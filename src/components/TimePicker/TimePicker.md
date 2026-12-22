---
name: TimePicker
category: Forms
status: beta
since: 0.64.0
import: 'import { TimePicker } from "manhart-ui";'
exports: [TimePicker, TimePickerProps, TimePickerSize, TimePickerVariant, TimePickerPicker, TimeRange]
related: [DatePicker, Combobox, Input, FormGroup]
---

# TimePicker

> A time field: type a time ("2:30 pm", "1430", "noon") or pick from a list
> every `step` minutes. One time, or a start–end range on the same day where
> the end list shows durations ("3:00 PM 30 min") and moving the start keeps
> the length. Values are `"HH:mm"` (24-hour); the field shows them in the
> user's locale, 12- or 24-hour. `variant="trigger"` is the compact button;
> `picker="clock"` swaps the list for an analog clock face.

## When to use

- A time of day in a form: a reminder, opening hours, a delivery slot.
- A meeting or booking span on one day (`mode="range"`).
- A time filter in a toolbar (`variant="trigger"`).

## When not to use

- A duration ("45 minutes") → `Input type="number"` or `SegmentedControl`.
- A handful of fixed slots ("Morning", "Afternoon") → `SegmentedControl` or `Select`.
- Spans that cross midnight → two TimePickers plus your own date logic.

## Import

```tsx
import { TimePicker } from "manhart-ui";
```

## Props — `TimePickerProps`

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `"field" \| "trigger"` (`TimePickerVariant`) | `"field"` | `field`: a text input you can type into, with the list under it. `trigger`: a compact button that opens the list. |
| `picker` | `"list" \| "clock"` (`TimePickerPicker`) | `"list"` | What opens: rows every `step` minutes, or a clock face in a popover (hours, then minutes) with Cancel / Set. |
| `mode` | `"single" \| "range"` | `"single"` | One time, or a start and an end on the same day. |
| `value` | `string \| null` (`TimeRange \| null` with `range`) | — | Controlled value, `"HH:mm"` / `{ start, end }`. |
| `defaultValue` | same as `value` | — | Initial value when uncontrolled. |
| `onChange` | `(value) => void` | — | Picks, valid typed times and clears. Range: `end` is null until it's set. |
| `min` / `max` | `string` (`"HH:mm"`) | `"00:00"` / `"23:59"` | First / last time in the list and allowed when typed. |
| `step` | `number` (minutes) | `30` | Gap between rows. Typing can land between them. |
| `isTimeDisabled` | `(time: string) => boolean` | — | Block times (lunch, booked slots): shown struck out, can't be picked or typed. |
| `hour12` | `boolean` | the locale's | 12-hour (2:30 PM) or 24-hour (14:30). |
| `locale` | `string` | the browser's | Display and the AM / PM words it reads. |
| `size` | `"small" \| "medium" \| "large"` (`TimePickerSize`) | `"medium"` | 40 / 52 / 64px, matching `Input` and `DatePicker`. |
| `placeholder` | `string` | trigger `"Pick a time"` / `"Pick times"`; range field `"Start"` | Empty text. |
| `clearable` | `boolean` | `true` | ✕ in the field (with a value); a Clear row at the end of the trigger's list. |
| `showDuration` | `boolean` | `true` | Range: end rows show the length after the time. |
| `align` | `"start" \| "end"` | `"start"` | Which end of the field the list lines up with. |
| `invalid` / `disabled` | `boolean` | `false` | States; `invalid` is also picked up from a `FormGroup` error. |
| `name` | `string` | — | Form field: posts `"HH:mm"`, or `"start/end"` once both are set. |
| `id`, `aria-label`, `aria-labelledby`, `aria-describedby` | | — | On the input (the start input in a range) or the trigger button. |
| `className` | `string` | — | Added to the root. |

## Behavior

- **List:** click the field or press ↓ / ↑ to open it; it opens scrolled to the value, else to the time nearest now. ↓ ↑ move (skipping blocked rows), Home / End jump, Enter picks, Escape closes (a second Escape drops typing), Tab moves on. A press outside closes it.
- **Typing:** commits on blur or Enter. Reads `14:30`, `2:30 pm`, `2.30p`, `2 p.m.`, `230`, `1430`, `2pm`, `noon`, `midnight`, `14h30` and the locale's own AM / PM words. Without AM / PM the hour is read as written (24-hour). While you type, the list highlights the nearest row. Unreadable, out-of-range or blocked times snap back; an empty field clears.
- **Range (field):** two inputs with a dash. The end list starts one `step` after the start and shows durations. Changing the start keeps the length (moving a meeting); an end at or before the start clears.
- **Trigger:** a button showing "2:30 PM" or "2:00 – 3:30 PM". The list takes focus; a range lists Start, then End (highlighting the old length from the new start). Picking returns focus to the button.

- **Clock face (`picker="clock"`):** the field's clock icon becomes a button (Alt + ↓ in the field too); the trigger opens it directly. Pick the hour on the face (drag or click; 24-hour puts 13–00 on an inner ring), then the minutes. The face keeps to the list's grid — every `step` from `min` — and snaps to the nearest allowed minute; hours and minutes outside it are dimmed and struck through. It opens on the value, else the allowed time nearest now (an end: an hour after its start). Now jumps there. AM / PM switches sit in the header. Set (or Enter / releasing on a minute) keeps it; Cancel or Escape leave the value alone. A range trigger has Start / End tabs above the face; a range field has a clock on each half, and the end's only allows times after the start and shows the length. The hand sweeps the short way round (no motion under `prefers-reduced-motion`).

## Accessibility

- Field: WAI-ARIA combobox: the input has `role="combobox"`, `aria-expanded`, `aria-controls` and `aria-activedescendant`; focus stays in it while ↓ ↑ move through a `listbox`. Range inputs are named "{label}, start" / "{label}, end".
- Trigger: `aria-haspopup="listbox"` / `aria-expanded`; named by `aria-label` plus what it shows ("Meeting, 2:00 – 3:30 PM"); the listbox takes focus with `aria-activedescendant`.
- Options carry `aria-selected` / `aria-disabled`; durations are part of the option text.
- Clock: the face is a `role="slider"` (Hour, then Minute) with `aria-valuetext` ("2:30 PM") and `aria-valuemin` / `aria-valuemax` set to the reachable hours / minutes. Arrows step an hour or to the next allowed minute, Page Up / Down three hours or 15 minutes, Home / End the first / last reachable, Enter moves on. Type digits to jump ("7", "30"; "1930"), and A / P to switch the half of the day. The hour / minute readouts and AM / PM are toggle buttons (`aria-pressed`); a time that can't be set is said under the face.

## Theming

Field and trigger: as `DatePicker` (Input tokens, `--text-secondary` icon).
List: `--popover-bg`, `--divider`, `--shadow-200`, `--radius-md`; rows
`--text-primary` mixed into transparent (8% active, 14% selected), hints
`--text-secondary`, blocked `--text-tertiary`; trigger focus `--link`. Motion
`--duration-fast`, `--ease-out`.

## Composition

- Meeting: `<DatePicker />` + `<TimePicker mode="range" step={15} aria-label="Meeting" />` in a `Split` or a row.
- Opening hours: one `TimePicker mode="range"` per day with `min="06:00" max="22:00"`.
- Delivery slot: `variant="trigger" step={60} isTimeDisabled={(t) => full.has(t)}`.

## Gotchas

- Values are `"HH:mm"` 24-hour strings whatever the display. Combine with a date as `` `${date}T${time}` `` for a local date-time.
- A range is one day: the end must be after the start. Overnight spans need two pickers and a date.
- Uses state, effects and a portal → **`"use client"`** in Next.js RSC.

## Example

```tsx
import { TimePicker } from "manhart-ui";
import type { TimeRange } from "manhart-ui";

const [slot, setSlot] = useState<TimeRange | null>({ start: "14:00", end: "15:00" });

<TimePicker mode="range" step={15} min="08:00" max="18:00" aria-label="Meeting" value={slot} onChange={setSlot} />
```
