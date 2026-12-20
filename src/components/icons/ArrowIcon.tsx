import { iconA11y } from "./a11y";
import type { IconProps } from "./types";

export function ArrowIcon({ size = "1em", ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...iconA11y(props)}
      {...props}
    >
      <path d="M5 12h14" />
      <path d="M12 5l-7 7 7 7" />
    </svg>
  );
}
