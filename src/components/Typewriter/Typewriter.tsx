import { useEffect, useState } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./typewriter.css";

/**
 * Types `text` out over `duration` ms, starting on mount (or when `text`
 * changes). Returns the part shown so far and whether it's finished. Under
 * `prefers-reduced-motion: reduce` it's finished straight away.
 */
export function useTypewriter(text: string, duration = 2500, delay = 0) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !text.length) {
      setShown(text.length);
      return;
    }
    setShown(0);
    const step = duration / text.length;
    const start = performance.now() + delay;
    let frame = requestAnimationFrame(function tick(now) {
      const n = Math.max(0, Math.min(text.length, Math.floor((now - start) / step)));
      setShown(n);
      if (n < text.length) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [text, duration, delay]);
  return [text.slice(0, shown), shown === text.length] as const;
}

interface TypewriterBaseProps {
  /** The text to type out. Plain text: screen readers get all of it at once. */
  text: string;
  /** How long typing the whole text takes, in ms. Default 2500. */
  duration?: number;
  /** Wait before the first character, in ms. Default 0. */
  delay?: number;
  /** Show a block cursor; it blinks once typing is done. Default true. */
  cursor?: boolean;
  /** Draw the text yourself (e.g. keep hyphenated words together). Gets the typed part. */
  renderText?: (typed: string) => ReactNode;
  /** Called once when the last character lands. */
  onDone?: () => void;
}

export type TypewriterProps = TypewriterBaseProps & Omit<HTMLAttributes<HTMLSpanElement>, keyof TypewriterBaseProps | "children">;

/**
 * Typewriter — text that types itself out, with a block cursor. The full text
 * sits invisibly underneath, so the box is its final size from the start and
 * nothing moves while it types. Re-mount (a new `key`) to type it again.
 */
export function Typewriter({
  text,
  duration = 2500,
  delay = 0,
  cursor = true,
  renderText = (s) => s,
  onDone,
  className = "",
  ...rest
}: TypewriterProps) {
  const [typed, done] = useTypewriter(text, duration, delay);
  useEffect(() => {
    if (done) onDone?.();
  }, [done]);
  return (
    <span className={["mui-typewriter", className].filter(Boolean).join(" ")} data-done={done || undefined} {...rest}>
      <span className="mui-typewriter__sr">{text}</span>
      <span className="mui-typewriter__body" aria-hidden="true">
        <span className="mui-typewriter__ghost">{renderText(text)}</span>
        <span className="mui-typewriter__typed">
          {renderText(typed)}
          {cursor && <span className={done ? "mui-typewriter__cursor mui-typewriter__cursor--idle" : "mui-typewriter__cursor"} />}
        </span>
      </span>
    </span>
  );
}
