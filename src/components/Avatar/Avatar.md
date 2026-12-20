---
name: Avatar
category: Data display
status: stable
since: 0.61.0
import: 'import { Avatar, AvatarGroup } from "manhart-ui";'
exports: [Avatar, AvatarGroup, avatarInitials, AvatarProps, AvatarGroupProps, AvatarSize, AvatarShape, AvatarStatus]
related: [Tooltip, Pill, Combobox]
---

# Avatar

> A person's or organisation's picture. With no `src`, or one that fails to
> load, it shows initials on a colour picked from the name: the same name
> always gets the same colour, and every colour reads in every theme. Circle
> or square, five sizes, an optional presence dot and name tooltip.
> `AvatarGroup` stacks several with a "+N".

## When to use

- Next to a name in lists, comments, table rows, headers.
- Showing who's involved: reviewers, assignees, viewers (`AvatarGroup`).
- Organisation or app logos (`shape="square"`).

## When not to use

- Decorative images → `<img>`.
- A status on its own, with no person → `Pill`.

## Import

```tsx
import { Avatar, AvatarGroup } from "manhart-ui";
```

## Props — `AvatarProps`

Also accepts any `HTMLAttributes<HTMLSpanElement>`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `name` | `string` | — | **Required.** Accessible name, initials, and the fallback colour. |
| `src` | `string` | — | Image URL. Initials when missing, empty or broken. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` (`AvatarSize`) | `"md"` | 20 / 24 / 32 / 40 / 56px. |
| `shape` | `"circle" \| "square"` (`AvatarShape`) | `"circle"` | Square (rounded) for orgs and apps. |
| `status` | `"online" \| "away" \| "busy" \| "offline"` (`AvatarStatus`) | — | Presence dot, bottom-right. |
| `tooltip` | `boolean` | `false` | Show `name` in a `Tooltip` on hover. |

## Props — `AvatarGroupProps`

Also accepts any `HTMLAttributes<HTMLDivElement>`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `max` | `number` | `4` | Most avatars shown; past it, the last slot becomes "+N". |
| `size` | `AvatarSize` | `"md"` | Applied to every avatar in the group. |
| `children` | `Avatar` elements | — | **Required.** |

`avatarInitials(name)` is exported too.

## Behavior

- Initials: the first letter of the first and last word ("Ada Lovelace" → "AL"); one word → one letter; `xs` always shows one letter.
- Fallback colour: a stable hash of the name picks one of six hues (`--avatar-1…6`), tinted 20% into the theme's surface for the background and 80% into its text colour for the letters.
- A broken `src` switches to initials; a new `src` tries the image again.
- Group: avatars overlap by 15% of their size, each ringed in `--mui-avatar-ring`; "+N" is focusable and lists the hidden names in a tooltip.

## Accessibility

- `role="img"` with `aria-label` = `name`, plus the status: "Ada Lovelace (online)". Status isn't conveyed by colour alone.
- The image has `alt=""` (the wrapper carries the name).
- Group: `role="group"` named "N people"; "+N" is named "N more: …names".
- `tooltip` is pointer-only (avatars aren't focusable); the name is still in the accessible name.

## Theming

`--avatar-1` … `--avatar-6` (hues; light / dark use six palette colours,
orange / metal map all six to `--text-primary`), `--surface000` /
`--text-primary` (tint bases), `--surface200` / `--text-secondary` ("+N"),
`--success` (online), `--warning` (away), `--red100` (busy), `--text-tertiary`
(offline ring), `--link` (focus ring).

Tunable on `.mui-avatar`: `--mui-avatar-size`, `--mui-avatar-ring` (the gap
ring colour in groups and around the status dot; set it to the surface the
avatars sit on, e.g. a Card's).

## Composition

- Comment: `<Avatar name={author.name} src={author.image} size="sm" />` beside the text.
- Assignees in a table cell: `<AvatarGroup max={3} size="sm">`.
- Org switcher: `shape="square"` with the org logo.

## Gotchas

- Always pass `name`, even with `src`: it's the accessible name and the fallback.
- On a non-page background, set `--mui-avatar-ring` so group rings and status rings match it.
- With `tooltip`, the Tooltip makes it a client component → **`"use client"`** in Next.js RSC.

## Example

```tsx
import { Avatar, AvatarGroup } from "manhart-ui";

// Your data.
declare const team: { id: string; name: string; image?: string }[];

<Avatar name="Ada Lovelace" src="/ada.jpg" status="online" />

<AvatarGroup max={4}>
  {team.map((person) => (
    <Avatar key={person.id} name={person.name} src={person.image} tooltip />
  ))}
</AvatarGroup>
```
