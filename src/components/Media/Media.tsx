import { useEffect, useRef, useState } from "react";
import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import "./media.css";

const VIDEO_EXT = /\.(mp4|webm|mov|m4v|ogv|ogg)(\?|#|$)/i;

/* ------------------------------------------------------------------ *
 * Module-level video scheduler — shared across every <Media> so dense
 * pages never play many clips at once. Hovered-and-visible always plays;
 * otherwise the most-visible clips win, capped at MAX_CONCURRENT.
 * ------------------------------------------------------------------ */
const MAX_CONCURRENT = 3;
const ratios = new Map<HTMLVideoElement, number>();
const hovered = new Set<HTMLVideoElement>();
const registered = new Set<HTMLVideoElement>();
let videoIO: IntersectionObserver | null = null;

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function playVideo(v: HTMLVideoElement) {
  const p = v.play();
  if (p && typeof p.catch === "function") p.catch(() => {});
}

function reconcile() {
  const visible = Array.from(registered).filter((v) => (ratios.get(v) || 0) > 0);
  const toPlay = new Set<HTMLVideoElement>();
  visible.forEach((v) => {
    if (hovered.has(v)) toPlay.add(v);
  });
  if (!prefersReducedMotion()) {
    const inView = visible
      .filter((v) => !toPlay.has(v) && (ratios.get(v) || 0) >= 0.35)
      .sort((a, b) => (ratios.get(b) || 0) - (ratios.get(a) || 0));
    let slots = Math.max(0, MAX_CONCURRENT - toPlay.size);
    for (const v of inView) {
      if (slots <= 0) break;
      toPlay.add(v);
      slots--;
    }
  }
  registered.forEach((v) => (toPlay.has(v) ? playVideo(v) : v.pause()));
}

function registerVideo(v: HTMLVideoElement) {
  if (registered.has(v) || typeof IntersectionObserver === "undefined") return;
  registered.add(v);
  v.muted = true;
  if (!videoIO) {
    videoIO = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const el = e.target as HTMLVideoElement;
          ratios.set(el, e.isIntersecting ? e.intersectionRatio : 0);
          if (!e.isIntersecting) hovered.delete(el);
        }
        reconcile();
      },
      { threshold: [0, 0.35, 0.6, 1] },
    );
  }
  videoIO.observe(v);
}

function unregisterVideo(v: HTMLVideoElement) {
  if (!registered.has(v)) return;
  videoIO?.unobserve(v);
  registered.delete(v);
  ratios.delete(v);
  hovered.delete(v);
  v.pause();
  reconcile();
}

export type MediaFit = "cover" | "contain";

interface MediaBaseProps {
  src: string;
  alt: string;
  /** Force the element kind; otherwise video is auto-detected by extension/sources. */
  type?: "image" | "video";
  /** Video sources (for extension-less CDN links). */
  sources?: { src: string; type?: string }[];
  poster?: string;
  /** CSS aspect-ratio for the frame (no layout shift). */
  aspectRatio?: string | number;
  maxWidth?: string;
  fit?: MediaFit;
  /** Rounded frame corners. Defaults to true. */
  rounded?: boolean;
  caption?: ReactNode;
}

export type MediaProps = MediaBaseProps &
  Omit<HTMLAttributes<HTMLElement>, keyof MediaBaseProps>;

/**
 * Media — the shared media primitive. Renders an image or a muted, looping,
 * controls-free video inside a fixed-aspect, skeleton-backed frame (no layout
 * shift), fading in once loaded. Video plays when scrolled into view or
 * hovered, pauses off-screen, and respects prefers-reduced-motion — coordinated
 * by a global cap so dense pages never play many clips at once. Token-driven.
 */
export function Media({
  src,
  alt,
  type,
  sources,
  poster,
  aspectRatio = "16 / 9",
  maxWidth = "100%",
  fit = "cover",
  rounded = true,
  caption,
  className = "",
  style,
  ...rest
}: MediaProps) {
  const isVideo =
    type === "video" ||
    (type !== "image" && ((sources != null && sources.length > 0) || VIDEO_EXT.test(src)));

  const imgRef = useRef<HTMLImageElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (isVideo) return;
    const el = imgRef.current;
    if (!el) return;
    if (el.complete) {
      setLoaded(true);
      return;
    }
    const reveal = () => setLoaded(true);
    el.addEventListener("load", reveal);
    el.addEventListener("error", reveal);
    return () => {
      el.removeEventListener("load", reveal);
      el.removeEventListener("error", reveal);
    };
  }, [isVideo, src]);

  useEffect(() => {
    if (!isVideo) return;
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    if (v.readyState >= 2) setLoaded(true);
    const reveal = () => setLoaded(true);
    v.addEventListener("loadeddata", reveal);
    v.addEventListener("error", reveal);
    const onEnter = () => {
      hovered.add(v);
      reconcile();
    };
    const onLeave = () => {
      hovered.delete(v);
      reconcile();
    };
    v.addEventListener("pointerenter", onEnter);
    v.addEventListener("pointerleave", onLeave);
    registerVideo(v);
    return () => {
      v.removeEventListener("loadeddata", reveal);
      v.removeEventListener("error", reveal);
      v.removeEventListener("pointerenter", onEnter);
      v.removeEventListener("pointerleave", onLeave);
      unregisterVideo(v);
    };
  }, [isVideo]);

  const classes = ["mui-media", rounded && "mui-media--rounded", className]
    .filter(Boolean)
    .join(" ");
  const frameStyle: CSSProperties = {
    ["--mui-media-ar" as string]: `${aspectRatio}`,
    ["--mui-media-max-w" as string]: maxWidth,
    ["--mui-media-fit" as string]: fit,
    ...style,
  };
  const elClass = "mui-media__el" + (loaded ? " is-loaded" : "");

  return (
    <figure className={classes} style={frameStyle} {...rest}>
      <div className="mui-media__frame">
        <span className={"mui-media__skeleton" + (loaded ? " is-loaded" : "")} aria-hidden="true" />
        {isVideo ? (
          <video
            ref={videoRef}
            className={elClass}
            muted
            loop
            playsInline
            preload="metadata"
            poster={poster}
            aria-label={alt}
            tabIndex={-1}
            disablePictureInPicture
            {...(sources == null || sources.length === 0 ? { src } : {})}
          >
            {sources?.map((s) => (
              <source key={s.src} src={s.src} type={s.type} />
            ))}
          </video>
        ) : (
          <img
            ref={imgRef}
            className={elClass}
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
          />
        )}
      </div>
      {caption != null && <figcaption className="mui-media__caption">{caption}</figcaption>}
    </figure>
  );
}
