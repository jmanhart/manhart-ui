import { iconA11y } from "./a11y";
import type { IconProps } from "./types";

/** Night-vision goggles: two tubes on a bridge. */
export function NvgIcon({ size = "1em", ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...iconA11y(props)}
      {...props}
    >
      <path d="M9 9h6" />
      <path d="M12 9V5.5" />
      <circle cx="6.5" cy="13" r="4.5" />
      <circle cx="17.5" cy="13" r="4.5" />
      <circle cx="6.5" cy="13" r="1.75" />
      <circle cx="17.5" cy="13" r="1.75" />
    </svg>
  );
}
