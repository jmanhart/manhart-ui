import { Fragment, useEffect, useId, useMemo, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent, ReactNode } from "react";
import { createPortal } from "react-dom";
import { place, useIsoLayoutEffect } from "../../lib/anchor";
import type { AnchorPosition } from "../../lib/anchor";
import { CloseIcon } from "../icons/CloseIcon";
import { Drawer } from "../Drawer/Drawer";
import { Button } from "../Button/Button";
import "./combobox.css";

export interface ComboboxOption {
  value: string;
  label: string;
  /** Muted second line, e.g. an email under a name. Also searched. */
  description?: string;
  /** Group heading; options sharing one are listed together under it. */
  group?: string;
  disabled?: boolean;
}

export type ComboboxSize = "small" | "medium" | "large";

interface ComboboxBaseProps {
  /** The choices. With `onSearch`, what's shown before anything is typed. */
  options: ComboboxOption[];
  placeholder?: string;
  /**
   * Server search: called (debounced) with the query; resolve to the options
   * to show. Without it, `options` are filtered locally ("contains", ignoring
   * case and accents, on label and description).
   */
  onSearch?: (query: string) => Promise<ComboboxOption[]>;
  /** Debounce for `onSearch`, ms. Defaults to 250. */
  debounce?: number;
  /**
   * Offer "Create “query”" when nothing matches exactly. Return the new option
   * to select it (and add it to your `options`).
   */
  onCreate?: (query: string) => ComboboxOption | void;
  /** Shown when nothing matches. Defaults to "No results". */
  emptyText?: ReactNode;
  size?: ComboboxSize;
  invalid?: boolean;
  disabled?: boolean;
  /** Show a ✕ that clears the value. Defaults to true. */
  clearable?: boolean;
  /** On phones (≤640px) open a full-screen picker instead of a dropdown. Defaults to true. */
  sheet?: boolean;
  /** Heading of the phone picker. Defaults to `aria-label`, then `placeholder`. */
  sheetTitle?: string;
  /** Form field name: a hidden input per selected value. */
  name?: string;
  id?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  className?: string;
}

interface SingleProps {
  multiple?: false;
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string | null) => void;
}

interface MultipleProps {
  /** Pick several values; they show as removable tags. */
  multiple: true;
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
}

export type ComboboxProps = ComboboxBaseProps & (SingleProps | MultipleProps);

const PHONE = "(max-width: 640px)";
const CREATE = "\u0000create";

const fold = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

/** The label with the first match of `query` wrapped in <mark>. */
function highlight(label: string, query: string): ReactNode {
  if (!query) return label;
  const at = fold(label).indexOf(fold(query));
  if (at < 0) return label;
  return (
    <>
      {label.slice(0, at)}
      <mark className="mui-combobox__match">{label.slice(at, at + query.length)}</mark>
      {label.slice(at + query.length)}
    </>
  );
}

function usePhone(enabled: boolean) {
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    if (!enabled) return setPhone(false);
    const query = window.matchMedia(PHONE);
    const update = () => setPhone(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [enabled]);
  return phone;
}

const Check = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M2.5 7.5 5.5 10.5 11.5 3.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * Combobox — type to filter a long list, pick with arrows + Enter or a click
 * (WAI-ARIA combobox with a listbox popup). Single or `multiple` (tags), local
 * "contains" filtering with the match highlighted or `onSearch` for server
 * results, optional groups, descriptions and "Create". The list is portalled
 * and flips above the field when there's no room; on phones it opens a
 * full-screen picker.
 */
export function Combobox(props: ComboboxProps) {
  const {
    options,
    placeholder,
    onSearch,
    debounce = 250,
    onCreate,
    emptyText = "No results",
    size = "medium",
    invalid = false,
    disabled = false,
    clearable = true,
    sheet: sheetProp = true,
    sheetTitle,
    name,
    id,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    "aria-describedby": ariaDescribedBy,
    className = "",
  } = props;
  const multiple = props.multiple === true;

  const uid = useId().replace(/:/g, "");
  const listId = `mui-combobox-${uid}-list`;
  const optionId = (index: number) => `mui-combobox-${uid}-opt-${index}`;

  // ---- Value (controlled or not), always handled as an array ----
  const initial = props.defaultValue == null ? [] : Array.isArray(props.defaultValue) ? props.defaultValue : [props.defaultValue];
  const [valueState, setValueState] = useState<string[]>(initial);
  const controlled = props.value !== undefined;
  const values = controlled
    ? props.value == null
      ? []
      : Array.isArray(props.value)
        ? props.value
        : [props.value]
    : valueState;

  const commit = (next: string[]) => {
    if (!controlled) setValueState(next);
    if (multiple) (props.onChange as ((v: string[]) => void) | undefined)?.(next);
    else (props.onChange as ((v: string | null) => void) | undefined)?.(next[0] ?? null);
  };

  // Labels for selected values survive server searches that no longer return them.
  const known = useRef(new Map<string, ComboboxOption>());
  for (const option of options) known.current.set(option.value, option);
  const labelOf = (value: string) => known.current.get(value)?.label ?? value;

  // ---- Query, results, open state ----
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [typing, setTyping] = useState(false); // single: input shows the query, not the label
  const [active, setActive] = useState(-1);
  const [remote, setRemote] = useState<ComboboxOption[] | null>(null);
  const [loading, setLoading] = useState(false);
  const phone = usePhone(sheetProp);

  useEffect(() => {
    if (!onSearch) return;
    if (!query) {
      setRemote(null);
      setLoading(false);
      return;
    }
    let live = true;
    setLoading(true);
    const timer = window.setTimeout(() => {
      onSearch(query)
        .then((found) => {
          if (!live) return;
          for (const option of found) known.current.set(option.value, option);
          setRemote(found);
        })
        .catch(() => live && setRemote([]))
        .finally(() => live && setLoading(false));
    }, debounce);
    return () => {
      live = false;
      window.clearTimeout(timer);
    };
  }, [query, onSearch, debounce]);

  const filter = typing || multiple ? query : "";
  const results = useMemo(() => {
    if (onSearch) return remote ?? options;
    if (!filter) return options;
    const q = fold(filter);
    return options.filter((o) => fold(o.label).includes(q) || (o.description != null && fold(o.description).includes(q)));
  }, [onSearch, remote, options, filter]);

  // Groups keep their first-seen order; ungrouped options come first.
  const ordered = useMemo(() => {
    const groups = new Map<string, ComboboxOption[]>();
    for (const option of results) {
      const key = option.group ?? "";
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key)!.push(option);
    }
    const ungrouped = groups.get("") ?? [];
    groups.delete("");
    return { ungrouped, groups: [...groups.entries()] };
  }, [results]);
  const flat = [...ordered.ungrouped, ...ordered.groups.flatMap(([, list]) => list)];

  const trimmed = query.trim();
  const canCreate =
    !!onCreate && !!trimmed && !loading && !flat.some((o) => fold(o.label) === fold(trimmed)) && (typing || multiple);
  const count = flat.length + (canCreate ? 1 : 0);

  useEffect(() => {
    if (!open) return setActive(-1);
    // Land on the selected option (single), else the first enabled one.
    const selected = multiple ? -1 : flat.findIndex((o) => o.value === values[0]);
    setActive(selected >= 0 && !filter ? selected : flat.findIndex((o) => !o.disabled));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, filter, results]);

  // ---- Elements ----
  const field = useRef<HTMLDivElement | null>(null);
  const input = useRef<HTMLInputElement | null>(null);
  const sheetInput = useRef<HTMLInputElement | null>(null);
  const list = useRef<HTMLUListElement | null>(null);
  const [position, setPosition] = useState<(AnchorPosition & { width: number }) | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const inSheet = phone && open;

  // Anchor the dropdown under (or above) the field, matching its width.
  useIsoLayoutEffect(() => {
    if (!open || phone) return setPosition(null);
    let frame = 0;
    const update = () => {
      if (!field.current || !list.current) return;
      const anchor = field.current.getBoundingClientRect();
      const placed = place(anchor, list.current.getBoundingClientRect(), "bottom", "start", 6);
      setPosition({ ...placed, width: anchor.width });
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, true);
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule, true);
      window.removeEventListener("resize", schedule);
    };
  }, [open, phone, count, loading]);

  // Keep the active option in view.
  useEffect(() => {
    if (active < 0) return;
    document.getElementById(active === flat.length ? optionId(-1) : optionId(active))?.scrollIntoView({ block: "nearest" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  // A press outside the field and the list closes the dropdown.
  useEffect(() => {
    if (!open || phone) return;
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (field.current?.contains(target) || list.current?.contains(target)) return;
      close();
    };
    document.addEventListener("pointerdown", onPointer, true);
    return () => document.removeEventListener("pointerdown", onPointer, true);
  });

  const close = () => {
    setOpen(false);
    setTyping(false);
    setQuery("");
  };

  const choose = (option: ComboboxOption) => {
    if (option.disabled) return;
    if (multiple) {
      commit(values.includes(option.value) ? values.filter((v) => v !== option.value) : [...values, option.value]);
      setQuery("");
      (inSheet ? sheetInput : input).current?.focus();
    } else {
      commit([option.value]);
      close();
      input.current?.focus();
    }
  };

  const create = () => {
    const made = onCreate?.(trimmed);
    if (made) {
      known.current.set(made.value, made);
      choose(made);
    } else {
      setQuery("");
    }
  };

  const move = (delta: number) => {
    if (count === 0) return;
    let next = active;
    for (let i = 0; i < count; i++) {
      next = (next + delta + count) % count;
      if (next === flat.length || !flat[next]?.disabled) break;
    }
    setActive(next);
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        if (!open) setOpen(true);
        else move(1);
        break;
      case "ArrowUp":
        event.preventDefault();
        if (!open) setOpen(true);
        else move(-1);
        break;
      case "Enter":
        if (!open || active < 0) return;
        event.preventDefault();
        if (active === flat.length) create();
        else if (flat[active]) choose(flat[active]);
        break;
      case "Escape":
        if (open) {
          event.preventDefault();
          event.stopPropagation();
          close();
        } else if (!multiple && values.length && clearable) {
          event.preventDefault();
          commit([]);
        }
        break;
      case "Backspace":
        if (multiple && !query && values.length) commit(values.slice(0, -1));
        break;
      case "Tab":
        if (open && !inSheet) close();
        break;
    }
  };

  const onType = (text: string) => {
    setQuery(text);
    setTyping(true);
    if (!open) setOpen(true);
  };

  const clear = () => {
    commit([]);
    setQuery("");
    setTyping(false);
    input.current?.focus();
  };

  // ---- Render ----
  const hasValue = values.length > 0;
  const inputValue = multiple ? query : typing ? query : hasValue ? labelOf(values[0]) : "";
  const activeId = open && active >= 0 ? (active === flat.length ? optionId(-1) : optionId(active)) : undefined;

  let index = -1;
  const renderOption = (option: ComboboxOption) => {
    index += 1;
    const i = index;
    const selected = values.includes(option.value);
    return (
      <li
        key={option.value}
        id={optionId(i)}
        role="option"
        aria-selected={selected}
        aria-disabled={option.disabled || undefined}
        className={["mui-combobox__option", i === active && "mui-combobox__option--active"].filter(Boolean).join(" ")}
        onPointerDown={(e) => e.preventDefault()}
        onPointerMove={() => !option.disabled && active !== i && setActive(i)}
        onClick={() => choose(option)}
      >
        <span className="mui-combobox__check">{selected && <Check />}</span>
        <span className="mui-combobox__text">
          <span className="mui-combobox__label">{highlight(option.label, filter)}</span>
          {option.description && <span className="mui-combobox__description">{highlight(option.description, filter)}</span>}
        </span>
      </li>
    );
  };

  const listbox = (
    <ul
      ref={list}
      id={listId}
      role="listbox"
      aria-label={ariaLabel ?? placeholder}
      aria-labelledby={ariaLabel ? undefined : ariaLabelledBy}
      aria-multiselectable={multiple || undefined}
      className={["mui-combobox__list", `mui-combobox--${size}`, inSheet && "mui-combobox__list--sheet"].filter(Boolean).join(" ")}
      style={
        inSheet
          ? undefined
          : position
            ? { top: position.top, left: position.left, width: position.width }
            : { top: 0, left: 0, width: field.current?.offsetWidth, visibility: "hidden" }
      }
      data-side={inSheet ? undefined : position?.side}
    >
      {ordered.ungrouped.map(renderOption)}
      {ordered.groups.map(([group, items]) => (
        <Fragment key={group}>
          <li role="presentation" className="mui-combobox__group" id={`mui-combobox-${uid}-g-${group}`}>
            {group}
          </li>
          {items.map(renderOption)}
        </Fragment>
      ))}
      {canCreate && (
        <li
          id={optionId(-1)}
          role="option"
          aria-selected={false}
          className={["mui-combobox__option", "mui-combobox__create", active === flat.length && "mui-combobox__option--active"]
            .filter(Boolean)
            .join(" ")}
          onPointerDown={(e) => e.preventDefault()}
          onPointerMove={() => setActive(flat.length)}
          onClick={create}
        >
          <span className="mui-combobox__check">+</span>
          <span className="mui-combobox__label">Create “{trimmed}”</span>
        </li>
      )}
      {loading && (
        <li role="presentation" className="mui-combobox__status">
          <span className="mui-combobox__spinner" aria-hidden="true" /> Searching…
        </li>
      )}
      {!loading && count === 0 && (
        <li role="presentation" className="mui-combobox__status">
          {emptyText}
        </li>
      )}
    </ul>
  );

  const inputProps = {
    role: "combobox" as const,
    "aria-expanded": open,
    "aria-controls": listId,
    "aria-autocomplete": "list" as const,
    "aria-activedescendant": activeId,
    autoComplete: "off",
    spellCheck: false,
    onKeyDown,
  };

  const tags = multiple && hasValue && (
    <ul className="mui-combobox__tags" aria-label="Selected">
      {values.map((value) => (
        <li key={value} className="mui-combobox__tag">
          <span className="mui-combobox__tag-label">{labelOf(value)}</span>
          <button
            type="button"
            className="mui-combobox__tag-remove"
            aria-label={`Remove ${labelOf(value)}`}
            disabled={disabled}
            onClick={() => commit(values.filter((v) => v !== value))}
          >
            <CloseIcon size={12} />
          </button>
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className={[
        "mui-combobox",
        `mui-combobox--${size}`,
        open && "mui-combobox--open",
        invalid && "mui-combobox--invalid",
        disabled && "mui-combobox--disabled",
        multiple && "mui-combobox--multiple",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div ref={field} className="mui-combobox__field" onClick={() => !disabled && input.current?.focus()}>
        {tags}
        <input
          ref={input}
          id={id}
          className="mui-combobox__input"
          value={inputValue}
          placeholder={multiple && hasValue ? undefined : placeholder}
          disabled={disabled}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          aria-describedby={ariaDescribedBy}
          aria-invalid={invalid || undefined}
          // On phones the field only opens the picker; typing happens there.
          readOnly={phone}
          inputMode={phone ? "none" : undefined}
          {...inputProps}
          aria-controls={inSheet ? undefined : listId}
          aria-activedescendant={inSheet ? undefined : activeId}
          onChange={(e) => onType(e.target.value)}
          onClick={() => !open && setOpen(true)}
        />
        {clearable && hasValue && !disabled && (
          <button type="button" className="mui-combobox__clear" aria-label="Clear" onClick={clear}>
            <CloseIcon size={14} />
          </button>
        )}
        <span className="mui-combobox__chevron" aria-hidden="true">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M3 4.5 6 7.5 9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
      {name && values.map((value) => <input key={value} type="hidden" name={name} value={value} />)}

      {mounted && open && !phone && createPortal(listbox, document.body)}

      {phone && (
        <Drawer
          open={open}
          onClose={close}
          side="bottom"
          size="lg"
          title={sheetTitle ?? ariaLabel ?? placeholder ?? "Choose"}
          className="mui-combobox__sheet"
          footer={multiple ? <Button onClick={close}>Done</Button> : undefined}
        >
          <input
            ref={sheetInput}
            className="mui-combobox__sheet-input mui-input"
            value={query}
            placeholder="Search"
            aria-label={sheetTitle ?? ariaLabel ?? placeholder ?? "Search"}
            data-autofocus
            {...inputProps}
            onChange={(e) => onType(e.target.value)}
          />
          {listbox}
        </Drawer>
      )}
    </div>
  );
}
