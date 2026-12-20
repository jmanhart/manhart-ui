import { useEffect, useState, useSyncExternalStore } from "react";
import type { MouseEvent, ReactNode } from "react";
import { createPortal } from "react-dom";
import { Button } from "../Button/Button";
import { TextLink } from "../TextLink/TextLink";
import { ToneIcon } from "../Alert/ToneIcon";
import { CloseIcon } from "../icons/CloseIcon";
import "./toast.css";

export type ToastTone = "neutral" | "info" | "success" | "warning" | "error" | "loading";
export type ToastPosition = "bottom-left" | "bottom-center" | "bottom-right";
/** Why a toast closed: its timer ran out, the ✕ was pressed, its action ran, or `toast.dismiss()`. */
export type ToastDismissReason = "timeout" | "close" | "action" | "dismiss";

export interface ToastAction {
  label: ReactNode;
  onClick: (event: MouseEvent<HTMLButtonElement>) => void;
  /** Close the toast after the action runs. Defaults to true. */
  dismiss?: boolean;
}

export interface ToastLink {
  label: ReactNode;
  href: string;
  target?: string;
  rel?: string;
}

export interface ToastOptions {
  /** Reuse an id to replace that toast instead of adding one. */
  id?: string;
  tone?: ToastTone;
  /** Second, quieter line under the message. */
  description?: ReactNode;
  /** Leading icon. Defaults to the tone's glyph (none for neutral); `false` hides it. */
  icon?: ReactNode | false;
  /** A small button — Undo, Retry, View. */
  action?: ToastAction;
  /** A text link — "View file", "Open in GitHub". */
  link?: ToastLink;
  /** ms before it closes. Default 5000, 8000 with an action, never for loading. `Infinity` = until closed. */
  duration?: number;
  /** Thin bar counting down the time left. Defaults to on when there's an action. */
  countdown?: boolean;
  /** Show the ✕. Defaults to true. */
  dismissible?: boolean;
  /** Overrides the Toaster's position for this toast. */
  position?: ToastPosition;
  /** Called once, when the toast starts to close. */
  onDismiss?: (reason: ToastDismissReason) => void;
}

interface ToastRecord extends Omit<ToastOptions, "id"> {
  id: string;
  message: ReactNode;
  tone: ToastTone;
  /** Bumped on every update so the timer restarts. */
  version: number;
  closing: boolean;
}

// ── Store ── lives on globalThis so `toast()` works from anywhere (handlers,
// effects, non-React code) and every copy of this module shares it: a hot
// reload, or two copies of manhart-ui in one bundle, still reach the mounted
// Toaster. The server snapshot is always empty: nothing renders in SSR.
interface ToastStore {
  records: ToastRecord[];
  counter: number;
  listeners: Set<() => void>;
}
const STORE_KEY = "__manhartUiToastStore";
const store: ToastStore = ((globalThis as Record<string, unknown>)[STORE_KEY] as ToastStore | undefined) ??
  ((globalThis as Record<string, unknown>)[STORE_KEY] = { records: [], counter: 0, listeners: new Set() } as ToastStore);
const EMPTY: ToastRecord[] = [];

function emit(next: ToastRecord[]) {
  store.records = next;
  store.listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  store.listeners.add(listener);
  return () => {
    store.listeners.delete(listener);
  };
}

function show(message: ReactNode, options: ToastOptions = {}): string {
  const { id: givenId, ...rest } = options;
  const id = givenId ?? `mui-toast-${++store.counter}`;
  const existing = store.records.find((r) => r.id === id && !r.closing);
  if (existing) {
    emit(store.records.map((r) => (r.id === id ? { ...r, ...rest, message, tone: rest.tone ?? r.tone, version: r.version + 1 } : r)));
  } else {
    emit([...store.records, { ...rest, id, message, tone: rest.tone ?? "neutral", version: 0, closing: false }]);
  }
  return id;
}

function close(id: string, reason: ToastDismissReason) {
  const record = store.records.find((r) => r.id === id);
  if (!record || record.closing) return;
  emit(store.records.map((r) => (r.id === id ? { ...r, closing: true } : r)));
  record.onDismiss?.(reason);
}

function remove(id: string) {
  emit(store.records.filter((r) => r.id !== id));
}

type ToastShortcut = (message: ReactNode, options?: Omit<ToastOptions, "tone">) => string;
const withTone =
  (tone: ToastTone): ToastShortcut =>
  (message, options) =>
    show(message, { ...options, tone });

/**
 * toast — show a notification from anywhere. Returns its id.
 * Needs one `<Toaster />` mounted in the app.
 */
export const toast = Object.assign(show, {
  info: withTone("info"),
  success: withTone("success"),
  warning: withTone("warning"),
  error: withTone("error"),
  /** Spinner, never times out. Turn it into a result with `toast.update(id, …)`. */
  loading: withTone("loading"),
  /** Change a live toast (message, tone, action…); its timer restarts. */
  update(id: string, patch: ToastOptions & { message?: ReactNode }) {
    const record = store.records.find((r) => r.id === id && !r.closing);
    if (!record) return;
    const { message, ...options } = patch;
    show(message ?? record.message, { ...options, id });
  },
  /** Close one toast, or every toast when called without an id. */
  dismiss(id?: string) {
    if (id) close(id, "dismiss");
    else store.records.forEach((r) => close(r.id, "dismiss"));
  },
});

function durationOf(record: ToastRecord): number {
  if (record.tone === "loading") return Infinity;
  return record.duration ?? (record.action ? 8000 : 5000);
}

// ── Toaster ──

export interface ToasterProps {
  /** Where toasts stack, from the bottom of the screen. Defaults to "bottom-right". */
  position?: ToastPosition;
  /** Most toasts visible per position; the rest wait their turn. Defaults to 3. */
  max?: number;
  /** Accessible name of the notification region. Defaults to "Notifications". */
  label?: string;
  className?: string;
}

const POSITIONS: ToastPosition[] = ["bottom-left", "bottom-center", "bottom-right"];

/**
 * Toaster — mount once, near the root. Renders every `toast()` in a fixed,
 * bottom-anchored region (portalled to document.body after hydration).
 * Hover, keyboard focus or a hidden tab pause the timers; Alt+T moves focus
 * to the newest toast.
 */
export function Toaster({ position = "bottom-right", max = 3, label = "Notifications", className = "" }: ToasterProps) {
  const items = useSyncExternalStore(subscribe, () => store.records, () => EMPTY);
  const [mounted, setMounted] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [pausedAt, setPausedAt] = useState<ToastPosition | null>(null);
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Phones: one full-width stack, so left / right toasts can't overlap.
    const phone = window.matchMedia("(max-width: 640px)");
    const onPhone = () => setNarrow(phone.matches);
    onPhone();
    phone.addEventListener("change", onPhone);
    const onVisibility = () => setHidden(document.hidden);
    const onKey = (event: KeyboardEvent) => {
      if (!event.altKey || event.code !== "KeyT") return;
      const toasts = document.querySelectorAll<HTMLElement>(".mui-toaster .mui-toast:not(.mui-toast--closing)");
      const newest = toasts[toasts.length - 1];
      if (!newest) return;
      event.preventDefault();
      newest.focus();
    };
    document.addEventListener("visibilitychange", onVisibility);
    document.addEventListener("keydown", onKey);
    return () => {
      phone.removeEventListener("change", onPhone);
      document.removeEventListener("visibilitychange", onVisibility);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  if (!mounted) return null;

  // One landmark; a live list per position stays mounted (empty) so the first
  // toast is announced. Lists are position: fixed, so the section has no box.
  return createPortal(
    <section className={["mui-toaster", className].filter(Boolean).join(" ")} aria-label={label}>
      {POSITIONS.map((pos) => {
        // Closing toasts keep their slot until they've animated out; then the queue moves up.
        const visible = items.filter((r) => (narrow ? "bottom-center" : (r.position ?? position)) === pos).slice(0, max);
        return (
          <ol
            key={pos}
            className={`mui-toaster__list mui-toaster__list--${pos}`}
            aria-live="polite"
            onMouseEnter={() => setPausedAt(pos)}
            onMouseLeave={(event) => {
              if (!event.currentTarget.contains(document.activeElement)) setPausedAt((p) => (p === pos ? null : p));
            }}
            onFocus={() => setPausedAt(pos)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null) && !event.currentTarget.matches(":hover"))
                setPausedAt((p) => (p === pos ? null : p));
            }}
          >
            {visible.map((record) => (
              <ToastItem key={record.id} record={record} paused={hidden || pausedAt === pos} />
            ))}
          </ol>
        );
      })}
    </section>,
    document.body,
  );
}

function ToastItem({ record, paused }: { record: ToastRecord; paused: boolean }) {
  const { id, tone, message, description, icon, action, link, dismissible = true, closing } = record;
  const duration = durationOf(record);
  const timed = Number.isFinite(duration);
  const countdown = timed && (record.countdown ?? Boolean(action));

  // Exit: wait for the out animation, with a fallback in case animationend never fires.
  useEffect(() => {
    if (!closing) return;
    const timer = window.setTimeout(() => remove(id), 400);
    return () => window.clearTimeout(timer);
  }, [closing, id]);

  const glyph =
    icon === false ? null : icon !== undefined ? (
      <span className="mui-toast__icon" aria-hidden="true">
        {icon}
      </span>
    ) : tone === "loading" ? (
      <svg className="mui-toast__icon mui-toast__spinner" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
        <circle cx="8" cy="8" r="6.25" opacity="0.25" />
        <path d="M8 1.75A6.25 6.25 0 0 1 14.25 8" />
      </svg>
    ) : tone === "neutral" ? null : (
      <ToneIcon tone={tone} className="mui-toast__icon" />
    );

  const classes = ["mui-toast", `mui-toast--${tone}`, closing && "mui-toast--closing"].filter(Boolean).join(" ");

  return (
    <li
      className={classes}
      role={tone === "error" || tone === "warning" ? "alert" : "status"}
      aria-atomic="true"
      tabIndex={-1}
      onAnimationEnd={(event) => {
        if (closing && event.target === event.currentTarget) remove(id);
      }}
    >
      {glyph}
      <div className="mui-toast__body">
        <div className="mui-toast__message">{message}</div>
        {description != null && <div className="mui-toast__description">{description}</div>}
      </div>
      {(link || action) && (
        <div className="mui-toast__actions">
          {link && (
            <TextLink className="mui-toast__link" href={link.href} target={link.target} rel={link.rel ?? (link.target === "_blank" ? "noopener noreferrer" : undefined)}>
              {link.label}
            </TextLink>
          )}
          {action && (
            <Button
              size="small"
              variant="secondary"
              onClick={(event) => {
                action.onClick(event);
                if (action.dismiss !== false) close(id, "action");
              }}
            >
              {action.label}
            </Button>
          )}
        </div>
      )}
      {dismissible && (
        <button type="button" className="mui-toast__close" aria-label="Dismiss notification" onClick={() => close(id, "close")}>
          <CloseIcon size={14} />
        </button>
      )}
      {timed && !closing && (
        // The timer *is* this animation: pausing it pauses the toast, its end closes it.
        <span
          key={record.version}
          className={["mui-toast__timer", countdown && "mui-toast__timer--visible"].filter(Boolean).join(" ")}
          style={{ animationDuration: `${duration}ms`, animationPlayState: paused ? "paused" : "running" }}
          onAnimationEnd={(event) => {
            event.stopPropagation();
            close(id, "timeout");
          }}
          aria-hidden="true"
        />
      )}
    </li>
  );
}
