// src/components/Button/Button.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function Button({
  variant = "primary",
  size = "medium",
  iconLeft,
  iconRight,
  loading = false,
  disabled,
  className = "",
  children,
  ...rest
}) {
  const classes = [
    "mui-button",
    `mui-button--${variant}`,
    `mui-button--${size}`,
    loading && "mui-button--loading",
    className
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxs("button", { className: classes, disabled: disabled || loading, ...rest, children: [
    iconLeft && /* @__PURE__ */ jsx("span", { className: "mui-button__icon", children: iconLeft }),
    children != null && /* @__PURE__ */ jsx("span", { className: "mui-button__label", children }),
    iconRight && /* @__PURE__ */ jsx("span", { className: "mui-button__icon", children: iconRight })
  ] });
}

// src/components/Badge/Badge.tsx
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
function Badge({
  text,
  label,
  value,
  valueKey,
  icon,
  variant = "default",
  size = "small",
  interactive = true,
  selected = false,
  href,
  external = false,
  as,
  className = "",
  children,
  ...rest
}) {
  const content = text ?? children;
  const hasText = Boolean(label || value != null || content != null);
  const Comp = href ? "a" : as ?? "span";
  const classes = [
    "mui-badge",
    `mui-badge--${variant}`,
    `mui-badge--${size}`,
    !interactive && "mui-badge--static",
    selected && "mui-badge--selected",
    !hasText && "mui-badge--icon-only",
    className
  ].filter(Boolean).join(" ");
  const linkProps = href ? { href, ...external && { target: "_blank", rel: "noopener noreferrer" } } : {};
  const buttonProps = Comp === "button" ? { type: "button" } : {};
  return /* @__PURE__ */ jsxs2(Comp, { className: classes, ...linkProps, ...buttonProps, ...rest, children: [
    icon && /* @__PURE__ */ jsx2("span", { className: "mui-badge__icon", children: icon }),
    label && /* @__PURE__ */ jsx2("span", { className: "mui-badge__label", children: label }),
    value != null && /* @__PURE__ */ jsx2("span", { className: "mui-badge__value", "data-stat-key": valueKey, children: value }),
    content != null && /* @__PURE__ */ jsx2("span", { className: "mui-badge__text", children: content })
  ] });
}

// src/components/Card/Card.tsx
import { jsx as jsx3 } from "react/jsx-runtime";
function Card({
  variant = "default",
  href,
  className = "",
  children,
  ...rest
}) {
  const interactive = variant === "interactive" || href != null;
  const classes = [
    "mui-card",
    interactive && "mui-card--interactive",
    className
  ].filter(Boolean).join(" ");
  if (href != null) {
    return /* @__PURE__ */ jsx3("a", { className: classes, href, ...rest, children });
  }
  return /* @__PURE__ */ jsx3("div", { className: classes, ...rest, children });
}

// src/components/Input/Input.tsx
import { jsx as jsx4 } from "react/jsx-runtime";
function Input({
  type = "text",
  invalid = false,
  className = "",
  ...rest
}) {
  const classes = ["mui-input", invalid && "mui-input--invalid", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsx4("input", { type, className: classes, "aria-invalid": invalid || void 0, ...rest });
}

// src/components/Textarea/Textarea.tsx
import { jsx as jsx5 } from "react/jsx-runtime";
function Textarea({
  rows = 3,
  invalid = false,
  className = "",
  ...rest
}) {
  const classes = ["mui-textarea", invalid && "mui-textarea--invalid", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsx5("textarea", { rows, className: classes, "aria-invalid": invalid || void 0, ...rest });
}

// src/components/Label/Label.tsx
import { jsx as jsx6 } from "react/jsx-runtime";
function Label({
  required = false,
  className = "",
  children,
  ...rest
}) {
  const classes = ["mui-label", required && "mui-label--required", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsx6("label", { className: classes, ...rest, children });
}

// src/components/FormGroup/FormGroup.tsx
import { jsx as jsx7 } from "react/jsx-runtime";
function FormGroup({ className = "", children, ...rest }) {
  const classes = ["mui-form-group", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsx7("div", { className: classes, ...rest, children });
}

// src/components/ThemeToggle/ThemeToggle.tsx
import { useCallback, useEffect, useState } from "react";

// src/components/ThemeToggle/theme.ts
var MANHART_THEMES = [
  { name: "dark", label: "Dark" },
  { name: "orange", label: "Orange" },
  { name: "metal", label: "Metal" },
  { name: "light", label: "Light" }
];
var DEFAULT_THEME = "dark";
var THEME_STORAGE_KEY = "manhart-theme";
function applyTheme(name, options = {}) {
  if (typeof document === "undefined") return name;
  const { storageKey = THEME_STORAGE_KEY, persist = true, transition = true } = options;
  const root = document.documentElement;
  if (transition) root.classList.add("theme-transitioning");
  root.setAttribute("data-theme", name);
  if (transition) {
    void root.offsetHeight;
    if (typeof requestAnimationFrame === "function") {
      requestAnimationFrame(() => root.classList.remove("theme-transitioning"));
    } else {
      root.classList.remove("theme-transitioning");
    }
  }
  if (persist) {
    try {
      localStorage.setItem(storageKey, name);
    } catch {
    }
  }
  return name;
}
function getStoredTheme(storageKey = THEME_STORAGE_KEY) {
  if (typeof localStorage === "undefined") return null;
  try {
    return localStorage.getItem(storageKey);
  } catch {
    return null;
  }
}

// src/components/ThemeToggle/ThemeToggle.tsx
import { jsx as jsx8 } from "react/jsx-runtime";
function ThemeToggle({
  themes = MANHART_THEMES,
  defaultTheme = DEFAULT_THEME,
  storageKey = THEME_STORAGE_KEY,
  onThemeChange,
  renderLabel,
  className = "",
  ...rest
}) {
  const [theme, setTheme] = useState(defaultTheme);
  useEffect(() => {
    const stored = getStoredTheme(storageKey);
    const initial = stored && themes.some((t) => t.name === stored) ? stored : defaultTheme;
    setTheme(initial);
    applyTheme(initial, { storageKey, persist: false });
  }, []);
  const cycle = useCallback(() => {
    const index = themes.findIndex((t) => t.name === theme);
    const next = themes[(index + 1) % themes.length];
    setTheme(next.name);
    applyTheme(next.name, { storageKey });
    onThemeChange?.(next.name);
  }, [theme, themes, storageKey, onThemeChange]);
  const active = themes.find((t) => t.name === theme) ?? themes[0];
  const classes = ["mui-theme-toggle", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsx8(
    "button",
    {
      type: "button",
      className: classes,
      onClick: cycle,
      "aria-label": `Theme: ${active.label}. Activate to switch theme.`,
      ...rest,
      children: renderLabel ? renderLabel(active) : /* @__PURE__ */ jsx8("span", { className: "mui-theme-toggle__label", children: active.label })
    }
  );
}

// src/components/Modal/Modal.tsx
import { useEffect as useEffect2, useRef } from "react";
import { createPortal } from "react-dom";
import { jsx as jsx9, jsxs as jsxs3 } from "react/jsx-runtime";
var labelCounter = 0;
function Modal({
  open,
  onClose,
  title,
  size = "md",
  closeOnBackdrop = true,
  closeOnEscape = true,
  className = "",
  children,
  ...rest
}) {
  const panelRef = useRef(null);
  const labelIdRef = useRef(void 0);
  if (labelIdRef.current == null) {
    labelCounter += 1;
    labelIdRef.current = `mui-modal-title-${labelCounter}`;
  }
  useEffect2(() => {
    if (!open) return;
    panelRef.current?.focus();
    if (typeof document !== "undefined") {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = previousOverflow;
      };
    }
  }, [open]);
  useEffect2(() => {
    if (!open || !closeOnEscape) return;
    if (typeof window === "undefined") return;
    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, closeOnEscape, onClose]);
  if (!open) return null;
  if (typeof document === "undefined") return null;
  function handleBackdropClick() {
    if (closeOnBackdrop) onClose();
  }
  function handlePanelClick(event) {
    event.stopPropagation();
  }
  const classes = ["mui-modal__panel", `mui-modal__panel--${size}`, className].filter(Boolean).join(" ");
  return createPortal(
    /* @__PURE__ */ jsx9("div", { className: "mui-modal__backdrop", onClick: handleBackdropClick, children: /* @__PURE__ */ jsxs3(
      "div",
      {
        ref: panelRef,
        className: classes,
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": title != null ? labelIdRef.current : void 0,
        tabIndex: -1,
        onClick: handlePanelClick,
        ...rest,
        children: [
          title != null && /* @__PURE__ */ jsxs3("div", { className: "mui-modal__header", children: [
            /* @__PURE__ */ jsx9("div", { className: "mui-modal__title", id: labelIdRef.current, children: title }),
            /* @__PURE__ */ jsx9(
              "button",
              {
                type: "button",
                className: "mui-modal__close",
                "aria-label": "Close",
                onClick: onClose,
                children: /* @__PURE__ */ jsxs3(
                  "svg",
                  {
                    className: "mui-modal__close-icon",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    "aria-hidden": "true",
                    children: [
                      /* @__PURE__ */ jsx9("path", { d: "M18 6 6 18" }),
                      /* @__PURE__ */ jsx9("path", { d: "m6 6 12 12" })
                    ]
                  }
                )
              }
            )
          ] }),
          children
        ]
      }
    ) }),
    document.body
  );
}

// src/components/Dropdown/Dropdown.tsx
import { useEffect as useEffect3, useRef as useRef2, useState as useState2 } from "react";
import { jsx as jsx10, jsxs as jsxs4 } from "react/jsx-runtime";
function Dropdown({
  items,
  value,
  onSelect,
  trigger,
  label,
  align = "start",
  className = "",
  ...rest
}) {
  const [open, setOpen] = useState2(false);
  const rootRef = useRef2(null);
  const menuRef = useRef2(null);
  useEffect3(() => {
    if (!open || typeof document === "undefined") return;
    function handlePointer(event) {
      if (!rootRef.current?.contains(event.target)) {
        setOpen(false);
      }
    }
    function handleKey(event) {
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
  function handleSelect(item) {
    if (item.disabled) return;
    onSelect(item.value);
    setOpen(false);
  }
  function moveFocus(fromIndex, direction) {
    const buttons = menuRef.current?.querySelectorAll(
      ".mui-dropdown__item:not(:disabled)"
    );
    if (!buttons || buttons.length === 0) return;
    const list = Array.from(buttons);
    const current = list.indexOf(
      menuRef.current?.ownerDocument.activeElement ?? list[0]
    );
    const base = current === -1 ? fromIndex : current;
    const next = (base + direction + list.length) % list.length;
    list[next]?.focus();
  }
  function handleItemKey(event, item, index) {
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
  const triggerContent = trigger ?? activeItem?.label ?? label ?? "Select";
  const classes = ["mui-dropdown", className].filter(Boolean).join(" ");
  const menuClasses = [
    "mui-dropdown__menu",
    `mui-dropdown__menu--${align}`
  ].join(" ");
  return /* @__PURE__ */ jsxs4("div", { className: classes, ref: rootRef, ...rest, children: [
    /* @__PURE__ */ jsxs4(
      "button",
      {
        type: "button",
        className: "mui-dropdown__trigger",
        "aria-haspopup": "menu",
        "aria-expanded": open,
        onClick: () => setOpen((prev) => !prev),
        children: [
          /* @__PURE__ */ jsx10("span", { className: "mui-dropdown__trigger-label", children: triggerContent }),
          /* @__PURE__ */ jsx10(
            "svg",
            {
              className: "mui-dropdown__caret",
              width: "12",
              height: "12",
              viewBox: "0 0 12 12",
              fill: "none",
              "aria-hidden": "true",
              children: /* @__PURE__ */ jsx10(
                "path",
                {
                  d: "M3 4.5 6 7.5 9 4.5",
                  stroke: "currentColor",
                  strokeWidth: "1.5",
                  strokeLinecap: "round",
                  strokeLinejoin: "round"
                }
              )
            }
          )
        ]
      }
    ),
    open && /* @__PURE__ */ jsx10("div", { className: menuClasses, role: "menu", ref: menuRef, children: items.map((item, index) => {
      const checked = item.value === value;
      return /* @__PURE__ */ jsxs4(
        "button",
        {
          type: "button",
          className: "mui-dropdown__item",
          role: "menuitemradio",
          "aria-checked": checked,
          disabled: item.disabled,
          onClick: () => handleSelect(item),
          onKeyDown: (event) => handleItemKey(event, item, index),
          children: [
            /* @__PURE__ */ jsx10("span", { className: "mui-dropdown__check", "aria-hidden": "true", children: checked && /* @__PURE__ */ jsx10(
              "svg",
              {
                width: "14",
                height: "14",
                viewBox: "0 0 14 14",
                fill: "none",
                children: /* @__PURE__ */ jsx10(
                  "path",
                  {
                    d: "M2.5 7.5 5.5 10.5 11.5 3.5",
                    stroke: "currentColor",
                    strokeWidth: "1.75",
                    strokeLinecap: "round",
                    strokeLinejoin: "round"
                  }
                )
              }
            ) }),
            /* @__PURE__ */ jsx10("span", { className: "mui-dropdown__item-label", children: item.label })
          ]
        },
        item.value
      );
    }) })
  ] });
}

// src/components/Select/Select.tsx
import { jsx as jsx11, jsxs as jsxs5 } from "react/jsx-runtime";
function Select({
  options,
  placeholder,
  invalid = false,
  className = "",
  ...rest
}) {
  const classes = ["mui-select", invalid && "mui-select--invalid", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxs5("div", { className: classes, children: [
    /* @__PURE__ */ jsxs5(
      "select",
      {
        className: "mui-select__control",
        "aria-invalid": invalid || void 0,
        ...rest,
        children: [
          placeholder != null && /* @__PURE__ */ jsx11("option", { value: "", disabled: true, hidden: true, children: placeholder }),
          options.map((option) => /* @__PURE__ */ jsx11("option", { value: option.value, disabled: option.disabled, children: option.label }, option.value))
        ]
      }
    ),
    /* @__PURE__ */ jsx11(
      "svg",
      {
        className: "mui-select__chevron",
        viewBox: "0 0 16 16",
        width: "16",
        height: "16",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        children: /* @__PURE__ */ jsx11("path", { d: "M4 6l4 4 4-4" })
      }
    )
  ] });
}

// src/components/Tabs/Tabs.tsx
import { useRef as useRef3, useState as useState3 } from "react";
import { jsx as jsx12 } from "react/jsx-runtime";
function Tabs({
  tabs,
  value,
  defaultValue,
  onChange,
  className = "",
  ...rest
}) {
  const isControlled = value !== void 0;
  const [internalValue, setInternalValue] = useState3(
    () => defaultValue ?? tabs[0]?.value
  );
  const activeValue = isControlled ? value : internalValue;
  const buttonRefs = useRef3([]);
  const select = (next) => {
    if (!isControlled) {
      setInternalValue(next);
    }
    onChange?.(next);
  };
  const focusAndSelect = (index) => {
    const tab = tabs[index];
    if (!tab) return;
    buttonRefs.current[index]?.focus();
    select(tab.value);
  };
  const enabledIndexes = tabs.reduce((acc, tab, index) => {
    if (!tab.disabled) acc.push(index);
    return acc;
  }, []);
  const handleKeyDown = (event, index) => {
    if (enabledIndexes.length === 0) return;
    const position = enabledIndexes.indexOf(index);
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      const delta = event.key === "ArrowRight" ? 1 : -1;
      const base = position === -1 ? 0 : position;
      const nextPosition = (base + delta + enabledIndexes.length) % enabledIndexes.length;
      focusAndSelect(enabledIndexes[nextPosition]);
    } else if (event.key === "Home") {
      event.preventDefault();
      focusAndSelect(enabledIndexes[0]);
    } else if (event.key === "End") {
      event.preventDefault();
      focusAndSelect(enabledIndexes[enabledIndexes.length - 1]);
    }
  };
  const classes = ["mui-tabs", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsx12("div", { className: classes, role: "tablist", ...rest, children: tabs.map((tab, index) => {
    const active = tab.value === activeValue;
    const tabClasses = [
      "mui-tabs__tab",
      active && "mui-tabs__tab--active"
    ].filter(Boolean).join(" ");
    return /* @__PURE__ */ jsx12(
      "button",
      {
        ref: (node) => {
          buttonRefs.current[index] = node;
        },
        type: "button",
        role: "tab",
        className: tabClasses,
        "aria-selected": active,
        tabIndex: active ? 0 : -1,
        disabled: tab.disabled,
        onClick: () => select(tab.value),
        onKeyDown: (event) => handleKeyDown(event, index),
        children: tab.label
      },
      tab.value
    );
  }) });
}

// src/components/TextLink/TextLink.tsx
import { jsx as jsx13, jsxs as jsxs6 } from "react/jsx-runtime";
function TextLink({
  arrow = false,
  arrowDirection = "right",
  className = "",
  children,
  ...rest
}) {
  const classes = [
    "mui-text-link",
    arrow && `mui-text-link--arrow-${arrowDirection}`,
    className
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxs6("a", { className: classes, ...rest, children: [
    /* @__PURE__ */ jsx13("span", { className: "mui-text-link__label", children }),
    arrow && /* @__PURE__ */ jsx13(
      "svg",
      {
        className: "mui-text-link__arrow",
        width: "16",
        height: "16",
        viewBox: "0 0 16 16",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        children: arrowDirection === "up-right" ? /* @__PURE__ */ jsx13("path", { d: "M4 12 12 4M6 4h6v6" }) : /* @__PURE__ */ jsx13("path", { d: "M3 8h10M9 4l4 4-4 4" })
      }
    )
  ] });
}

// src/components/Progress/Progress.tsx
import { jsx as jsx14 } from "react/jsx-runtime";
function Progress({
  value,
  max = 100,
  label,
  className = "",
  ...rest
}) {
  const clamped = Math.min(Math.max(value, 0), max);
  const percent = max > 0 ? clamped / max * 100 : 0;
  const classes = ["mui-progress", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsx14(
    "div",
    {
      className: classes,
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": max,
      "aria-valuenow": clamped,
      "aria-label": label,
      ...rest,
      children: /* @__PURE__ */ jsx14("div", { className: "mui-progress__fill", style: { width: `${percent}%` } })
    }
  );
}

// src/components/AppBar/AppBar.tsx
import { useEffect as useEffect4, useState as useState4 } from "react";
import { jsx as jsx15, jsxs as jsxs7 } from "react/jsx-runtime";
function AppBar({
  brand,
  links = [],
  actions,
  className = "",
  ...rest
}) {
  const [open, setOpen] = useState4(false);
  useEffect4(() => {
    if (!open || typeof document === "undefined") return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);
  const classes = ["mui-app-bar", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxs7("header", { className: classes, ...rest, children: [
    brand != null && /* @__PURE__ */ jsx15("div", { className: "mui-app-bar__brand", children: brand }),
    links.length > 0 && /* @__PURE__ */ jsx15("nav", { className: "mui-app-bar__links", "aria-label": "Primary", children: links.map((link) => /* @__PURE__ */ jsx15(
      "a",
      {
        href: link.href,
        className: "mui-app-bar__link",
        "aria-current": link.active ? "page" : void 0,
        children: link.label
      },
      link.href
    )) }),
    /* @__PURE__ */ jsxs7("div", { className: "mui-app-bar__actions", children: [
      actions,
      links.length > 0 && /* @__PURE__ */ jsx15(
        "button",
        {
          type: "button",
          className: "mui-app-bar__burger",
          "aria-label": "Open menu",
          "aria-expanded": open,
          onClick: () => setOpen(true),
          children: /* @__PURE__ */ jsxs7(
            "svg",
            {
              width: "24",
              height: "24",
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "2",
              strokeLinecap: "round",
              "aria-hidden": "true",
              children: [
                /* @__PURE__ */ jsx15("line", { x1: "4", y1: "7", x2: "20", y2: "7" }),
                /* @__PURE__ */ jsx15("line", { x1: "4", y1: "12", x2: "20", y2: "12" }),
                /* @__PURE__ */ jsx15("line", { x1: "4", y1: "17", x2: "20", y2: "17" })
              ]
            }
          )
        }
      )
    ] }),
    open && /* @__PURE__ */ jsxs7("div", { className: "mui-app-bar__overlay", role: "dialog", "aria-modal": "true", children: [
      /* @__PURE__ */ jsx15("div", { className: "mui-app-bar__overlay-top", children: /* @__PURE__ */ jsx15(
        "button",
        {
          type: "button",
          className: "mui-app-bar__burger",
          "aria-label": "Close menu",
          onClick: () => setOpen(false),
          children: /* @__PURE__ */ jsxs7(
            "svg",
            {
              width: "24",
              height: "24",
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "2",
              strokeLinecap: "round",
              "aria-hidden": "true",
              children: [
                /* @__PURE__ */ jsx15("line", { x1: "6", y1: "6", x2: "18", y2: "18" }),
                /* @__PURE__ */ jsx15("line", { x1: "18", y1: "6", x2: "6", y2: "18" })
              ]
            }
          )
        }
      ) }),
      /* @__PURE__ */ jsx15("nav", { className: "mui-app-bar__overlay-links", "aria-label": "Primary", children: links.map((link) => /* @__PURE__ */ jsx15(
        "a",
        {
          href: link.href,
          className: "mui-app-bar__link",
          "aria-current": link.active ? "page" : void 0,
          onClick: () => setOpen(false),
          children: link.label
        },
        link.href
      )) }),
      actions != null && /* @__PURE__ */ jsx15("div", { className: "mui-app-bar__overlay-actions", children: actions })
    ] })
  ] });
}

// src/components/icons/ArrowIcon.tsx
import { jsx as jsx16, jsxs as jsxs8 } from "react/jsx-runtime";
function ArrowIcon({ size = "1em", "aria-hidden": ariaHidden = true, ...props }) {
  return /* @__PURE__ */ jsxs8(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      width: size,
      height: size,
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": ariaHidden,
      ...props,
      children: [
        /* @__PURE__ */ jsx16("path", { d: "M5 12h14" }),
        /* @__PURE__ */ jsx16("path", { d: "M12 5l-7 7 7 7" })
      ]
    }
  );
}

// src/components/icons/ChevronIcon.tsx
import { jsx as jsx17 } from "react/jsx-runtime";
function ChevronIcon({ size = "1em", "aria-hidden": ariaHidden = true, ...props }) {
  return /* @__PURE__ */ jsx17(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 27 27",
      width: size,
      height: size,
      fill: "currentColor",
      "aria-hidden": ariaHidden,
      ...props,
      children: /* @__PURE__ */ jsx17("path", { d: "M7.43934 12.9393C6.85355 13.5251 6.85355 14.4749 7.43934 15.0607L16.9853 24.6066C17.5711 25.1924 18.5208 25.1924 19.1066 24.6066C19.6924 24.0208 19.6924 23.0711 19.1066 22.4853L10.6213 14L19.1066 5.51472C19.6924 4.92893 19.6924 3.97918 19.1066 3.3934C18.5208 2.80761 17.5711 2.80761 16.9853 3.3934L7.43934 12.9393Z" })
    }
  );
}

// src/components/icons/MenuIcon.tsx
import { jsx as jsx18, jsxs as jsxs9 } from "react/jsx-runtime";
function MenuIcon({ size = "1em", "aria-hidden": ariaHidden = true, ...props }) {
  return /* @__PURE__ */ jsxs9(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 27 27",
      width: size,
      height: size,
      fill: "currentColor",
      "aria-hidden": ariaHidden,
      ...props,
      children: [
        /* @__PURE__ */ jsx18("path", { d: "M23 5H5V8H23V5Z" }),
        /* @__PURE__ */ jsx18("path", { d: "M23 17H5V20H23V17Z" }),
        /* @__PURE__ */ jsx18("path", { d: "M23 11H5V14H23V11Z" })
      ]
    }
  );
}

// src/components/icons/CloseIcon.tsx
import { jsx as jsx19, jsxs as jsxs10 } from "react/jsx-runtime";
function CloseIcon({ size = "1em", "aria-hidden": ariaHidden = true, ...props }) {
  return /* @__PURE__ */ jsxs10(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      width: size,
      height: size,
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": ariaHidden,
      ...props,
      children: [
        /* @__PURE__ */ jsx19("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
        /* @__PURE__ */ jsx19("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
      ]
    }
  );
}

// src/components/icons/GithubIcon.tsx
import { jsx as jsx20 } from "react/jsx-runtime";
function GithubIcon({ size = "1em", "aria-hidden": ariaHidden = true, ...props }) {
  return /* @__PURE__ */ jsx20(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      width: size,
      height: size,
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": ariaHidden,
      ...props,
      children: /* @__PURE__ */ jsx20("path", { d: "M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" })
    }
  );
}

// src/components/icons/GlobeIcon.tsx
import { jsx as jsx21, jsxs as jsxs11 } from "react/jsx-runtime";
function GlobeIcon({ size = "1em", "aria-hidden": ariaHidden = true, ...props }) {
  return /* @__PURE__ */ jsxs11(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      width: size,
      height: size,
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": ariaHidden,
      ...props,
      children: [
        /* @__PURE__ */ jsx21("circle", { cx: "12", cy: "12", r: "10" }),
        /* @__PURE__ */ jsx21("path", { d: "M2 12h20" }),
        /* @__PURE__ */ jsx21("path", { d: "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" })
      ]
    }
  );
}

// src/components/icons/CheckIcon.tsx
import { jsx as jsx22 } from "react/jsx-runtime";
function CheckIcon({ size = "1em", "aria-hidden": ariaHidden = true, ...props }) {
  return /* @__PURE__ */ jsx22(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      width: size,
      height: size,
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": ariaHidden,
      ...props,
      children: /* @__PURE__ */ jsx22("path", { d: "M20 6 9 17l-5-5" })
    }
  );
}

// src/components/icons/ReactIcon.tsx
import { jsx as jsx23 } from "react/jsx-runtime";
function ReactIcon({ size = "1em", "aria-hidden": ariaHidden = true, ...props }) {
  return /* @__PURE__ */ jsx23(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      width: size,
      height: size,
      fill: "currentColor",
      "aria-hidden": ariaHidden,
      ...props,
      children: /* @__PURE__ */ jsx23("path", { d: "M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z" })
    }
  );
}

// src/components/icons/TypeScriptIcon.tsx
import { jsx as jsx24 } from "react/jsx-runtime";
function TypeScriptIcon({ size = "1em", "aria-hidden": ariaHidden = true, ...props }) {
  return /* @__PURE__ */ jsx24(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      width: size,
      height: size,
      fill: "currentColor",
      "aria-hidden": ariaHidden,
      ...props,
      children: /* @__PURE__ */ jsx24("path", { d: "M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" })
    }
  );
}

// src/components/icons/SupabaseIcon.tsx
import { jsx as jsx25 } from "react/jsx-runtime";
function SupabaseIcon({ size = "1em", "aria-hidden": ariaHidden = true, ...props }) {
  return /* @__PURE__ */ jsx25(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      width: size,
      height: size,
      fill: "currentColor",
      "aria-hidden": ariaHidden,
      ...props,
      children: /* @__PURE__ */ jsx25("path", { d: "M11.9 1.036c-.015-.986-1.26-1.41-1.874-.637L.764 12.05C-.33 13.427.65 15.455 2.409 15.455h9.579l.113 7.51c.014.985 1.259 1.408 1.873.636l9.262-11.653c1.093-1.375.113-3.403-1.645-3.403h-9.642z" })
    }
  );
}

// src/components/icons/AstroIcon.tsx
import { jsx as jsx26 } from "react/jsx-runtime";
function AstroIcon({ size = "1em", "aria-hidden": ariaHidden = true, ...props }) {
  return /* @__PURE__ */ jsx26(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      width: size,
      height: size,
      fill: "currentColor",
      "aria-hidden": ariaHidden,
      ...props,
      children: /* @__PURE__ */ jsx26("path", { d: "M8.358 20.162c-1.186-1.07-1.532-3.316-1.038-4.944.856 1.026 2.043 1.352 3.272 1.535 1.897.283 3.76.177 5.522-.678.202-.098.388-.229.608-.36.166.473.209.95.151 1.437-.14 1.185-.738 2.1-1.688 2.794-.38.277-.782.525-1.175.787-1.205.804-1.531 1.747-1.078 3.119l.044.148a3.158 3.158 0 0 1-1.407-1.188 3.31 3.31 0 0 1-.544-1.815c-.004-.32-.004-.642-.048-.958-.106-.769-.472-1.113-1.161-1.133-.707-.02-1.267.411-1.415 1.09-.012.053-.028.104-.045.165h.002zm-5.961-4.445s3.24-1.575 6.49-1.575l2.451-7.565c.092-.366.36-.614.662-.614.302 0 .57.248.662.614l2.45 7.565c3.85 0 6.491 1.575 6.491 1.575L16.088.727C15.93.285 15.663 0 15.303 0H8.697c-.36 0-.615.285-.784.727l-5.516 14.99z" })
    }
  );
}

// src/components/icons/SassIcon.tsx
import { jsx as jsx27 } from "react/jsx-runtime";
function SassIcon({ size = "1em", "aria-hidden": ariaHidden = true, ...props }) {
  return /* @__PURE__ */ jsx27(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      width: size,
      height: size,
      fill: "currentColor",
      "aria-hidden": ariaHidden,
      ...props,
      children: /* @__PURE__ */ jsx27("path", { d: "M12 0c6.627 0 12 5.373 12 12s-5.373 12-12 12S0 18.627 0 12 5.373 0 12 0zM9.615 15.998c.175.645.156 1.248-.024 1.792l-.065.18c-.024.061-.052.12-.078.176-.14.29-.326.56-.555.81-.698.759-1.672 1.047-2.09.805-.45-.262-.226-1.335.584-2.19.871-.918 2.12-1.509 2.12-1.509v-.003l.108-.061zm9.911-10.861c-.542-2.133-4.077-2.834-7.422-1.645-1.989.707-4.144 1.818-5.693 3.267C4.568 8.48 4.275 9.98 4.396 10.607c.427 2.211 3.457 3.657 4.703 4.73v.006c-.367.18-3.056 1.529-3.686 2.925-.675 1.47.105 2.521.615 2.655 1.575.436 3.195-.36 4.065-1.649.84-1.261.766-2.881.404-3.676.496-.135 1.08-.195 1.83-.104 2.101.24 2.521 1.56 2.43 2.1-.09.539-.523.854-.674.944-.15.091-.195.12-.181.181.015.09.091.09.21.075.165-.03 1.096-.45 1.141-1.471.045-1.29-1.186-2.729-3.375-2.7-.9.016-1.471.091-1.875.256-.03-.045-.061-.075-.105-.105-1.35-1.455-3.855-2.475-3.75-4.41.03-.705.285-2.564 4.8-4.814 3.705-1.846 6.661-1.335 7.171-.21.733 1.604-1.576 4.59-5.431 5.024-1.47.165-2.235-.404-2.431-.615-.209-.225-.239-.24-.314-.194-.12.06-.045.255 0 .375.12.3.585.825 1.396 1.095.704.225 2.43.359 4.5-.45 2.324-.899 4.139-3.405 3.614-5.505l.073.067z" })
    }
  );
}

// src/components/icons/NodeIcon.tsx
import { jsx as jsx28 } from "react/jsx-runtime";
function NodeIcon({ size = "1em", "aria-hidden": ariaHidden = true, ...props }) {
  return /* @__PURE__ */ jsx28(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      width: size,
      height: size,
      fill: "currentColor",
      "aria-hidden": ariaHidden,
      ...props,
      children: /* @__PURE__ */ jsx28("path", { d: "M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.273-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z" })
    }
  );
}

// src/components/icons/SwiftIcon.tsx
import { jsx as jsx29 } from "react/jsx-runtime";
function SwiftIcon({ size = "1em", "aria-hidden": ariaHidden = true, ...props }) {
  return /* @__PURE__ */ jsx29(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      width: size,
      height: size,
      fill: "currentColor",
      "aria-hidden": ariaHidden,
      ...props,
      children: /* @__PURE__ */ jsx29("path", { d: "M7.508 0c-.287 0-.573 0-.86.002-.241.002-.483.003-.724.01-.132.003-.263.009-.395.015A9.154 9.154 0 0 0 4.348.15 5.492 5.492 0 0 0 2.85.645 5.04 5.04 0 0 0 .645 2.848c-.245.48-.4.972-.495 1.5-.093.52-.122 1.05-.136 1.576a35.2 35.2 0 0 0-.012.724C0 6.935 0 7.221 0 7.508v8.984c0 .287 0 .575.002.862.002.24.005.481.012.722.014.526.043 1.057.136 1.576.095.528.25 1.02.495 1.5a5.03 5.03 0 0 0 2.205 2.203c.48.244.97.4 1.498.495.52.093 1.05.124 1.576.138.241.007.483.009.724.01.287.002.573.002.86.002h8.984c.287 0 .573 0 .86-.002.241-.001.483-.003.724-.01a10.523 10.523 0 0 0 1.578-.138 5.322 5.322 0 0 0 1.498-.495 5.035 5.035 0 0 0 2.203-2.203c.245-.48.4-.972.495-1.5.093-.52.124-1.05.138-1.576.007-.241.009-.481.01-.722.002-.287.002-.575.002-.862V7.508c0-.287 0-.573-.002-.86a33.662 33.662 0 0 0-.01-.724 10.5 10.5 0 0 0-.138-1.576 5.328 5.328 0 0 0-.495-1.5A5.039 5.039 0 0 0 21.152.645 5.32 5.32 0 0 0 19.654.15a10.493 10.493 0 0 0-1.578-.138 34.98 34.98 0 0 0-.722-.01C17.067 0 16.779 0 16.492 0H7.508zm6.035 3.41c4.114 2.47 6.545 7.162 5.549 11.131-.024.093-.05.181-.076.272l.002.001c2.062 2.538 1.5 5.258 1.236 4.745-1.072-2.086-3.066-1.568-4.088-1.043a6.803 6.803 0 0 1-.281.158l-.02.012-.002.002c-2.115 1.123-4.957 1.205-7.812-.022a12.568 12.568 0 0 1-5.64-4.838c.649.48 1.35.902 2.097 1.252 3.019 1.414 6.051 1.311 8.197-.002C9.651 12.73 7.101 9.67 5.146 7.191a10.628 10.628 0 0 1-1.005-1.384c2.34 2.142 6.038 4.83 7.365 5.576C8.69 8.408 6.208 4.743 6.324 4.86c4.436 4.47 8.528 6.996 8.528 6.996.154.085.27.154.36.213.085-.215.16-.437.224-.668.708-2.588-.09-5.548-1.893-7.992z" })
    }
  );
}

// src/components/icons/BlueskyIcon.tsx
import { jsx as jsx30 } from "react/jsx-runtime";
function BlueskyIcon({ size = "1em", "aria-hidden": ariaHidden = true, ...props }) {
  return /* @__PURE__ */ jsx30(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 16 17",
      width: size,
      height: size,
      fill: "currentColor",
      "aria-hidden": ariaHidden,
      ...props,
      children: /* @__PURE__ */ jsx30("path", { d: "M7.75 7.735c-.693-1.348-2.58-3.86-4.334-5.097-1.68-1.187-2.32-.981-2.74-.79C.188 2.065.1 2.812.1 3.251s.241 3.602.398 4.13c.52 1.744 2.367 2.333 4.07 2.145-2.495.37-4.71 1.278-1.805 4.512 3.196 3.309 4.38-.71 4.987-2.746.608 2.036 1.307 5.91 4.93 2.746 2.72-2.746.747-4.143-1.747-4.512 1.702.189 3.55-.4 4.07-2.145.156-.528.397-3.691.397-4.13s-.088-1.186-.575-1.406c-.42-.19-1.06-.395-2.741.79-1.755 1.24-3.64 3.752-4.334 5.099" })
    }
  );
}

// src/components/icons/DiscordIcon.tsx
import { jsx as jsx31 } from "react/jsx-runtime";
function DiscordIcon({ size = "1em", "aria-hidden": ariaHidden = true, ...props }) {
  return /* @__PURE__ */ jsx31(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 19",
      width: size,
      height: size,
      fill: "currentColor",
      "aria-hidden": ariaHidden,
      ...props,
      children: /* @__PURE__ */ jsx31("path", { d: "M16.224 3.768a14.5 14.5 0 0 0-3.67-1.153c-.158.286-.343.67-.47.976a13.5 13.5 0 0 0-4.067 0c-.128-.306-.317-.69-.476-.976A14.4 14.4 0 0 0 3.868 3.77C1.546 7.28.916 10.703 1.231 14.077a14.7 14.7 0 0 0 4.5 2.306q.545-.748.965-1.587a9.5 9.5 0 0 1-1.518-.74q.191-.14.372-.293c2.927 1.369 6.107 1.369 8.999 0q.183.152.372.294-.723.437-1.52.74.418.838.963 1.588a14.6 14.6 0 0 0 4.504-2.308c.37-3.911-.63-7.302-2.644-10.309m-9.13 8.234c-.878 0-1.599-.82-1.599-1.82 0-.998.705-1.82 1.6-1.82.894 0 1.614.82 1.599 1.82.001 1-.705 1.82-1.6 1.82m5.91 0c-.878 0-1.599-.82-1.599-1.82 0-.998.705-1.82 1.6-1.82.893 0 1.614.82 1.599 1.82 0 1-.706 1.82-1.6 1.82" })
    }
  );
}

// src/components/icons/XIcon.tsx
import { jsx as jsx32 } from "react/jsx-runtime";
function XIcon({ size = "1em", "aria-hidden": ariaHidden = true, ...props }) {
  return /* @__PURE__ */ jsx32(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 19 19",
      width: size,
      height: size,
      fill: "currentColor",
      fillRule: "evenodd",
      clipRule: "evenodd",
      "aria-hidden": ariaHidden,
      ...props,
      children: /* @__PURE__ */ jsx32("path", { d: "M1.893 1.98c.052.072 1.245 1.769 2.653 3.77l2.892 4.114c.183.261.333.48.333.486s-.068.089-.152.183l-.522.593-.765.867-3.597 4.087c-.375.426-.734.834-.798.905a1 1 0 0 0-.118.148c0 .01.236.017.664.017h.663l.729-.83c.4-.457.796-.906.879-.999a692 692 0 0 0 1.794-2.038c.034-.037.301-.34.594-.675l.551-.624.345-.392a7 7 0 0 1 .34-.374c.006 0 .93 1.306 2.052 2.903l2.084 2.965.045.063h2.275c1.87 0 2.273-.003 2.266-.021-.008-.02-1.098-1.572-3.894-5.547-2.013-2.862-2.28-3.246-2.273-3.266.008-.019.282-.332 2.085-2.38l2-2.274 1.567-1.782c.022-.028-.016-.03-.65-.03h-.674l-.3.342a871 871 0 0 1-1.782 2.025c-.067.075-.405.458-.75.852a100 100 0 0 1-.803.91c-.148.172-.299.344-.99 1.127-.304.343-.32.358-.345.327-.015-.019-.904-1.282-1.976-2.808L6.365 1.85H1.8zm1.782.91 8.078 11.294c.772 1.08 1.413 1.973 1.425 1.984.016.017.241.02 1.05.017l1.03-.004-2.694-3.766L7.796 5.75 5.722 2.852l-1.039-.004-1.039-.004z" })
    }
  );
}

// src/components/icons/LockIcon.tsx
import { jsx as jsx33, jsxs as jsxs12 } from "react/jsx-runtime";
function LockIcon({ size = "1em", "aria-hidden": ariaHidden = true, ...props }) {
  return /* @__PURE__ */ jsxs12(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      width: size,
      height: size,
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": ariaHidden,
      ...props,
      children: [
        /* @__PURE__ */ jsx33("rect", { x: "3", y: "11", width: "18", height: "11", rx: "2", ry: "2" }),
        /* @__PURE__ */ jsx33("path", { d: "M7 11V7a5 5 0 0 1 10 0v4" })
      ]
    }
  );
}
export {
  AppBar,
  ArrowIcon,
  AstroIcon,
  Badge,
  BlueskyIcon,
  Button,
  Card,
  CheckIcon,
  ChevronIcon,
  CloseIcon,
  DEFAULT_THEME,
  DiscordIcon,
  Dropdown,
  FormGroup,
  GithubIcon,
  GlobeIcon,
  Input,
  Label,
  LockIcon,
  MANHART_THEMES,
  MenuIcon,
  Modal,
  NodeIcon,
  Progress,
  ReactIcon,
  SassIcon,
  Select,
  SupabaseIcon,
  SwiftIcon,
  THEME_STORAGE_KEY,
  Tabs,
  TextLink,
  Textarea,
  ThemeToggle,
  TypeScriptIcon,
  XIcon,
  applyTheme,
  getStoredTheme
};
