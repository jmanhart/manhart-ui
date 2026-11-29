import { useRef, useState } from "react";
import type { HTMLAttributes, KeyboardEvent, ReactNode } from "react";
import "./tabs.css";

export interface TabItem {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

export type TabsOrientation = "horizontal" | "vertical";

interface TabsBaseProps {
  tabs: TabItem[];
  /** Controlled active value. When set, the component does not manage its own state. */
  value?: string;
  /** Initial active value in uncontrolled mode. Defaults to the first tab. */
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Horizontal (default) or vertical tab bar. */
  orientation?: TabsOrientation;
}

export type TabsProps = TabsBaseProps &
  Omit<HTMLAttributes<HTMLDivElement>, keyof TabsBaseProps | "onChange">;

/**
 * Tabs — the shared tablist primitive. Renders an accessible roving-tabindex
 * tablist, horizontal or vertical; consumers render content based on the active
 * value (surfaced via `onChange`). Styling is driven entirely by manhart-ui
 * tokens, so it adapts across every theme the host app loads.
 */
export function Tabs({
  tabs,
  value,
  defaultValue,
  onChange,
  orientation = "horizontal",
  className = "",
  ...rest
}: TabsProps) {
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState(
    () => defaultValue ?? tabs[0]?.value,
  );
  const activeValue = isControlled ? value : internalValue;
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (next: string) => {
    if (!isControlled) {
      setInternalValue(next);
    }
    onChange?.(next);
  };

  const focusAndSelect = (index: number) => {
    const tab = tabs[index];
    if (!tab) return;
    buttonRefs.current[index]?.focus();
    select(tab.value);
  };

  const enabledIndexes = tabs.reduce<number[]>((acc, tab, index) => {
    if (!tab.disabled) acc.push(index);
    return acc;
  }, []);

  const nextKey = orientation === "vertical" ? "ArrowDown" : "ArrowRight";
  const prevKey = orientation === "vertical" ? "ArrowUp" : "ArrowLeft";

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (enabledIndexes.length === 0) return;
    const position = enabledIndexes.indexOf(index);

    if (event.key === nextKey || event.key === prevKey) {
      event.preventDefault();
      const delta = event.key === nextKey ? 1 : -1;
      const base = position === -1 ? 0 : position;
      const nextPosition =
        (base + delta + enabledIndexes.length) % enabledIndexes.length;
      focusAndSelect(enabledIndexes[nextPosition]);
    } else if (event.key === "Home") {
      event.preventDefault();
      focusAndSelect(enabledIndexes[0]);
    } else if (event.key === "End") {
      event.preventDefault();
      focusAndSelect(enabledIndexes[enabledIndexes.length - 1]);
    }
  };

  const classes = [
    "mui-tabs",
    orientation === "vertical" && "mui-tabs--vertical",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} role="tablist" aria-orientation={orientation} {...rest}>
      {tabs.map((tab, index) => {
        const active = tab.value === activeValue;
        const tabClasses = ["mui-tabs__tab", active && "mui-tabs__tab--active"]
          .filter(Boolean)
          .join(" ");
        return (
          <button
            key={tab.value}
            ref={(node) => {
              buttonRefs.current[index] = node;
            }}
            type="button"
            role="tab"
            className={tabClasses}
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            disabled={tab.disabled}
            onClick={() => select(tab.value)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
