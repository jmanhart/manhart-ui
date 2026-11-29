import type { IconProps } from "./types";

export function MenuIcon({ size = "1em", "aria-hidden": ariaHidden = true, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 27 27"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden={ariaHidden}
      {...props}
    >
      <path d="M23 5H5V8H23V5Z" />
      <path d="M23 17H5V20H23V17Z" />
      <path d="M23 11H5V14H23V11Z" />
    </svg>
  );
}
