import type { HTMLAttributes, ReactNode } from "react";
import { Lightbox } from "../Lightbox/Lightbox";
import "./figure.css";

/**
 * How wide the figure sits against the text column it's in.
 * - `column`: fills the column (the default).
 * - `inline`: the image's own width, centred, never wider than the column.
 * - `big`: breaks out of the column to 70ch, centred.
 * - `wide`: breaks out to 90% of the viewport.
 * - `full`: edge to edge up to 1440px, a fixed 550px tall, cropped to fill.
 * At 48rem and under every size fills the column.
 */
export type FigureSize = "column" | "inline" | "big" | "wide" | "full";

/** `browser` draws a window bar with three dots above the image. */
export type FigureFrame = "none" | "browser";

interface FigureBaseProps {
  src: string;
  alt: string;
  size?: FigureSize;
  frame?: FigureFrame;
  /** Shown under the figure, and under the zoomed image. */
  caption?: ReactNode;
  /** Click to open the image in a Lightbox. Defaults to on for every size but `full`. */
  zoom?: boolean;
  /** Larger source for the zoomed view. Defaults to `src`. */
  zoomSrc?: string;
}

export type FigureProps = FigureBaseProps & Omit<HTMLAttributes<HTMLElement>, keyof FigureBaseProps | "children">;

/**
 * Figure — an image sized against a text column, from manhart.io's
 * BrowserImage: column, inline, big, wide or full-bleed, with an optional
 * browser-window frame, caption and click-to-zoom.
 */
export function Figure({
  src,
  alt,
  size = "column",
  frame = "none",
  caption,
  zoom = size !== "full",
  zoomSrc,
  className = "",
  ...rest
}: FigureProps) {
  const classes = ["mui-figure", `mui-figure--${size}`, frame === "browser" && "mui-figure--browser", className]
    .filter(Boolean)
    .join(" ");

  return (
    <figure className={classes} {...rest}>
      <div className="mui-figure__frame">
        {frame === "browser" && (
          <div className="mui-figure__bar" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        )}
        {zoom ? (
          <Lightbox src={src} zoomSrc={zoomSrc} alt={alt} caption={caption} className="mui-figure__zoom" />
        ) : (
          <img className="mui-figure__img" src={src} alt={alt} loading="lazy" decoding="async" />
        )}
      </div>
      {caption != null && <figcaption className="mui-figure__caption">{caption}</figcaption>}
    </figure>
  );
}
