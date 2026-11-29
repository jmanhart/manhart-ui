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

// src/components/icons/LockIcon.tsx
import { jsx as jsx22, jsxs as jsxs12 } from "react/jsx-runtime";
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
        /* @__PURE__ */ jsx22("rect", { x: "3", y: "11", width: "18", height: "11", rx: "2", ry: "2" }),
        /* @__PURE__ */ jsx22("path", { d: "M7 11V7a5 5 0 0 1 10 0v4" })
      ]
    }
  );
}
export {
  AppBar,
  ArrowIcon,
  Badge,
  Button,
  Card,
  ChevronIcon,
  CloseIcon,
  DEFAULT_THEME,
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
  Progress,
  Select,
  THEME_STORAGE_KEY,
  Tabs,
  TextLink,
  Textarea,
  ThemeToggle,
  applyTheme,
  getStoredTheme
};
