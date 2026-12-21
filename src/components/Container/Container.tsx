import type { HTMLAttributes, ReactNode } from "react";
import "./container.css";

export type ContainerSize = "sm" | "md" | "lg" | "xl" | "full";
export type ContainerElement = "div" | "section" | "header" | "footer" | "main" | "article" | "nav" | "aside";

export interface ContainerProps extends HTMLAttributes<HTMLElement> {
  /** Max content width: 640 / 820 / 1024 / 1200px, or `full` for no cap. */
  size?: ContainerSize;
  /** The element to render. */
  as?: ContainerElement;
  children?: ReactNode;
}

/**
 * Container — centres content at a max width with a side gutter. The width
 * comes from the `--container-*` tokens; the gutter is `--container-gutter`
 * (default `--space-5`), so every container on a page lines up.
 */
export function Container({ size = "lg", as: Tag = "div", className = "", children, ...rest }: ContainerProps) {
  const classes = ["mui-container", `mui-container--${size}`, className].filter(Boolean).join(" ");
  return (
    <Tag className={classes} {...rest}>
      {children}
    </Tag>
  );
}
