import { Children, cloneElement, isValidElement, useEffect, useState } from "react";
import type { HTMLAttributes, ReactElement, ReactNode } from "react";
import { Tooltip } from "../Tooltip/Tooltip";
import "./avatar.css";

export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";
export type AvatarShape = "circle" | "square";
export type AvatarStatus = "online" | "away" | "busy" | "offline";

interface AvatarBaseProps {
  /** Person or org name: the accessible name, the initials and the fallback colour. */
  name: string;
  /** Image URL. Falls back to initials when missing or when it fails to load. */
  src?: string;
  /** xs / sm / md / lg / xl = 20 / 24 / 32 / 40 / 56px. Defaults to "md". */
  size?: AvatarSize;
  /** "circle" (people, default) or "square" (orgs, apps). */
  shape?: AvatarShape;
  /** Presence dot in the corner. */
  status?: AvatarStatus;
  /** Show the name in a Tooltip on hover. */
  tooltip?: boolean;
}

export type AvatarProps = AvatarBaseProps & Omit<HTMLAttributes<HTMLSpanElement>, keyof AvatarBaseProps>;

const STATUS_LABEL: Record<AvatarStatus, string> = { online: "online", away: "away", busy: "busy", offline: "offline" };

/** First letter of the first and last word ("Ada Lovelace" → "AL"); one word → one letter. */
export function avatarInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "?";
  const first = Array.from(words[0])[0] ?? "";
  const last = words.length > 1 ? (Array.from(words[words.length - 1])[0] ?? "") : "";
  return (first + last).toUpperCase();
}

/** Same name → same hue (1–6), so a person keeps their colour everywhere. */
function hueOf(name: string): number {
  let hash = 0;
  for (const char of name.trim().toLowerCase()) hash = (hash * 31 + (char.codePointAt(0) ?? 0)) >>> 0;
  return (hash % 6) + 1;
}

/**
 * Avatar — a person's or org's picture. Falls back to initials on a colour
 * picked from the name (stable per name, theme-safe) when there's no image or
 * it fails to load. Circle or square, five sizes, optional presence dot and
 * name tooltip. `role="img"` named by `name` (plus the status).
 */
export function Avatar({
  name,
  src,
  size = "md",
  shape = "circle",
  status,
  tooltip = false,
  className = "",
  ...rest
}: AvatarProps) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  const showImage = src != null && src !== "" && !failed;
  const initials = avatarInitials(name);

  const avatar = (
    <span
      role="img"
      aria-label={status ? `${name} (${STATUS_LABEL[status]})` : name}
      className={[
        "mui-avatar",
        `mui-avatar--${size}`,
        `mui-avatar--${shape}`,
        !showImage && "mui-avatar--initials",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      data-hue={showImage ? undefined : hueOf(name)}
      {...rest}
    >
      {showImage ? (
        <img className="mui-avatar__image" src={src} alt="" draggable={false} onError={() => setFailed(true)} />
      ) : (
        <span className="mui-avatar__initials" aria-hidden="true">
          {size === "xs" ? initials.slice(0, 1) : initials}
        </span>
      )}
      {status && <span className={`mui-avatar__status mui-avatar__status--${status}`} aria-hidden="true" />}
    </span>
  );

  return tooltip ? <Tooltip content={name}>{avatar}</Tooltip> : avatar;
}

export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Show at most this many avatars; the rest become "+N". Defaults to 4. */
  max?: number;
  /** Size for every avatar in the group (overrides theirs). */
  size?: AvatarSize;
  /** Avatars. */
  children: ReactNode;
}

/**
 * AvatarGroup — an overlapping stack of Avatars with a "+N" for the rest.
 * The "+N" lists the hidden names in a Tooltip.
 */
export function AvatarGroup({ max = 4, size = "md", className = "", children, ...rest }: AvatarGroupProps) {
  const avatars = Children.toArray(children).filter(isValidElement) as ReactElement<AvatarProps>[];
  const overflow = avatars.length > max;
  const visible = overflow ? avatars.slice(0, Math.max(1, max - 1)) : avatars;
  const hidden = overflow ? avatars.slice(visible.length) : [];

  return (
    <div
      role="group"
      aria-label={`${avatars.length} people`}
      className={["mui-avatar-group", `mui-avatar-group--${size}`, className].filter(Boolean).join(" ")}
      {...rest}
    >
      {visible.map((avatar, i) => cloneElement(avatar, { key: avatar.key ?? i, size }))}
      {overflow && (
        <Tooltip content={hidden.map((a) => a.props.name).join(", ")}>
          <span
            role="img"
            tabIndex={0}
            aria-label={`${hidden.length} more: ${hidden.map((a) => a.props.name).join(", ")}`}
            className={`mui-avatar mui-avatar--${size} mui-avatar--circle mui-avatar--more`}
          >
            <span className="mui-avatar__initials" aria-hidden="true">
              +{hidden.length}
            </span>
          </span>
        </Tooltip>
      )}
    </div>
  );
}
