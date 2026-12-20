<!-- GENERATED from Avatar.md — do not edit. Run `pnpm build:prompts`. -->

Use the `Avatar` component from manhart-ui (already installed in this project).

A person's or organisation's picture. With no `src`, or one that fails to load, it shows initials on a colour picked from the name: the same name always gets the same colour, and every colour reads in every theme. Circle or square, five sizes, an optional presence dot and name tooltip. `AvatarGroup` stacks several with a "+N".

Import:
```tsx
import { Avatar, AvatarGroup } from "manhart-ui";
```

Props:

Also accepts any `HTMLAttributes<HTMLSpanElement>`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `name` | `string` | — | **Required.** Accessible name, initials, and the fallback colour. |
| `src` | `string` | — | Image URL. Initials when missing, empty or broken. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` (`AvatarSize`) | `"md"` | 20 / 24 / 32 / 40 / 56px. |
| `shape` | `"circle" \| "square"` (`AvatarShape`) | `"circle"` | Square (rounded) for orgs and apps. |
| `status` | `"online" \| "away" \| "busy" \| "offline"` (`AvatarStatus`) | — | Presence dot, bottom-right. |
| `tooltip` | `boolean` | `false` | Show `name` in a `Tooltip` on hover. |

Example:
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

Rules:
- Token-driven — theme via tokens; never override `.mui-*` classes.
- Always pass `name`, even with `src`: it's the accessible name and the fallback.
- On a non-page background, set `--mui-avatar-ring` so group rings and status rings match it.
- With `tooltip`, the Tooltip makes it a client component → **`"use client"`** in Next.js RSC.
