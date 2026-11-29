import { useEffect, useState } from "react";
import type { ButtonHTMLAttributes, MouseEvent as ReactMouseEvent, ReactNode } from "react";
import { createPortal } from "react-dom";
import "./lightbox.css";

interface LightboxBaseProps {
  /** Thumbnail image source. */
  src: string;
  alt: string;
  /** Larger source for the zoomed view. Defaults to `src`. */
  zoomSrc?: string;
  caption?: ReactNode;
}

export type LightboxProps = LightboxBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof LightboxBaseProps | "onClick" | "type">;

const CloseGlyph = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <line x1="6" y1="6" x2="18" y2="18" />
    <line x1="18" y1="6" x2="6" y2="18" />
  </svg>
);

/**
 * Lightbox — the shared click-to-zoom image primitive. Renders a zoomable
 * thumbnail that opens the full image in a scrim overlay (portalled to
 * document.body), with Escape, backdrop-click and close-button dismissal and
 * body-scroll lock. Token-driven; the scrim is intentionally a fixed dark.
 */
export function Lightbox({
  src,
  alt,
  zoomSrc,
  caption,
  className = "",
  ...rest
}: LightboxProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open || typeof document === "undefined") return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const thumbClasses = ["mui-lightbox__thumb", className].filter(Boolean).join(" ");

  const closeOnBackdrop = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) setOpen(false);
  };

  return (
    <>
      <button
        type="button"
        className={thumbClasses}
        onClick={() => setOpen(true)}
        aria-label={`Zoom: ${alt}`}
        {...rest}
      >
        <img src={src} alt={alt} loading="lazy" decoding="async" />
      </button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="mui-lightbox__overlay"
            role="dialog"
            aria-modal="true"
            aria-label={alt}
            onClick={closeOnBackdrop}
          >
            <button
              type="button"
              className="mui-lightbox__close"
              aria-label="Close"
              onClick={() => setOpen(false)}
            >
              {CloseGlyph}
            </button>
            <figure className="mui-lightbox__figure">
              <img className="mui-lightbox__img" src={zoomSrc ?? src} alt={alt} />
              {caption != null && (
                <figcaption className="mui-lightbox__caption">{caption}</figcaption>
              )}
            </figure>
          </div>,
          document.body,
        )}
    </>
  );
}
