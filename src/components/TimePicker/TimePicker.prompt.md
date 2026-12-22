<!-- GENERATED from TimePicker.md — do not edit. Run `pnpm build:prompts`. -->

Use the `TimePicker` component from manhart-ui (already installed in this project).

A time field: type a time ("2:30 pm", "1430", "noon") or pick from a list every `step` minutes. One time, or a start–end range on the same day where the end list shows durations ("3:00 PM 30 min") and moving the start keeps the length. Values are `"HH:mm"` (24-hour); the field shows them in the user's locale, 12- or 24-hour. `variant="trigger"` is the compact button; `picker="clock"` swaps the list for an analog clock face.

Import:
```tsx
import { TimePicker } from "manhart-ui";
```

Props:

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

Example:
```tsx
import { TimePicker } from "manhart-ui";
import type { TimeRange } from "manhart-ui";

const [slot, setSlot] = useState<TimeRange | null>({ start: "14:00", end: "15:00" });

<TimePicker mode="range" step={15} min="08:00" max="18:00" aria-label="Meeting" value={slot} onChange={setSlot} />
```

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- Values are `"HH:mm"` 24-hour strings whatever the display. Combine with a date as `` `${date}T${time}` `` for a local date-time.
- A range is one day: the end must be after the start. Overnight spans need two pickers and a date.
- Uses state, effects and a portal → **`"use client"`** in Next.js RSC.
