import { useEffect, useRef, useState } from "react";
import type {
  HTMLAttributes,
  KeyboardEvent as ReactKeyboardEvent,
  ReactNode,
} from "react";
import "./dropdown.css";

export interface DropdownItem {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

export type DropdownAlign = "start" | "end";

interface DropdownBaseProps {
  items: DropdownItem[];
  value?: string;
  onSelect: (value: string) => void;
  /** Custom trigger content. Defaults to the active item label (or `label`). */
  trigger?: ReactNode;
  /** Fallback trigger label when no item is active and no `trigger` is given. */
  label?: ReactNode;
  align?: DropdownAlign;
  children?: ReactNode;
}

export type DropdownProps = DropdownBaseProps &
  Omit<HTMLAttributes<HTMLDivElement>, keyof DropdownBaseProps>;

/**
 * Dropdown — the shared menu primitive. A trigger button toggles an
 * absolutely-positioned popover of selectable items. Styling is driven
 * entirely by manhart-ui tokens, so it adapts across every theme the host
 * app loads. Dependency-free: open state, outside-click/Escape dismissal
 * and basic arrow-key navigation are handled internally.
 */
export function Dropdown({
  items,
  value,
  onSelect,
  trigger,
  label,
  align = "start",
  className = "",
  ...rest
}: DropdownProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open || typeof document === "undefined") return;

    function handlePointer(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointer);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handlePointer);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  function handleSelect(item: DropdownItem) {
    if (item.disabled) return;
    onSelect(item.value);
    setOpen(false);
  }

  function moveFocus(fromIndex: number, direction: 1 | -1) {
    const buttons = menuRef.current?.querySelectorAll<HTMLButtonElement>(
      ".mui-dropdown__item:not(:disabled)",
    );
    if (!buttons || buttons.length === 0) return;
    const list = Array.from(buttons);
    const current = list.indexOf(
      (menuRef.current?.ownerDocument.activeElement as HTMLButtonElement) ??
        list[0],
    );
    const base = current === -1 ? fromIndex : current;
    const next = (base + direction + list.length) % list.length;
    list[next]?.focus();
  }

  function handleItemKey(
    event: ReactKeyboardEvent<HTMLButtonElement>,
    item: DropdownItem,
    index: number,
  ) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      moveFocus(index, 1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      moveFocus(index, -1);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleSelect(item);
    }
  }

  const activeItem = items.find((item) => item.value === value);
  const triggerContent =
    trigger ?? activeItem?.label ?? label ?? "Select";

  const classes = ["mui-dropdown", className].filter(Boolean).join(" ");
  const menuClasses = [
    "mui-dropdown__menu",
    `mui-dropdown__menu--${align}`,
  ].join(" ");

  return (
    <div className={classes} ref={rootRef} {...rest}>
      <button
        type="button"
        className="mui-dropdown__trigger"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="mui-dropdown__trigger-label">{triggerContent}</span>
        <svg
          className="mui-dropdown__caret"
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3 4.5 6 7.5 9 4.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      {open && (
        <div className={menuClasses} role="menu" ref={menuRef}>
          {items.map((item, index) => {
            const checked = item.value === value;
            return (
              <button
                key={item.value}
                type="button"
                className="mui-dropdown__item"
                role="menuitemradio"
                aria-checked={checked}
                disabled={item.disabled}
                onClick={() => handleSelect(item)}
                onKeyDown={(event) => handleItemKey(event, item, index)}
              >
                <span className="mui-dropdown__check" aria-hidden="true">
                  {checked && (
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                    >
                      <path
                        d="M2.5 7.5 5.5 10.5 11.5 3.5"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </span>
                <span className="mui-dropdown__item-label">{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
