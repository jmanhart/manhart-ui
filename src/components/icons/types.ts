import type { SVGProps } from "react";

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Width and height of the icon. Defaults to "1em" so it scales with font size. */
  size?: number | string;
}
