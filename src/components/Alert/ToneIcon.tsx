import type { ReactNode } from "react";

export type ToneIconTone = "info" | "success" | "warning" | "error";

// 16-unit grid like the Checkbox / Switch glyphs; outlined circle + mark.
const PATHS: Record<ToneIconTone, ReactNode> = {
  info: (
    <>
      <circle cx="8" cy="8" r="6.25" />
      <path d="M8 7.25V11" />
      <path d="M8 4.9v.1" />
    </>
  ),
  success: (
    <>
      <circle cx="8" cy="8" r="6.25" />
      <path d="M5.25 8.25 7.1 10.1 10.75 6" />
    </>
  ),
  warning: (
    <>
      <path d="M8 2.25 14.25 13.25H1.75Z" />
      <path d="M8 6.5v3" />
      <path d="M8 11.4v.1" />
    </>
  ),
  error: (
    <>
      <circle cx="8" cy="8" r="6.25" />
      <path d="M5.9 5.9l4.2 4.2M10.1 5.9l-4.2 4.2" />
    </>
  ),
};

/** Internal: the status glyph shared by Alert and Toast. Not exported from the kit. */
export function ToneIcon({ tone, className }: { tone: ToneIconTone; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[tone]}
    </svg>
  );
}
