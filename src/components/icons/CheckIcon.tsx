import type { IconProps } from "./types";

export function CheckIcon({ size = "1em", "aria-hidden": ariaHidden = true, ...props }: IconProps) {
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
      aria-hidden={ariaHidden}
      {...props}
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
