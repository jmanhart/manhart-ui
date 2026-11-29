import type { IconProps } from "./types";

export function ChevronIcon({ size = "1em", "aria-hidden": ariaHidden = true, ...props }: IconProps) {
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
      <path d="M7.43934 12.9393C6.85355 13.5251 6.85355 14.4749 7.43934 15.0607L16.9853 24.6066C17.5711 25.1924 18.5208 25.1924 19.1066 24.6066C19.6924 24.0208 19.6924 23.0711 19.1066 22.4853L10.6213 14L19.1066 5.51472C19.6924 4.92893 19.6924 3.97918 19.1066 3.3934C18.5208 2.80761 17.5711 2.80761 16.9853 3.3934L7.43934 12.9393Z" />
    </svg>
  );
}
