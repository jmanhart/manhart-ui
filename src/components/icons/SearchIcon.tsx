import type { IconProps } from "./types";

export function SearchIcon({ size = "1em", "aria-hidden": ariaHidden = true, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 40 40"
      width={size}
      height={size}
      fill="none"
      aria-hidden={ariaHidden}
      {...props}
    >
      <circle cx="16.5" cy="15.5" r="12" stroke="currentColor" strokeWidth="3" />
      <path
        d="M36.6465 37.3536C37.2322 37.9393 38.182 37.9393 38.7678 37.3536C39.3536 36.7678 39.3536 35.818 38.7678 35.2322L37.7071 36.2929L36.6465 37.3536ZM25.4142 24L24.3536 25.0607L36.6465 37.3536L37.7071 36.2929L38.7678 35.2322L26.4749 22.9393L25.4142 24Z"
        fill="currentColor"
      />
    </svg>
  );
}
