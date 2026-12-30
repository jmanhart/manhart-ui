"use client";
import {
  glitch,
  glitchPage
} from "./chunk-CRYIOOXN.js";
import {
  revealOnScroll
} from "./chunk-2SWNOXAF.js";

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

// src/components/Pill/Pill.tsx
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
function Pill({
  text,
  label,
  value,
  valueKey,
  icon,
  variant = "default",
  size = "small",
  tone = "neutral",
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
    "mui-pill",
    `mui-pill--${variant}`,
    `mui-pill--${size}`,
    tone !== "neutral" && `mui-pill--tone mui-pill--tone-${tone}`,
    !interactive && "mui-pill--static",
    selected && "mui-pill--selected",
    !hasText && "mui-pill--icon-only",
    className
  ].filter(Boolean).join(" ");
  const linkProps = href ? { href, ...external && { target: "_blank", rel: "noopener noreferrer" } } : {};
  const buttonProps = Comp === "button" ? { type: "button" } : {};
  return /* @__PURE__ */ jsxs2(Comp, { className: classes, ...linkProps, ...buttonProps, ...rest, children: [
    icon && /* @__PURE__ */ jsx2("span", { className: "mui-pill__icon", children: icon }),
    label && /* @__PURE__ */ jsx2("span", { className: "mui-pill__label", children: label }),
    value != null && /* @__PURE__ */ jsx2("span", { className: "mui-pill__value", "data-stat-key": valueKey, children: value }),
    content != null && /* @__PURE__ */ jsx2("span", { className: "mui-pill__text", children: content })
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

// src/components/Background/Background.tsx
import { jsx as jsx4 } from "react/jsx-runtime";
function Background({
  pattern = "dots",
  intensity = "subtle",
  fixed = false,
  className = "",
  children,
  ...rest
}) {
  const classes = [
    "mui-background",
    `mui-background--${pattern}`,
    `mui-background--${intensity}`,
    fixed && "mui-background--fixed",
    className
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsx4("div", { className: classes, ...rest, children });
}

// src/components/FormGroup/FormGroup.tsx
import { createContext, useContext, useId } from "react";
import { jsx as jsx5, jsxs as jsxs3 } from "react/jsx-runtime";
var FormGroupContext = createContext(null);
function useFormGroupField(invalid, describedBy) {
  const group = useContext(FormGroupContext);
  return {
    invalid: invalid || Boolean(group?.invalid),
    describedBy: [describedBy, group?.messageId].filter(Boolean).join(" ") || void 0
  };
}
function FormGroup({ hint, error, className = "", children, ...rest }) {
  const id = useId();
  const message = error ?? hint;
  const hasError = error != null;
  const messageId = message != null ? `${id}-message` : void 0;
  const classes = ["mui-form-group", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsx5(FormGroupContext.Provider, { value: { messageId, invalid: hasError }, children: /* @__PURE__ */ jsxs3("div", { className: classes, ...rest, children: [
    children,
    message != null && /* @__PURE__ */ jsx5(
      "div",
      {
        id: messageId,
        className: [
          "mui-form-group__message",
          hasError && "mui-form-group__message--error"
        ].filter(Boolean).join(" "),
        children: message
      }
    )
  ] }) });
}

// src/components/Input/Input.tsx
import { jsx as jsx6 } from "react/jsx-runtime";
function Input({
  type = "text",
  size = "medium",
  invalid: invalidProp = false,
  className = "",
  "aria-describedby": describedByProp,
  ...rest
}) {
  const { invalid, describedBy } = useFormGroupField(invalidProp, describedByProp);
  const classes = ["mui-input", `mui-input--${size}`, invalid && "mui-input--invalid", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsx6(
    "input",
    {
      type,
      className: classes,
      "aria-invalid": invalid || void 0,
      "aria-describedby": describedBy,
      ...rest
    }
  );
}

// src/components/Textarea/Textarea.tsx
import { jsx as jsx7 } from "react/jsx-runtime";
function Textarea({
  rows = 3,
  size = "medium",
  invalid: invalidProp = false,
  className = "",
  "aria-describedby": describedByProp,
  ...rest
}) {
  const { invalid, describedBy } = useFormGroupField(invalidProp, describedByProp);
  const classes = [
    "mui-textarea",
    `mui-textarea--${size}`,
    invalid && "mui-textarea--invalid",
    className
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsx7(
    "textarea",
    {
      rows,
      className: classes,
      "aria-invalid": invalid || void 0,
      "aria-describedby": describedBy,
      ...rest
    }
  );
}

// src/components/Label/Label.tsx
import { jsx as jsx8 } from "react/jsx-runtime";
function Label({
  required = false,
  className = "",
  children,
  ...rest
}) {
  const classes = ["mui-label", required && "mui-label--required", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsx8("label", { className: classes, ...rest, children });
}

// src/components/ThemeToggle/ThemeToggle.tsx
import { useCallback, useEffect, useState } from "react";

// src/components/ThemeToggle/theme.ts
var MANHART_THEMES = [
  { name: "dark", label: "Dark" },
  { name: "orange", label: "Orange" },
  { name: "metal", label: "Metal" },
  { name: "nvg", label: "NVG" },
  { name: "light", label: "Light" }
];
var DEFAULT_THEME = "dark";
var THEME_STORAGE_KEY = "manhart-theme";
var pendingExit;
function exitDuration(root) {
  if (typeof getComputedStyle !== "function") return 0;
  if (typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches) return 0;
  const value = getComputedStyle(root).getPropertyValue("--theme-exit-duration").trim();
  const ms = parseFloat(value);
  if (!ms) return 0;
  return value.endsWith("ms") ? ms : ms * 1e3;
}
function applyTheme(name, options = {}) {
  if (typeof document === "undefined") return name;
  const { storageKey = THEME_STORAGE_KEY, persist = true, transition = true, glitch: glitch2 = false } = options;
  const root = document.documentElement;
  if (persist) {
    try {
      localStorage.setItem(storageKey, name);
    } catch {
    }
  }
  if (pendingExit !== void 0) {
    window.clearTimeout(pendingExit);
    pendingExit = void 0;
    root.removeAttribute("data-theme-exit");
  } else if (glitch2 && root.getAttribute("data-theme") !== name) {
    void glitchPage(() => swap(root, name, transition), { strength: glitch2 === true ? "full" : glitch2 });
    return name;
  } else if (transition && root.getAttribute("data-theme") !== name) {
    const exit = exitDuration(root);
    if (exit > 0) {
      root.setAttribute("data-theme-exit", "");
      pendingExit = window.setTimeout(() => {
        pendingExit = void 0;
        root.removeAttribute("data-theme-exit");
        swap(root, name, transition);
      }, exit);
      return name;
    }
  }
  swap(root, name, transition);
  return name;
}
function swap(root, name, transition) {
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
import { jsx as jsx9 } from "react/jsx-runtime";
function ThemeToggle({
  themes = MANHART_THEMES,
  defaultTheme = DEFAULT_THEME,
  storageKey = THEME_STORAGE_KEY,
  onThemeChange,
  renderLabel,
  icons,
  glitch: glitch2 = false,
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
  useEffect(() => {
    const root = document.documentElement;
    const observer = new MutationObserver(() => {
      const current = root.getAttribute("data-theme");
      if (current && themes.some((t) => t.name === current)) setTheme(current);
    });
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, [themes]);
  const cycle = useCallback(() => {
    const index = themes.findIndex((t) => t.name === theme);
    const next = themes[(index + 1) % themes.length];
    setTheme(next.name);
    applyTheme(next.name, { storageKey, glitch: typeof glitch2 === "function" ? glitch2(next.name, theme) : glitch2 });
    onThemeChange?.(next.name);
  }, [theme, themes, storageKey, glitch2, onThemeChange]);
  const active = themes.find((t) => t.name === theme) ?? themes[0];
  const classes = ["mui-theme-toggle", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsx9(
    "button",
    {
      type: "button",
      className: classes,
      onClick: cycle,
      "aria-label": `Theme: ${active.label}. Activate to switch theme.`,
      ...rest,
      children: renderLabel ? renderLabel(active) : icons && icons[active.name] != null ? /* @__PURE__ */ jsx9("span", { className: "mui-theme-toggle__icon", children: icons[active.name] }) : /* @__PURE__ */ jsx9("span", { className: "mui-theme-toggle__label", children: active.label })
    }
  );
}

// src/components/icons/a11y.ts
function iconA11y(props) {
  return props["aria-label"] != null || props["aria-labelledby"] != null ? { role: "img" } : { "aria-hidden": true };
}

// src/components/icons/ArrowIcon.tsx
import { jsx as jsx10, jsxs as jsxs4 } from "react/jsx-runtime";
function ArrowIcon({ size = "1em", ...props }) {
  return /* @__PURE__ */ jsxs4(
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
      ...iconA11y(props),
      ...props,
      children: [
        /* @__PURE__ */ jsx10("path", { d: "M5 12h14" }),
        /* @__PURE__ */ jsx10("path", { d: "M12 5l-7 7 7 7" })
      ]
    }
  );
}

// src/components/icons/ChevronIcon.tsx
import { jsx as jsx11 } from "react/jsx-runtime";
function ChevronIcon({ size = "1em", ...props }) {
  return /* @__PURE__ */ jsx11(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 27 27",
      width: size,
      height: size,
      fill: "currentColor",
      ...iconA11y(props),
      ...props,
      children: /* @__PURE__ */ jsx11("path", { d: "M7.43934 12.9393C6.85355 13.5251 6.85355 14.4749 7.43934 15.0607L16.9853 24.6066C17.5711 25.1924 18.5208 25.1924 19.1066 24.6066C19.6924 24.0208 19.6924 23.0711 19.1066 22.4853L10.6213 14L19.1066 5.51472C19.6924 4.92893 19.6924 3.97918 19.1066 3.3934C18.5208 2.80761 17.5711 2.80761 16.9853 3.3934L7.43934 12.9393Z" })
    }
  );
}

// src/components/icons/MenuIcon.tsx
import { jsx as jsx12, jsxs as jsxs5 } from "react/jsx-runtime";
function MenuIcon({ size = "1em", ...props }) {
  return /* @__PURE__ */ jsxs5(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 27 27",
      width: size,
      height: size,
      fill: "currentColor",
      ...iconA11y(props),
      ...props,
      children: [
        /* @__PURE__ */ jsx12("path", { d: "M23 5H5V8H23V5Z" }),
        /* @__PURE__ */ jsx12("path", { d: "M23 17H5V20H23V17Z" }),
        /* @__PURE__ */ jsx12("path", { d: "M23 11H5V14H23V11Z" })
      ]
    }
  );
}

// src/components/icons/CloseIcon.tsx
import { jsx as jsx13, jsxs as jsxs6 } from "react/jsx-runtime";
function CloseIcon({ size = "1em", ...props }) {
  return /* @__PURE__ */ jsxs6(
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
      ...iconA11y(props),
      ...props,
      children: [
        /* @__PURE__ */ jsx13("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
        /* @__PURE__ */ jsx13("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
      ]
    }
  );
}

// src/components/icons/GithubIcon.tsx
import { jsx as jsx14 } from "react/jsx-runtime";
function GithubIcon({ size = "1em", ...props }) {
  return /* @__PURE__ */ jsx14(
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
      ...iconA11y(props),
      ...props,
      children: /* @__PURE__ */ jsx14("path", { d: "M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" })
    }
  );
}

// src/components/icons/GlobeIcon.tsx
import { jsx as jsx15, jsxs as jsxs7 } from "react/jsx-runtime";
function GlobeIcon({ size = "1em", ...props }) {
  return /* @__PURE__ */ jsxs7(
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
      ...iconA11y(props),
      ...props,
      children: [
        /* @__PURE__ */ jsx15("circle", { cx: "12", cy: "12", r: "10" }),
        /* @__PURE__ */ jsx15("path", { d: "M2 12h20" }),
        /* @__PURE__ */ jsx15("path", { d: "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" })
      ]
    }
  );
}

// src/components/icons/SearchIcon.tsx
import { jsx as jsx16, jsxs as jsxs8 } from "react/jsx-runtime";
function SearchIcon({ size = "1em", ...props }) {
  return /* @__PURE__ */ jsxs8(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 40 40",
      width: size,
      height: size,
      fill: "none",
      ...iconA11y(props),
      ...props,
      children: [
        /* @__PURE__ */ jsx16("circle", { cx: "16.5", cy: "15.5", r: "12", stroke: "currentColor", strokeWidth: "3" }),
        /* @__PURE__ */ jsx16(
          "path",
          {
            d: "M36.6465 37.3536C37.2322 37.9393 38.182 37.9393 38.7678 37.3536C39.3536 36.7678 39.3536 35.818 38.7678 35.2322L37.7071 36.2929L36.6465 37.3536ZM25.4142 24L24.3536 25.0607L36.6465 37.3536L37.7071 36.2929L38.7678 35.2322L26.4749 22.9393L25.4142 24Z",
            fill: "currentColor"
          }
        )
      ]
    }
  );
}

// src/components/icons/CheckIcon.tsx
import { jsx as jsx17 } from "react/jsx-runtime";
function CheckIcon({ size = "1em", ...props }) {
  return /* @__PURE__ */ jsx17(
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
      ...iconA11y(props),
      ...props,
      children: /* @__PURE__ */ jsx17("path", { d: "M20 6 9 17l-5-5" })
    }
  );
}

// src/components/icons/CopyIcon.tsx
import { jsx as jsx18, jsxs as jsxs9 } from "react/jsx-runtime";
function CopyIcon({ size = "1em", ...props }) {
  return /* @__PURE__ */ jsxs9(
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
      ...iconA11y(props),
      ...props,
      children: [
        /* @__PURE__ */ jsx18("rect", { x: "9", y: "9", width: "12", height: "12", rx: "2" }),
        /* @__PURE__ */ jsx18("path", { d: "M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" })
      ]
    }
  );
}

// src/components/icons/CalendarIcon.tsx
import { jsx as jsx19, jsxs as jsxs10 } from "react/jsx-runtime";
function CalendarIcon({ size = "1em", ...props }) {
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
      ...iconA11y(props),
      ...props,
      children: [
        /* @__PURE__ */ jsx19("rect", { x: "3", y: "5", width: "18", height: "16", rx: "2" }),
        /* @__PURE__ */ jsx19("path", { d: "M3 10h18M8 3v4M16 3v4" })
      ]
    }
  );
}

// src/components/icons/ClockIcon.tsx
import { jsx as jsx20, jsxs as jsxs11 } from "react/jsx-runtime";
function ClockIcon({ size = "1em", ...props }) {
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
      ...iconA11y(props),
      ...props,
      children: [
        /* @__PURE__ */ jsx20("circle", { cx: "12", cy: "12", r: "9" }),
        /* @__PURE__ */ jsx20("path", { d: "M12 7v5l3 2" })
      ]
    }
  );
}

// src/components/icons/ReactIcon.tsx
import { jsx as jsx21 } from "react/jsx-runtime";
function ReactIcon({ size = "1em", ...props }) {
  return /* @__PURE__ */ jsx21(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      width: size,
      height: size,
      fill: "currentColor",
      ...iconA11y(props),
      ...props,
      children: /* @__PURE__ */ jsx21("path", { d: "M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z" })
    }
  );
}

// src/components/icons/TypeScriptIcon.tsx
import { jsx as jsx22 } from "react/jsx-runtime";
function TypeScriptIcon({ size = "1em", ...props }) {
  return /* @__PURE__ */ jsx22(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      width: size,
      height: size,
      fill: "currentColor",
      ...iconA11y(props),
      ...props,
      children: /* @__PURE__ */ jsx22("path", { d: "M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" })
    }
  );
}

// src/components/icons/SupabaseIcon.tsx
import { jsx as jsx23 } from "react/jsx-runtime";
function SupabaseIcon({ size = "1em", ...props }) {
  return /* @__PURE__ */ jsx23(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      width: size,
      height: size,
      fill: "currentColor",
      ...iconA11y(props),
      ...props,
      children: /* @__PURE__ */ jsx23("path", { d: "M11.9 1.036c-.015-.986-1.26-1.41-1.874-.637L.764 12.05C-.33 13.427.65 15.455 2.409 15.455h9.579l.113 7.51c.014.985 1.259 1.408 1.873.636l9.262-11.653c1.093-1.375.113-3.403-1.645-3.403h-9.642z" })
    }
  );
}

// src/components/icons/AstroIcon.tsx
import { jsx as jsx24 } from "react/jsx-runtime";
function AstroIcon({ size = "1em", ...props }) {
  return /* @__PURE__ */ jsx24(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      width: size,
      height: size,
      fill: "currentColor",
      ...iconA11y(props),
      ...props,
      children: /* @__PURE__ */ jsx24("path", { d: "M8.358 20.162c-1.186-1.07-1.532-3.316-1.038-4.944.856 1.026 2.043 1.352 3.272 1.535 1.897.283 3.76.177 5.522-.678.202-.098.388-.229.608-.36.166.473.209.95.151 1.437-.14 1.185-.738 2.1-1.688 2.794-.38.277-.782.525-1.175.787-1.205.804-1.531 1.747-1.078 3.119l.044.148a3.158 3.158 0 0 1-1.407-1.188 3.31 3.31 0 0 1-.544-1.815c-.004-.32-.004-.642-.048-.958-.106-.769-.472-1.113-1.161-1.133-.707-.02-1.267.411-1.415 1.09-.012.053-.028.104-.045.165h.002zm-5.961-4.445s3.24-1.575 6.49-1.575l2.451-7.565c.092-.366.36-.614.662-.614.302 0 .57.248.662.614l2.45 7.565c3.85 0 6.491 1.575 6.491 1.575L16.088.727C15.93.285 15.663 0 15.303 0H8.697c-.36 0-.615.285-.784.727l-5.516 14.99z" })
    }
  );
}

// src/components/icons/SassIcon.tsx
import { jsx as jsx25 } from "react/jsx-runtime";
function SassIcon({ size = "1em", ...props }) {
  return /* @__PURE__ */ jsx25(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      width: size,
      height: size,
      fill: "currentColor",
      ...iconA11y(props),
      ...props,
      children: /* @__PURE__ */ jsx25("path", { d: "M12 0c6.627 0 12 5.373 12 12s-5.373 12-12 12S0 18.627 0 12 5.373 0 12 0zM9.615 15.998c.175.645.156 1.248-.024 1.792l-.065.18c-.024.061-.052.12-.078.176-.14.29-.326.56-.555.81-.698.759-1.672 1.047-2.09.805-.45-.262-.226-1.335.584-2.19.871-.918 2.12-1.509 2.12-1.509v-.003l.108-.061zm9.911-10.861c-.542-2.133-4.077-2.834-7.422-1.645-1.989.707-4.144 1.818-5.693 3.267C4.568 8.48 4.275 9.98 4.396 10.607c.427 2.211 3.457 3.657 4.703 4.73v.006c-.367.18-3.056 1.529-3.686 2.925-.675 1.47.105 2.521.615 2.655 1.575.436 3.195-.36 4.065-1.649.84-1.261.766-2.881.404-3.676.496-.135 1.08-.195 1.83-.104 2.101.24 2.521 1.56 2.43 2.1-.09.539-.523.854-.674.944-.15.091-.195.12-.181.181.015.09.091.09.21.075.165-.03 1.096-.45 1.141-1.471.045-1.29-1.186-2.729-3.375-2.7-.9.016-1.471.091-1.875.256-.03-.045-.061-.075-.105-.105-1.35-1.455-3.855-2.475-3.75-4.41.03-.705.285-2.564 4.8-4.814 3.705-1.846 6.661-1.335 7.171-.21.733 1.604-1.576 4.59-5.431 5.024-1.47.165-2.235-.404-2.431-.615-.209-.225-.239-.24-.314-.194-.12.06-.045.255 0 .375.12.3.585.825 1.396 1.095.704.225 2.43.359 4.5-.45 2.324-.899 4.139-3.405 3.614-5.505l.073.067z" })
    }
  );
}

// src/components/icons/NodeIcon.tsx
import { jsx as jsx26 } from "react/jsx-runtime";
function NodeIcon({ size = "1em", ...props }) {
  return /* @__PURE__ */ jsx26(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      width: size,
      height: size,
      fill: "currentColor",
      ...iconA11y(props),
      ...props,
      children: /* @__PURE__ */ jsx26("path", { d: "M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.273-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z" })
    }
  );
}

// src/components/icons/SwiftIcon.tsx
import { jsx as jsx27 } from "react/jsx-runtime";
function SwiftIcon({ size = "1em", ...props }) {
  return /* @__PURE__ */ jsx27(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      width: size,
      height: size,
      fill: "currentColor",
      ...iconA11y(props),
      ...props,
      children: /* @__PURE__ */ jsx27("path", { d: "M7.508 0c-.287 0-.573 0-.86.002-.241.002-.483.003-.724.01-.132.003-.263.009-.395.015A9.154 9.154 0 0 0 4.348.15 5.492 5.492 0 0 0 2.85.645 5.04 5.04 0 0 0 .645 2.848c-.245.48-.4.972-.495 1.5-.093.52-.122 1.05-.136 1.576a35.2 35.2 0 0 0-.012.724C0 6.935 0 7.221 0 7.508v8.984c0 .287 0 .575.002.862.002.24.005.481.012.722.014.526.043 1.057.136 1.576.095.528.25 1.02.495 1.5a5.03 5.03 0 0 0 2.205 2.203c.48.244.97.4 1.498.495.52.093 1.05.124 1.576.138.241.007.483.009.724.01.287.002.573.002.86.002h8.984c.287 0 .573 0 .86-.002.241-.001.483-.003.724-.01a10.523 10.523 0 0 0 1.578-.138 5.322 5.322 0 0 0 1.498-.495 5.035 5.035 0 0 0 2.203-2.203c.245-.48.4-.972.495-1.5.093-.52.124-1.05.138-1.576.007-.241.009-.481.01-.722.002-.287.002-.575.002-.862V7.508c0-.287 0-.573-.002-.86a33.662 33.662 0 0 0-.01-.724 10.5 10.5 0 0 0-.138-1.576 5.328 5.328 0 0 0-.495-1.5A5.039 5.039 0 0 0 21.152.645 5.32 5.32 0 0 0 19.654.15a10.493 10.493 0 0 0-1.578-.138 34.98 34.98 0 0 0-.722-.01C17.067 0 16.779 0 16.492 0H7.508zm6.035 3.41c4.114 2.47 6.545 7.162 5.549 11.131-.024.093-.05.181-.076.272l.002.001c2.062 2.538 1.5 5.258 1.236 4.745-1.072-2.086-3.066-1.568-4.088-1.043a6.803 6.803 0 0 1-.281.158l-.02.012-.002.002c-2.115 1.123-4.957 1.205-7.812-.022a12.568 12.568 0 0 1-5.64-4.838c.649.48 1.35.902 2.097 1.252 3.019 1.414 6.051 1.311 8.197-.002C9.651 12.73 7.101 9.67 5.146 7.191a10.628 10.628 0 0 1-1.005-1.384c2.34 2.142 6.038 4.83 7.365 5.576C8.69 8.408 6.208 4.743 6.324 4.86c4.436 4.47 8.528 6.996 8.528 6.996.154.085.27.154.36.213.085-.215.16-.437.224-.668.708-2.588-.09-5.548-1.893-7.992z" })
    }
  );
}

// src/components/icons/BlueskyIcon.tsx
import { jsx as jsx28 } from "react/jsx-runtime";
function BlueskyIcon({ size = "1em", ...props }) {
  return /* @__PURE__ */ jsx28(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 16 17",
      width: size,
      height: size,
      fill: "currentColor",
      ...iconA11y(props),
      ...props,
      children: /* @__PURE__ */ jsx28("path", { d: "M7.75 7.735c-.693-1.348-2.58-3.86-4.334-5.097-1.68-1.187-2.32-.981-2.74-.79C.188 2.065.1 2.812.1 3.251s.241 3.602.398 4.13c.52 1.744 2.367 2.333 4.07 2.145-2.495.37-4.71 1.278-1.805 4.512 3.196 3.309 4.38-.71 4.987-2.746.608 2.036 1.307 5.91 4.93 2.746 2.72-2.746.747-4.143-1.747-4.512 1.702.189 3.55-.4 4.07-2.145.156-.528.397-3.691.397-4.13s-.088-1.186-.575-1.406c-.42-.19-1.06-.395-2.741.79-1.755 1.24-3.64 3.752-4.334 5.099" })
    }
  );
}

// src/components/icons/DiscordIcon.tsx
import { jsx as jsx29 } from "react/jsx-runtime";
function DiscordIcon({ size = "1em", ...props }) {
  return /* @__PURE__ */ jsx29(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 19",
      width: size,
      height: size,
      fill: "currentColor",
      ...iconA11y(props),
      ...props,
      children: /* @__PURE__ */ jsx29("path", { d: "M16.224 3.768a14.5 14.5 0 0 0-3.67-1.153c-.158.286-.343.67-.47.976a13.5 13.5 0 0 0-4.067 0c-.128-.306-.317-.69-.476-.976A14.4 14.4 0 0 0 3.868 3.77C1.546 7.28.916 10.703 1.231 14.077a14.7 14.7 0 0 0 4.5 2.306q.545-.748.965-1.587a9.5 9.5 0 0 1-1.518-.74q.191-.14.372-.293c2.927 1.369 6.107 1.369 8.999 0q.183.152.372.294-.723.437-1.52.74.418.838.963 1.588a14.6 14.6 0 0 0 4.504-2.308c.37-3.911-.63-7.302-2.644-10.309m-9.13 8.234c-.878 0-1.599-.82-1.599-1.82 0-.998.705-1.82 1.6-1.82.894 0 1.614.82 1.599 1.82.001 1-.705 1.82-1.6 1.82m5.91 0c-.878 0-1.599-.82-1.599-1.82 0-.998.705-1.82 1.6-1.82.893 0 1.614.82 1.599 1.82 0 1-.706 1.82-1.6 1.82" })
    }
  );
}

// src/components/icons/XIcon.tsx
import { jsx as jsx30 } from "react/jsx-runtime";
function XIcon({ size = "1em", ...props }) {
  return /* @__PURE__ */ jsx30(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 19 19",
      width: size,
      height: size,
      fill: "currentColor",
      fillRule: "evenodd",
      clipRule: "evenodd",
      ...iconA11y(props),
      ...props,
      children: /* @__PURE__ */ jsx30("path", { d: "M1.893 1.98c.052.072 1.245 1.769 2.653 3.77l2.892 4.114c.183.261.333.48.333.486s-.068.089-.152.183l-.522.593-.765.867-3.597 4.087c-.375.426-.734.834-.798.905a1 1 0 0 0-.118.148c0 .01.236.017.664.017h.663l.729-.83c.4-.457.796-.906.879-.999a692 692 0 0 0 1.794-2.038c.034-.037.301-.34.594-.675l.551-.624.345-.392a7 7 0 0 1 .34-.374c.006 0 .93 1.306 2.052 2.903l2.084 2.965.045.063h2.275c1.87 0 2.273-.003 2.266-.021-.008-.02-1.098-1.572-3.894-5.547-2.013-2.862-2.28-3.246-2.273-3.266.008-.019.282-.332 2.085-2.38l2-2.274 1.567-1.782c.022-.028-.016-.03-.65-.03h-.674l-.3.342a871 871 0 0 1-1.782 2.025c-.067.075-.405.458-.75.852a100 100 0 0 1-.803.91c-.148.172-.299.344-.99 1.127-.304.343-.32.358-.345.327-.015-.019-.904-1.282-1.976-2.808L6.365 1.85H1.8zm1.782.91 8.078 11.294c.772 1.08 1.413 1.973 1.425 1.984.016.017.241.02 1.05.017l1.03-.004-2.694-3.766L7.796 5.75 5.722 2.852l-1.039-.004-1.039-.004z" })
    }
  );
}

// src/components/icons/LockIcon.tsx
import { jsx as jsx31, jsxs as jsxs12 } from "react/jsx-runtime";
function LockIcon({ size = "1em", ...props }) {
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
      ...iconA11y(props),
      ...props,
      children: [
        /* @__PURE__ */ jsx31("rect", { x: "3", y: "11", width: "18", height: "11", rx: "2", ry: "2" }),
        /* @__PURE__ */ jsx31("path", { d: "M7 11V7a5 5 0 0 1 10 0v4" })
      ]
    }
  );
}

// src/components/icons/SunIcon.tsx
import { jsx as jsx32, jsxs as jsxs13 } from "react/jsx-runtime";
function SunIcon({ size = "1em", ...props }) {
  return /* @__PURE__ */ jsxs13(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 109 109",
      width: size,
      height: size,
      fill: "none",
      ...iconA11y(props),
      ...props,
      children: [
        /* @__PURE__ */ jsx32("circle", { cx: "54", cy: "54", r: "24.5", stroke: "currentColor", strokeWidth: "7" }),
        /* @__PURE__ */ jsx32("rect", { x: "52", y: "7", width: "5", height: "15", fill: "currentColor" }),
        /* @__PURE__ */ jsx32("rect", { x: "52", y: "7", width: "5", height: "15", fill: "currentColor" }),
        /* @__PURE__ */ jsx32("rect", { x: "20.4286", y: "19.9088", width: "5.59524", height: "14.5476", transform: "rotate(-45 20.4286 19.9088)", fill: "currentColor" }),
        /* @__PURE__ */ jsx32("rect", { x: "20.4286", y: "19.9088", width: "5.59524", height: "14.5476", transform: "rotate(-45 20.4286 19.9088)", fill: "currentColor" }),
        /* @__PURE__ */ jsx32("rect", { x: "20.4286", y: "19.9088", width: "5.59524", height: "14.5476", transform: "rotate(-45 20.4286 19.9088)", fill: "currentColor" }),
        /* @__PURE__ */ jsx32("rect", { width: "5.59524", height: "14.5476", transform: "matrix(0.707107 0.707107 0.707107 -0.707107 20.4286 88.9058)", fill: "currentColor" }),
        /* @__PURE__ */ jsx32("rect", { width: "5.59524", height: "14.5476", transform: "matrix(-0.707107 -0.707107 -0.707107 0.707107 88.386 19.9088)", fill: "currentColor" }),
        /* @__PURE__ */ jsx32("rect", { x: "88.0815", y: "88.9058", width: "5.59524", height: "14.5476", transform: "rotate(135 88.0815 88.9058)", fill: "currentColor" }),
        /* @__PURE__ */ jsx32("rect", { x: "7", y: "57", width: "5", height: "15", transform: "rotate(-90 7 57)", fill: "currentColor" }),
        /* @__PURE__ */ jsx32("rect", { x: "86", y: "57", width: "5", height: "15", transform: "rotate(-90 86 57)", fill: "currentColor" }),
        /* @__PURE__ */ jsx32("rect", { x: "52", y: "86", width: "5", height: "15", fill: "currentColor" })
      ]
    }
  );
}

// src/components/icons/MoonIcon.tsx
import { jsx as jsx33 } from "react/jsx-runtime";
function MoonIcon({ size = "1em", ...props }) {
  return /* @__PURE__ */ jsx33(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 109 109",
      width: size,
      height: size,
      fill: "none",
      ...iconA11y(props),
      ...props,
      children: /* @__PURE__ */ jsx33("path", { d: "M54.5125 92.5562C33.0625 92.5562 16 75.7125 16 54.5375C16 53.575 16 52.1313 16 51.1688C16 50.2063 16.4875 49.2438 17.4625 48.2812C18.925 47.3187 20.3875 47.3187 21.85 48.2812C22.3375 48.7625 22.3375 48.7625 22.825 49.2438C26.2375 54.0563 32.0875 56.9438 37.9375 56.9438C48.175 56.9438 56.4625 48.7625 56.4625 38.6562C56.4625 32.8812 53.5375 27.1062 48.6625 23.7375C47.2 22.775 46.7125 21.3313 47.2 19.8875C47.6875 18.4438 48.6625 17.4813 50.125 17C51.5875 17 52.5625 17 54.025 17C75.475 17 92.5375 33.8438 92.5375 55.0188C92.5375 76.1938 75.9625 92.5562 54.5125 92.5562ZM23.8 59.35C26.2375 73.7875 39.4 84.8563 54.5125 84.8563C71.575 84.8563 85.7125 70.9 85.7125 54.0563C85.7125 38.6563 74.5 26.1437 59.3875 23.7375C62.3125 28.0687 63.775 32.8813 63.775 37.6938C63.775 51.65 52.075 63.2 37.9375 63.2C33.0625 63.6813 28.1875 62.2375 23.8 59.35Z", fill: "currentColor" })
    }
  );
}

// src/components/icons/MetalIcon.tsx
import { jsx as jsx34, jsxs as jsxs14 } from "react/jsx-runtime";
function MetalIcon({ size = "1em", ...props }) {
  return /* @__PURE__ */ jsxs14(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 64 64",
      width: size,
      height: size,
      fill: "none",
      ...iconA11y(props),
      ...props,
      children: [
        /* @__PURE__ */ jsx34("g", { clipPath: "url(#metalicon-clip0_48_2)", children: /* @__PURE__ */ jsx34("path", { d: "M22.0688 12.0516L22.1975 18.3018C25.5987 16.5591 29.3052 16.966 31.994 19.6053C34.628 17.095 38.0751 16.4685 41.7876 18.2931L41.9582 5.58788C42.0031 2.23666 45.5879 -0.0157861 48.9142 -0.000101713C52.6167 0.0173253 55.9322 2.47193 55.9381 6.00613L56 42.6221C56.02 54.4873 45.4921 63.8979 32.2105 63.999C18.7613 64.1018 7.99202 54.6172 8 42.6343L8.02095 12.7103C8.02394 9.11251 10.6799 6.36687 14.7056 6.16385C18.2954 5.98261 21.9909 8.31522 22.0688 12.0516ZM53.1405 25.5907L53.1645 6.3965C53.1675 4.10397 51.3207 2.45711 48.9182 2.45798C46.5028 2.45798 44.667 4.10136 44.67 6.39824L44.6949 24.5973C47.8068 24.5198 50.4038 24.5581 53.1405 25.5915V25.5907ZM43.6144 34.4706C44.1322 34.4706 44.8725 35.6557 44.66 36.0495C44.4824 36.3771 43.6792 36.9627 43.2602 36.9618C35.2984 36.9583 29.7322 42.9663 30.6571 49.7663C30.7149 50.1898 30.4116 51.1344 30.1283 51.4193C29.8449 51.7042 28.7734 51.719 28.4102 51.516C28.0471 51.3121 27.8216 50.5889 27.7777 50.1088C27.3127 44.9591 29.2852 40.5117 33.8747 37.2006L29.4239 36.3214C26.8658 37.2119 24.5062 37.0951 22.405 35.8874C20.3826 34.7259 19.3091 32.7506 19.3091 30.4284L19.3131 12.3365C19.3131 10.1085 17.3236 8.63152 15.0788 8.63326C12.8299 8.63501 10.8375 10.1032 10.8395 12.3409L10.8574 43.0473C10.8634 53.521 20.5792 61.6316 32.2155 61.5375C43.6603 61.4451 53.1396 53.3528 53.1356 43.0639L53.1306 30.4903C53.1306 28.7275 51.207 27.0876 49.1597 27.0903L26.6223 27.1234C25.5697 31.4252 29.2683 34.4793 33.7849 34.4767L43.6134 34.4697L43.6144 34.4706ZM26.1534 34.3251C24.2767 32.1023 22.8819 29.4996 23.8766 26.8829C24.7875 24.4867 27.7807 24.6339 30.1981 24.5686C31.4303 22.8564 29.6963 20.2806 27.5781 19.8397C25.4161 19.3901 22.411 20.319 22.2593 22.7091C22.0907 25.3728 22.1117 28.074 22.1306 30.8014C22.1446 32.7244 23.7888 34.468 26.1534 34.3251ZM41.8345 24.579C42.049 22.2786 41.3146 20.9655 39.7991 20.2031C38.3055 19.4511 36.2493 19.5958 34.9053 20.5333C33.6662 21.3986 33.0027 23.2615 33.6831 24.6043L41.8345 24.579Z", fill: "currentColor" }) }),
        /* @__PURE__ */ jsx34("defs", { children: /* @__PURE__ */ jsx34("clipPath", { id: "metalicon-clip0_48_2", children: /* @__PURE__ */ jsx34("rect", { width: "64", height: "64", fill: "currentColor" }) }) })
      ]
    }
  );
}

// src/components/icons/OrangeIcon.tsx
import { jsx as jsx35, jsxs as jsxs15 } from "react/jsx-runtime";
function OrangeIcon({ size = "1em", ...props }) {
  return /* @__PURE__ */ jsxs15(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 64 64",
      width: size,
      height: size,
      fill: "none",
      ...iconA11y(props),
      ...props,
      children: [
        /* @__PURE__ */ jsx35("circle", { cx: "32", cy: "32", r: "29", stroke: "currentColor", strokeWidth: "4" }),
        /* @__PURE__ */ jsx35("path", { d: "M33.0106 24.9796L32.537 26.1692C32.4107 26.4865 32.2639 26.7532 31.9448 26.891C31.461 27.0996 30.953 27.0212 30.6352 26.5472C30.5433 26.4106 30.4259 26.1894 30.3557 26.0086L29.5184 23.8746C29.3792 23.5194 29.2095 23.1958 29.092 22.8317C28.9299 22.3298 28.7168 21.8721 28.5177 21.3791L26.9222 17.4158L26.5622 16.5119L25.5756 14.072L25.1237 12.9911C24.8978 12.4513 24.9935 11.7446 25.3114 11.3957C26.1627 10.4614 27.0919 10.0455 28.233 9.5929C28.8572 9.34512 29.4762 9.24019 30.1297 9.11503C32.1554 8.72439 34.9226 9.36155 36.6126 10.5284C36.9585 10.7673 37.349 10.9924 37.6018 11.3084C38.2144 12.0733 38.0141 12.6169 37.7052 13.3527L37.2571 14.4158L36.7964 15.5612L36.1326 17.2211L34.9379 20.2261L33.8977 22.7836L33.5696 23.6079L33.0144 24.9796H33.0106Z", fill: "currentColor" }),
        /* @__PURE__ */ jsx35("path", { d: "M37.0658 52.1745C35.4109 53.4913 32.6863 54.1972 30.5647 53.9518C28.6026 53.7253 26.7487 53.0132 25.3335 51.6129C25.1372 51.4181 24.9498 50.8375 25.0122 50.5554C25.1691 49.8445 25.5222 49.1501 25.7989 48.4556L27.223 44.867L27.7381 43.6135L28.586 41.477L29.4402 39.3532L29.8584 38.3096C30.0943 37.7214 30.2868 37.1295 30.58 36.564C30.8427 36.0581 31.4011 35.8721 31.9264 36.0897C32.1075 36.1643 32.3382 36.2997 32.4173 36.4945L33.0407 38.0402L34.8703 42.599L35.7921 44.929L36.2129 45.9523L36.6311 46.9934L37.187 48.3911L37.7123 49.7155C37.8461 50.052 38.0527 50.4213 37.9877 50.8046C37.8729 51.4839 37.6332 51.7179 37.0646 52.172L37.0658 52.1745Z", fill: "currentColor" }),
        /* @__PURE__ */ jsx35("path", { d: "M23.7995 33.4812L21.4773 34.4082L20.1682 34.9432L17.9522 35.8345L15.6414 36.7551L14.7358 37.1203L13.3103 37.7217C12.75 37.9579 12.406 38.1214 11.8052 37.8839C11.2044 37.6464 10.8616 37.1267 10.5239 36.6045C9.33369 34.8258 8.77969 32.3652 9.08072 30.2673C9.2831 29.1054 9.57907 28.0532 10.1154 27.0254C10.2178 26.8287 10.3076 26.6091 10.4341 26.4431L10.959 25.7536C11.642 24.856 12.3617 24.8611 13.3027 25.2467L14.78 25.8519L15.5541 26.1533L17.039 26.7585L18.5897 27.3803L20.2466 28.052L21.8757 28.7044L23.2519 29.2446L25.87 30.2942C26.4961 30.5457 27.0868 30.847 26.9894 31.6144C26.9312 32.0703 26.6454 32.341 26.2128 32.5121L24.9493 33.0113L23.8008 33.4812H23.7995Z", fill: "currentColor" }),
        /* @__PURE__ */ jsx35("path", { d: "M47.4495 36.8119L45.1437 35.8689C44.7477 35.7073 44.3582 35.566 43.961 35.4057L42.0674 34.6421L40.4357 33.988L39.1746 33.4904L37.7782 32.9114C37.3077 32.7167 36.7789 32.6022 36.3577 32.2917C35.8859 31.9443 35.8847 31.1133 36.3312 30.7455C36.6588 30.477 37.0699 30.3421 37.4557 30.1894L39.4023 29.4207L41.478 28.5847L44.0128 27.5717L50.2399 25.08C50.9255 24.8064 51.6806 25.276 52.1043 25.8639C52.8481 26.8972 53.4527 28.0082 53.7082 29.2731C53.7867 29.66 53.8891 30.0379 53.9359 30.4286C54.0826 31.6656 53.9637 32.4711 53.7183 33.6622C53.4502 34.9654 52.504 37.0969 51.334 37.8439C50.465 38.073 50.6358 38.0615 49.801 37.7319L48.8473 37.3553L48.3489 37.1593L47.447 36.808L47.4495 36.8119Z", fill: "currentColor" }),
        /* @__PURE__ */ jsx35("path", { d: "M49.2098 44.924C48.1221 47.0482 46.7677 48.3683 44.5948 49.3485C43.9091 49.6571 43.2319 49.7981 42.5124 49.9452C40.7608 50.3045 40.4602 48.818 40.0063 47.7788L39.142 45.8017L38.3404 43.9596L37.3083 41.546L36.9836 40.7914L36.2762 39.1554L35.4191 37.1795L35.04 36.2729C34.9241 35.9956 35.0774 35.6038 35.2766 35.3627C35.4335 35.1722 35.8597 34.9371 36.1325 35.0155C36.5103 35.124 36.8375 35.2747 37.1779 35.4193L38.7448 36.086L39.8687 36.596L41.6034 37.3253L43.3779 38.0873L44.6793 38.6515L46.3053 39.3748L47.5016 39.8703L48.9177 40.4755C49.8363 40.8685 50.1622 41.7401 49.9256 42.6624C49.7289 43.4303 49.613 44.1392 49.211 44.924H49.2098Z", fill: "currentColor" }),
        /* @__PURE__ */ jsx35("path", { d: "M26.6901 27.9336L23.4564 26.5627L22.4916 26.1347L20.3966 25.2232L19.8026 24.9652L16.4204 23.5196L14.8229 22.8275L14.1575 22.5478C13.4355 22.2452 12.9295 21.6918 13.008 20.8587C13.1952 18.8693 14.0996 17.0993 15.4628 15.6489C15.6548 15.4451 15.8504 15.2836 16.069 15.0943C17.4166 13.926 19.0756 13.1761 20.8567 13.0085C21.7333 12.9265 22.2513 13.4485 22.5713 14.1888L23.5107 16.3675L24.0167 17.543L25.3534 20.6694L25.8895 21.8871L26.3037 22.8528L27.3518 25.3076L27.9314 26.6676C28.1523 27.1849 27.8082 27.6527 27.3494 27.9022C27.1465 28.0132 26.9436 28.0385 26.6925 27.9324L26.6901 27.9336Z", fill: "currentColor" }),
        /* @__PURE__ */ jsx35("path", { d: "M41.5308 25.7039L38.3792 27.0527L37.5976 27.4113L36.8511 27.6975C36.5781 27.8014 36.293 28.0127 35.9741 27.9994C35.7857 27.9922 35.4728 27.8581 35.3436 27.7265C34.6888 27.0599 35.1261 26.5576 35.3774 25.9647L36.2073 24.0133L38.1279 19.5503L38.8092 17.9757L39.6463 16.0352C40.0027 15.208 40.3083 14.4171 40.7178 13.6044C40.8543 13.3339 41.3592 13.0997 41.6262 13.0369C42.4235 12.8497 44.117 13.4197 44.8817 13.7493C45.3347 13.9437 46.2431 14.5125 46.6441 14.8433C47.2058 15.3058 47.6987 15.7925 48.1347 16.3709C48.3534 16.6607 48.6034 16.9287 48.7798 17.2379C49.4273 18.3766 49.8984 19.5648 49.995 20.8689C50.0397 21.4727 49.7836 22.0777 49.2642 22.3481C48.7073 22.638 48.1432 22.8384 47.5767 23.0872L46.6091 23.511L45.7683 23.8745L42.7714 25.1702L41.532 25.7063L41.5308 25.7039Z", fill: "currentColor" }),
        /* @__PURE__ */ jsx35("path", { d: "M22.0791 49.6374C21.6683 49.8955 21.2913 50.039 20.8093 49.9907C19.3449 49.8448 17.715 49.2033 16.5744 48.3086C15.3722 47.3656 14.7077 46.6276 13.9622 45.2999C13.4934 44.463 13.2228 43.467 13.0415 42.5144C12.899 41.7667 13.1116 40.9202 13.8631 40.5934L15.4193 39.9193L16.3364 39.5166L17.599 38.9751L20.1689 37.8669L23.97 36.2354L25.8307 35.4311C26.1835 35.278 26.523 35.0935 26.9205 35.0078C27.1609 34.956 27.5548 35.1718 27.7167 35.3467C27.8629 35.5035 28.0103 35.8314 27.9994 36.0364C27.9825 36.3849 27.7675 36.6864 27.649 36.9903C27.3567 37.7367 27.1186 38.2552 26.796 38.9968L25.8512 41.1698L25.27 42.5168L24.9076 43.3717L24.2213 44.9695L23.8117 45.9378L23.4951 46.6517L23.0481 47.6562L22.6844 48.569C22.5286 48.9597 22.3304 49.3263 22.0803 49.6362L22.0791 49.6374Z", fill: "currentColor" })
      ]
    }
  );
}

// src/components/icons/NvgIcon.tsx
import { jsx as jsx36, jsxs as jsxs16 } from "react/jsx-runtime";
function NvgIcon({ size = "1em", ...props }) {
  return /* @__PURE__ */ jsxs16(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      width: size,
      height: size,
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      ...iconA11y(props),
      ...props,
      children: [
        /* @__PURE__ */ jsx36("path", { d: "M9 9h6" }),
        /* @__PURE__ */ jsx36("path", { d: "M12 9V5.5" }),
        /* @__PURE__ */ jsx36("circle", { cx: "6.5", cy: "13", r: "4.5" }),
        /* @__PURE__ */ jsx36("circle", { cx: "17.5", cy: "13", r: "4.5" }),
        /* @__PURE__ */ jsx36("circle", { cx: "6.5", cy: "13", r: "1.75" }),
        /* @__PURE__ */ jsx36("circle", { cx: "17.5", cy: "13", r: "1.75" })
      ]
    }
  );
}

// src/components/icons/SentryIcon.tsx
import { jsx as jsx37 } from "react/jsx-runtime";
function SentryIcon({ size = "1em", ...props }) {
  return /* @__PURE__ */ jsx37(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 64 64",
      width: size,
      height: size,
      fill: "currentColor",
      ...iconA11y(props),
      ...props,
      children: /* @__PURE__ */ jsx37("path", { d: "M36.1377 10.4614C34.7497 8.05264 31.7566 7.28003 29.4576 8.73436C28.7636 9.14339 28.1997 9.77966 27.8093 10.4614L20.9556 22.7777C31.6265 28.3678 38.6536 39.4116 39.4344 51.8643H34.6195C33.8387 41.184 27.6791 31.7309 18.5265 27.0498L12.1933 38.5481C17.3553 40.9568 20.9556 46.0015 21.8232 51.8188H10.7619C10.3281 51.8188 9.98109 51.4098 10.0245 50.9099C10.0245 50.7735 10.0245 50.6826 10.1112 50.5917L13.191 45.138C12.15 44.229 10.9788 43.5473 9.67745 43.0474L6.64102 48.5011C5.3397 50.8644 6.07712 53.9094 8.33275 55.2728C8.33275 55.2728 8.33275 55.2728 8.37612 55.2728C9.11354 55.6819 9.89434 55.9091 10.7185 55.9091H25.8573C26.4212 48.5011 23.2546 41.3658 17.5288 37.0029L19.9145 32.6399C27.1586 37.8664 31.2361 46.7287 30.6288 55.9091H43.4685C44.0758 41.9567 37.5692 28.7314 26.3778 21.187L31.2361 12.4611C31.453 12.052 31.9301 11.9157 32.3205 12.1884C32.8844 12.5065 53.4454 50.1372 53.8358 50.5917C54.0526 51.0008 53.9225 51.5007 53.5321 51.7279C53.402 51.8188 53.2719 51.8188 53.1417 51.8188H48.1967C48.2401 53.2277 48.2401 54.5911 48.1967 56H53.1851C55.8311 56 58 53.7731 58 51.0008C58 51.0008 58 51.0008 58 50.9553C58 50.0918 57.7831 49.2283 57.3493 48.4557L36.1377 10.4614Z", fill: "currentColor" })
    }
  );
}

// src/components/icons/AndurilIcon.tsx
import { jsx as jsx38 } from "react/jsx-runtime";
function AndurilIcon({ size = "1em", ...props }) {
  return /* @__PURE__ */ jsx38(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 64 64",
      width: size,
      height: size,
      fill: "currentColor",
      ...iconA11y(props),
      ...props,
      children: /* @__PURE__ */ jsx38("path", { d: "M58.3013 38.788C57.6111 38.4547 56.9446 38.0739 56.2782 37.6931C54.0672 36.3942 52.0076 34.8535 50.1372 33.0993C49.4946 32.5042 48.8519 31.8854 48.2568 31.2189C42.8696 25.3656 39.6665 17.8329 39.1882 9.89221L39.1168 7.82143V7.63101C39.1201 7.58216 39.1133 7.53316 39.0968 7.48706C39.0803 7.44096 39.0545 7.39873 39.0211 7.36302C38.9876 7.3273 38.9471 7.29885 38.9022 7.27944C38.8572 7.26003 38.8088 7.25007 38.7598 7.25018H25.0498C25.0008 7.25007 24.9524 7.26003 24.9074 7.27944C24.8625 7.29885 24.822 7.3273 24.7885 7.36302C24.755 7.39873 24.7293 7.44096 24.7128 7.48706C24.6963 7.53316 24.6895 7.58216 24.6928 7.63101V7.82143L24.6214 9.89221C24.1439 17.7334 21.0129 25.1788 15.7432 31.0047C15.1481 31.6711 14.5055 32.3138 13.8628 32.9088C11.9952 34.6938 9.93566 36.2664 7.72186 37.5979C7.05973 37.9851 6.38497 38.3502 5.69868 38.6928C5.61353 38.7339 5.54817 38.8071 5.51693 38.8963C5.4857 38.9856 5.49114 39.0836 5.53206 39.1688C5.84149 39.8829 6.15092 40.5493 6.48415 41.1682C7.68547 43.4899 9.19906 45.6361 10.9827 47.5471C11.5064 48.1184 12.0776 48.6658 12.6489 49.2133C17.9249 54.0484 24.8178 56.7366 31.9743 56.7498C39.1307 56.763 46.0335 54.1003 51.3273 49.2847C51.9224 48.7373 52.4698 48.1898 52.9935 47.6424C54.7833 45.7398 56.3048 43.6016 57.5159 41.2872C57.8641 40.6278 58.1818 39.9527 58.4679 39.264C58.5089 39.1788 58.5143 39.0808 58.4831 38.9915C58.4518 38.9023 58.3865 38.8291 58.3013 38.788ZM17.0047 48.0946C17.0094 48.1629 16.9943 48.2311 16.9613 48.2911C16.9283 48.3511 16.8787 48.4003 16.8185 48.433C16.7583 48.4656 16.69 48.4802 16.6217 48.4751C16.5534 48.4699 16.4881 48.4453 16.4334 48.404C16.005 48.0867 15.5924 47.7534 15.1957 47.4043C14.5769 46.8807 14.0532 46.357 13.5534 45.8572C11.9543 44.1993 10.5853 42.3339 9.48321 40.3113C9.43845 40.2318 9.42584 40.1381 9.44798 40.0496C9.47011 39.9611 9.5253 39.8844 9.60222 39.8353C11.5819 38.6285 13.4463 37.2421 15.1719 35.6937C15.7908 35.1462 16.4096 34.5512 16.9809 33.9561C21.6325 29.1997 24.9207 23.2809 26.5017 16.8186C26.5017 16.7239 26.5393 16.6331 26.6063 16.5662C26.6732 16.4992 26.7641 16.4616 26.8587 16.4616C26.9534 16.4616 27.0443 16.4992 27.1112 16.5662C27.1782 16.6331 27.2158 16.7239 27.2158 16.8186C27.8639 20.1722 28.8775 23.4447 30.2386 26.5775C30.2619 26.6258 30.2739 26.6786 30.2739 26.7322C30.2739 26.7858 30.2619 26.8386 30.2386 26.8869C27.9245 31.7435 24.7469 36.139 20.8606 39.8591C20.2734 40.3817 19.7171 40.938 19.1945 41.5252C18.121 42.7802 17.4056 44.3014 17.1237 45.9286C17.0283 46.4548 16.9805 46.9886 16.9809 47.5233V48.0946H17.0047ZM40.1641 41.192C40.2049 41.2305 40.236 41.2781 40.2549 41.3308C40.2738 41.3836 40.2801 41.4401 40.2731 41.4957C40.2662 41.5513 40.2462 41.6045 40.2149 41.651C40.1835 41.6975 40.1417 41.7359 40.0927 41.7632C37.6689 43.1939 34.9097 43.9576 32.0952 43.9768H32.0238C29.1191 43.9751 26.2706 43.1765 23.7883 41.668C23.7435 41.6401 23.7054 41.6026 23.6768 41.5582C23.6483 41.5137 23.6299 41.4636 23.6231 41.4112C23.6162 41.3588 23.6211 41.3056 23.6373 41.2553C23.6536 41.2051 23.6807 41.1591 23.7169 41.1206C24.4309 40.4065 25.145 39.6448 25.7877 38.8832C28.0122 36.3447 29.9591 33.5759 31.5954 30.6238C31.6267 30.5695 31.6718 30.5243 31.7261 30.4929C31.7804 30.4615 31.842 30.4449 31.9048 30.4449C31.9675 30.4449 32.0292 30.4615 32.0835 30.4929C32.1378 30.5243 32.1829 30.5695 32.2142 30.6238C34.3556 34.509 37.0317 38.0744 40.1641 41.2158V41.192ZM21.0272 43.9054C21.0536 43.8661 21.0874 43.8323 21.1269 43.8062C21.1664 43.78 21.2107 43.762 21.2572 43.7532C21.3037 43.7443 21.3516 43.7448 21.3979 43.7546C21.4442 43.7644 21.4881 43.7833 21.5271 43.8102C24.6324 45.8905 28.2861 47.0007 32.0238 46.9997L32.8807 46.9759C33.6307 46.9428 34.3779 46.8633 35.1181 46.7379C37.7831 46.2951 40.3229 45.2888 42.5681 43.7864C42.6325 43.7434 42.7091 43.7225 42.7863 43.7268C42.8636 43.7311 42.9374 43.7604 42.9966 43.8102C44.5719 45.1553 46.2337 46.3956 47.9712 47.5233C48.0203 47.5559 48.0606 47.6001 48.0885 47.652C48.1163 47.7039 48.1309 47.7619 48.1309 47.8209C48.1309 47.8798 48.1163 47.9378 48.0885 47.9897C48.0606 48.0416 48.0203 48.0858 47.9712 48.1184C43.5005 51.6714 37.9722 53.6314 32.2618 53.6881H32.0476C30.8774 53.685 29.7086 53.6054 28.5487 53.4501C26.0188 53.1087 23.5552 52.3865 21.2415 51.3079C21.1842 51.2815 21.1349 51.2405 21.0986 51.1889C20.3386 50.1288 19.9258 48.8591 19.9173 47.5547C19.9088 46.2503 20.3049 44.9754 21.051 43.9054H21.0272ZM44.7817 41.5252L43.068 39.9781C39.0455 36.1528 35.7758 31.6075 33.4281 26.5775C32.9954 25.6569 32.5984 24.72 32.238 23.7688C30.623 19.5766 29.6597 15.1617 29.3818 10.6777C29.3749 10.627 29.3791 10.5754 29.394 10.5264C29.4088 10.4774 29.434 10.4322 29.4679 10.3938C29.5018 10.3555 29.5435 10.3248 29.5902 10.304C29.637 10.2831 29.6876 10.2726 29.7388 10.273H35.9274C35.9743 10.2698 36.0213 10.2759 36.0659 10.2909C36.1105 10.3059 36.1516 10.3296 36.187 10.3605C36.2224 10.3915 36.2513 10.4291 36.2721 10.4713C36.2929 10.5135 36.3052 10.5594 36.3082 10.6063L36.4986 12.6295C37.5667 20.7567 41.261 28.3124 47.0191 34.1466C47.5904 34.7416 48.2092 35.3129 48.8281 35.8603C50.5543 37.394 52.4188 38.7645 54.3978 39.9543C54.4747 40.0034 54.5299 40.0801 54.552 40.1686C54.5742 40.2571 54.5616 40.3508 54.5168 40.4303C53.4938 42.2747 52.2466 43.9856 50.8037 45.524C50.7486 45.587 50.6732 45.6287 50.5905 45.6417C50.5078 45.6548 50.4232 45.6384 50.3514 45.5954C48.3924 44.3847 46.5303 43.0239 44.7817 41.5252Z", fill: "currentColor" })
    }
  );
}

// src/components/icons/GarminIcon.tsx
import { jsx as jsx39, jsxs as jsxs17 } from "react/jsx-runtime";
function GarminIcon({ size = "1em", ...props }) {
  return /* @__PURE__ */ jsxs17(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 64 64",
      width: size,
      height: size,
      fill: "currentColor",
      ...iconA11y(props),
      ...props,
      children: [
        /* @__PURE__ */ jsx39("path", { d: "M42.8358 29.9672C42.0924 29.9672 41.4912 30.4573 41.4912 31.1738C41.4912 31.5175 41.4995 47.0748 41.4995 47.0748C41.4995 47.8203 41.0784 47.9894 40.5621 47.4537L24.6404 30.9391C24.1234 30.4034 23.3668 29.9672 22.348 29.9672H19.3536C18.4121 29.9672 18 30.4697 18 30.9784C18 31.4851 18 55.8964 18 56.4058C18 56.9131 18.4832 57.397 19.228 57.397H22.2272C22.9692 57.397 23.4897 56.9925 23.4897 56.3078C23.4897 55.964 23.5049 39.5564 23.5049 39.5564C23.5049 38.813 23.9253 38.6431 24.4402 39.1802L41.0418 56.4389C41.5692 56.967 42.2097 57.397 43.3494 57.397H45.6024C46.3472 57.397 46.9553 56.7889 46.9553 56.0448V31.3194C46.9553 30.5746 46.3472 29.9679 45.6024 29.9679L42.8358 29.9672Z", fill: "currentColor" }),
        /* @__PURE__ */ jsx39("path", { d: "M41.322 25.1121L23.3806 25.1114C22.7227 25.1114 22.1581 24.7842 21.8295 24.2148C21.501 23.6453 21.501 22.9937 21.8302 22.4242L30.8016 6.89459C31.1302 6.32581 31.6941 6 32.352 6C33.0091 6 33.5737 6.32581 33.9023 6.89459L42.8723 22.4249C43.2023 22.9944 43.2023 23.6467 42.873 24.2162C42.5444 24.7849 41.9798 25.1121 41.322 25.1121Z", fill: "currentColor" })
      ]
    }
  );
}

// src/components/icons/MarlinIcon.tsx
import { jsx as jsx40, jsxs as jsxs18 } from "react/jsx-runtime";
function MarlinIcon({ size = "1em", ...props }) {
  return /* @__PURE__ */ jsxs18(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 64 64",
      width: size,
      height: size,
      fill: "currentColor",
      ...iconA11y(props),
      ...props,
      children: [
        /* @__PURE__ */ jsx40("path", { d: "M21.6728 47.091C20.3709 48.3704 18.2908 47.5479 17.3324 46.6023C16.1365 45.4186 15.776 43.3466 17.1119 41.9993L31.7934 27.1957C32.9957 25.9823 32.4995 23.9889 31.6938 23.0411C30.888 22.0933 28.5916 21.3878 27.4721 22.5056L10.297 39.6616C7.17575 36.6227 9.75838 30.3855 12.1099 27.8757C14.8028 25.0026 17.519 22.3101 20.3645 19.6069C23.6236 16.5106 27.8389 15.3524 32.2535 15.8539L38.4323 16.5552C40.3831 16.7762 42.5862 16.3619 44.0005 14.9614L49.8803 9.14283C51.2013 7.83375 53.0248 7.59149 54.5133 8.7178C55.705 9.61885 56.7143 11.897 55.3339 13.3229L49.2824 19.5793C47.62 21.2985 46.8927 23.5894 47.1641 25.9716L47.8341 31.8582C48.2837 35.8131 47.5012 39.9783 44.7129 43.0725C41.6468 46.4748 38.4281 49.6752 35.044 52.7651C33.2204 54.4291 27.2113 56.5669 24.4399 53.834L41.2206 36.9606C42.4271 35.7472 42.1324 33.8197 41.2949 32.7019C40.4361 31.5564 38.3496 30.9317 37.0923 32.1217L31.91 37.0371L21.6749 47.091H21.6728Z", fill: "currentColor" }),
        /* @__PURE__ */ jsx40("path", { d: "M9.19269 55.9466C8.61508 55.7127 7.9978 54.1894 8.00001 53.5814L8.02866 45.39C8.02866 44.8577 8.39683 43.7932 8.63272 43.1429L20.8571 55.4833C20.5882 55.6659 19.9951 56 19.6777 56L9.19048 55.951L9.19269 55.9466Z", fill: "currentColor" })
      ]
    }
  );
}

// src/components/ThemeToggle/theme-icons.tsx
import { jsx as jsx41 } from "react/jsx-runtime";
var MANHART_THEME_ICONS = {
  light: /* @__PURE__ */ jsx41(SunIcon, { size: 18 }),
  dark: /* @__PURE__ */ jsx41(MoonIcon, { size: 18 }),
  metal: /* @__PURE__ */ jsx41(MetalIcon, { size: 18 }),
  orange: /* @__PURE__ */ jsx41(OrangeIcon, { size: 18 }),
  nvg: /* @__PURE__ */ jsx41(NvgIcon, { size: 18 })
};

// src/components/Modal/Modal.tsx
import { useEffect as useEffect2, useRef, useState as useState2 } from "react";
import { createPortal } from "react-dom";

// src/lib/focus.ts
var FOCUSABLE = 'a[href], area[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), iframe, [contenteditable="true"], [tabindex]:not([tabindex="-1"])';
function focusables(root) {
  return Array.from(root.querySelectorAll(FOCUSABLE)).filter(
    (el) => !el.closest("[inert]") && el.getClientRects().length > 0
  );
}

// src/components/Modal/Modal.tsx
import { jsx as jsx42, jsxs as jsxs19 } from "react/jsx-runtime";
var labelCounter = 0;
function Modal({
  open,
  onClose,
  title,
  size = "md",
  closeOnBackdrop = true,
  closeOnEscape = true,
  footer,
  className = "",
  children,
  ...rest
}) {
  const panelRef = useRef(null);
  const bodyRef = useRef(null);
  const [scrolls, setScrolls] = useState2(false);
  const labelIdRef = useRef(void 0);
  if (labelIdRef.current == null) {
    labelCounter += 1;
    labelIdRef.current = `mui-modal-title-${labelCounter}`;
  }
  useEffect2(() => {
    if (!open || typeof document === "undefined") return;
    const opener = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const panel = panelRef.current;
    const initial = panel?.querySelector("[data-autofocus], [autofocus]");
    (initial ?? panel)?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      if (opener?.isConnected) opener.focus();
    };
  }, [open]);
  useEffect2(() => {
    const body = bodyRef.current;
    if (!open || !body || typeof ResizeObserver === "undefined") return;
    const measure = () => setScrolls(body.scrollHeight > body.clientHeight + 1);
    const observer = new ResizeObserver(measure);
    observer.observe(body);
    for (const child of Array.from(body.children)) observer.observe(child);
    measure();
    return () => observer.disconnect();
  }, [open, children]);
  useEffect2(() => {
    if (!open || typeof document === "undefined") return;
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        if (closeOnEscape) onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const items = focusables(panel);
      if (items.length === 0) {
        event.preventDefault();
        panel.focus();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      const outside = !panel.contains(active);
      if (event.shiftKey && (active === first || active === panel || outside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || outside)) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, closeOnEscape, onClose]);
  if (!open) return null;
  if (typeof document === "undefined") return null;
  function handleBackdropClick() {
    if (closeOnBackdrop) onClose();
  }
  function handlePanelClick(event) {
    event.stopPropagation();
  }
  const classes = [
    "mui-modal__panel",
    `mui-modal__panel--${size}`,
    scrolls && "mui-modal__panel--scrolls",
    className
  ].filter(Boolean).join(" ");
  return createPortal(
    /* @__PURE__ */ jsx42("div", { className: "mui-modal__backdrop", onClick: handleBackdropClick, children: /* @__PURE__ */ jsxs19(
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
          title != null && /* @__PURE__ */ jsxs19("div", { className: "mui-modal__header", children: [
            /* @__PURE__ */ jsx42("div", { className: "mui-modal__title", id: labelIdRef.current, children: title }),
            /* @__PURE__ */ jsx42(
              "button",
              {
                type: "button",
                className: "mui-modal__close",
                "aria-label": "Close",
                onClick: onClose,
                children: /* @__PURE__ */ jsxs19(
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
                      /* @__PURE__ */ jsx42("path", { d: "M18 6 6 18" }),
                      /* @__PURE__ */ jsx42("path", { d: "m6 6 12 12" })
                    ]
                  }
                )
              }
            )
          ] }),
          /* @__PURE__ */ jsx42("div", { ref: bodyRef, className: "mui-modal__body", children }),
          footer != null && /* @__PURE__ */ jsx42("div", { className: "mui-modal__footer", children: footer })
        ]
      }
    ) }),
    document.body
  );
}

// src/components/Dropdown/Dropdown.tsx
import { useEffect as useEffect3, useRef as useRef2, useState as useState3 } from "react";
import { jsx as jsx43, jsxs as jsxs20 } from "react/jsx-runtime";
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
  const [open, setOpen] = useState3(false);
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
  return /* @__PURE__ */ jsxs20("div", { className: classes, ref: rootRef, ...rest, children: [
    /* @__PURE__ */ jsxs20(
      "button",
      {
        type: "button",
        className: "mui-dropdown__trigger",
        "aria-haspopup": "menu",
        "aria-expanded": open,
        onClick: () => setOpen((prev) => !prev),
        children: [
          /* @__PURE__ */ jsx43("span", { className: "mui-dropdown__trigger-label", children: triggerContent }),
          /* @__PURE__ */ jsx43(
            "svg",
            {
              className: "mui-dropdown__caret",
              width: "12",
              height: "12",
              viewBox: "0 0 12 12",
              fill: "none",
              "aria-hidden": "true",
              children: /* @__PURE__ */ jsx43(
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
    open && /* @__PURE__ */ jsx43("div", { className: menuClasses, role: "menu", ref: menuRef, children: items.map((item, index) => {
      const checked = item.value === value;
      return /* @__PURE__ */ jsxs20(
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
            /* @__PURE__ */ jsx43("span", { className: "mui-dropdown__check", "aria-hidden": "true", children: checked && /* @__PURE__ */ jsx43(
              "svg",
              {
                width: "14",
                height: "14",
                viewBox: "0 0 14 14",
                fill: "none",
                children: /* @__PURE__ */ jsx43(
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
            /* @__PURE__ */ jsx43("span", { className: "mui-dropdown__item-label", children: item.label })
          ]
        },
        item.value
      );
    }) })
  ] });
}

// src/components/Select/Select.tsx
import { useEffect as useEffect4, useId as useId2, useLayoutEffect, useRef as useRef3, useState as useState4 } from "react";
import { jsx as jsx44, jsxs as jsxs21 } from "react/jsx-runtime";
var useIsoLayoutEffect = typeof window === "undefined" ? useEffect4 : useLayoutEffect;
function Select({
  options,
  placeholder,
  value: valueProp,
  defaultValue,
  onChange,
  name,
  required,
  size = "medium",
  invalid: invalidProp = false,
  disabled,
  id,
  className = "",
  "aria-describedby": describedByProp,
  onKeyDown,
  onBlur,
  ...rest
}) {
  const { invalid, describedBy } = useFormGroupField(invalidProp, describedByProp);
  const autoId = useId2();
  const triggerId = id ?? `${autoId}-trigger`;
  const listId = `${autoId}-list`;
  const optionId2 = (index) => `${autoId}-option-${index}`;
  const isControlled = valueProp !== void 0;
  const [internalValue, setInternalValue] = useState4(defaultValue ?? "");
  const value = isControlled ? valueProp : internalValue;
  const selectedIndex = options.findIndex((option) => option.value === value);
  const selected = selectedIndex === -1 ? void 0 : options[selectedIndex];
  const [open, setOpen] = useState4(false);
  const [activeIndex, setActiveIndex] = useState4(-1);
  const rootRef = useRef3(null);
  const menuRef = useRef3(null);
  const [dropUp, setDropUp] = useState4(false);
  const typeahead = useRef3({ text: "", at: 0 });
  useIsoLayoutEffect(() => {
    if (!open) return;
    const root = rootRef.current;
    const menu = menuRef.current;
    if (!root || !menu) return;
    let top = 0;
    let bottom = window.innerHeight;
    for (let el = root.parentElement; el && el !== document.body; el = el.parentElement) {
      if (/(auto|scroll|hidden|clip)/.test(getComputedStyle(el).overflowY)) {
        const rect2 = el.getBoundingClientRect();
        top = Math.max(top, rect2.top);
        bottom = Math.min(bottom, rect2.bottom);
      }
    }
    const trigger = root.getBoundingClientRect();
    const rect = menu.getBoundingClientRect();
    const gap = Math.max(rect.top - trigger.bottom, trigger.top - rect.bottom);
    const needed = rect.height + gap;
    const below = bottom - trigger.bottom;
    const above = trigger.top - top;
    setDropUp(needed > below && above > below);
  }, [open]);
  useEffect4(() => {
    if (!open) return;
    function handlePointer(event) {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("mousedown", handlePointer);
    return () => document.removeEventListener("mousedown", handlePointer);
  }, [open]);
  useEffect4(() => {
    if (!open || activeIndex === -1) return;
    document.getElementById(optionId2(activeIndex))?.scrollIntoView({ block: "nearest" });
  }, [open, activeIndex]);
  function firstEnabled(from, step) {
    for (let i = from; i >= 0 && i < options.length; i += step) {
      if (!options[i].disabled) return i;
    }
    return -1;
  }
  function openMenu(index = selectedIndex) {
    setActiveIndex(index !== -1 && !options[index]?.disabled ? index : firstEnabled(0, 1));
    setOpen(true);
  }
  function commit(index) {
    const option = options[index];
    if (!option || option.disabled) return;
    if (!isControlled) setInternalValue(option.value);
    if (option.value !== value) onChange?.(option.value);
    setOpen(false);
  }
  function move2(step) {
    const next = firstEnabled(activeIndex + step, step);
    if (next !== -1) setActiveIndex(next);
  }
  function matchTypeahead(key) {
    const now = Date.now();
    const buffer = now - typeahead.current.at < 500 ? typeahead.current.text + key : key;
    typeahead.current = { text: buffer, at: now };
    const query = buffer.toLowerCase();
    const start = open ? activeIndex : selectedIndex;
    const ordered = [...options.keys()].map((i) => (start + 1 + i) % options.length);
    const needle = query.split("").every((c) => c === query[0]) ? query[0] : query;
    const hit = ordered.find(
      (i) => !options[i].disabled && options[i].label.toLowerCase().startsWith(needle)
    );
    if (hit === void 0) return;
    if (open) setActiveIndex(hit);
    else commit(hit);
  }
  function handleKeyDown(event) {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    const { key } = event;
    if (!open) {
      if (key === "ArrowDown" || key === "ArrowUp" || key === "Enter" || key === " ") {
        event.preventDefault();
        openMenu();
      } else if (key.length === 1 && !event.metaKey && !event.ctrlKey && !event.altKey) {
        matchTypeahead(key);
      }
      return;
    }
    switch (key) {
      case "ArrowDown":
        event.preventDefault();
        move2(1);
        break;
      case "ArrowUp":
        event.preventDefault();
        move2(-1);
        break;
      case "Home":
        event.preventDefault();
        setActiveIndex(firstEnabled(0, 1));
        break;
      case "End":
        event.preventDefault();
        setActiveIndex(firstEnabled(options.length - 1, -1));
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        commit(activeIndex);
        break;
      case "Escape":
        event.preventDefault();
        setOpen(false);
        break;
      case "Tab":
        setOpen(false);
        break;
      default:
        if (key.length === 1 && !event.metaKey && !event.ctrlKey && !event.altKey) {
          matchTypeahead(key);
        }
    }
  }
  const classes = [
    "mui-select",
    `mui-select--${size}`,
    invalid && "mui-select--invalid",
    open && "mui-select--open",
    open && dropUp && "mui-select--up",
    className
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxs21("div", { className: classes, ref: rootRef, children: [
    /* @__PURE__ */ jsx44(
      "button",
      {
        type: "button",
        id: triggerId,
        className: "mui-select__control",
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-expanded": open,
        "aria-controls": listId,
        "aria-activedescendant": open && activeIndex !== -1 ? optionId2(activeIndex) : void 0,
        "aria-invalid": invalid || void 0,
        "aria-required": required || void 0,
        "aria-describedby": describedBy,
        disabled,
        onClick: () => open ? setOpen(false) : openMenu(),
        onKeyDown: handleKeyDown,
        onBlur: (event) => {
          onBlur?.(event);
          if (!rootRef.current?.contains(event.relatedTarget)) setOpen(false);
        },
        ...rest,
        children: /* @__PURE__ */ jsx44("span", { className: selected ? "mui-select__value" : "mui-select__placeholder", children: selected?.label ?? placeholder ?? "\xA0" })
      }
    ),
    /* @__PURE__ */ jsx44(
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
        children: /* @__PURE__ */ jsx44("path", { d: "M4 6l4 4 4-4" })
      }
    ),
    name != null && /* @__PURE__ */ jsx44("input", { type: "hidden", name, value }),
    /* @__PURE__ */ jsx44(
      "ul",
      {
        ref: menuRef,
        id: listId,
        className: "mui-select__menu",
        role: "listbox",
        "aria-labelledby": triggerId,
        hidden: !open,
        onMouseDown: (event) => event.preventDefault(),
        children: options.map((option, index) => {
          const isSelected = index === selectedIndex;
          return /* @__PURE__ */ jsxs21(
            "li",
            {
              id: optionId2(index),
              role: "option",
              "aria-selected": isSelected,
              "aria-disabled": option.disabled || void 0,
              className: [
                "mui-select__option",
                index === activeIndex && "mui-select__option--active"
              ].filter(Boolean).join(" "),
              onMouseMove: () => !option.disabled && setActiveIndex(index),
              onClick: () => commit(index),
              children: [
                /* @__PURE__ */ jsx44("span", { className: "mui-select__check", "aria-hidden": "true", children: isSelected && /* @__PURE__ */ jsx44("svg", { width: "14", height: "14", viewBox: "0 0 14 14", fill: "none", children: /* @__PURE__ */ jsx44(
                  "path",
                  {
                    d: "M2.5 7.5 5.5 10.5 11.5 3.5",
                    stroke: "currentColor",
                    strokeWidth: "1.75",
                    strokeLinecap: "round",
                    strokeLinejoin: "round"
                  }
                ) }) }),
                /* @__PURE__ */ jsx44("span", { className: "mui-select__option-label", children: option.label })
              ]
            },
            option.value
          );
        })
      }
    )
  ] });
}

// src/components/Tabs/Tabs.tsx
import { useRef as useRef4, useState as useState5 } from "react";
import { jsx as jsx45 } from "react/jsx-runtime";
function Tabs({
  tabs,
  value,
  defaultValue,
  onChange,
  orientation = "horizontal",
  className = "",
  ...rest
}) {
  const isControlled = value !== void 0;
  const [internalValue, setInternalValue] = useState5(
    () => defaultValue ?? tabs[0]?.value
  );
  const activeValue = isControlled ? value : internalValue;
  const buttonRefs = useRef4([]);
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
  const nextKey = orientation === "vertical" ? "ArrowDown" : "ArrowRight";
  const prevKey = orientation === "vertical" ? "ArrowUp" : "ArrowLeft";
  const handleKeyDown = (event, index) => {
    if (enabledIndexes.length === 0) return;
    const position = enabledIndexes.indexOf(index);
    if (event.key === nextKey || event.key === prevKey) {
      event.preventDefault();
      const delta = event.key === nextKey ? 1 : -1;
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
  const classes = [
    "mui-tabs",
    orientation === "vertical" && "mui-tabs--vertical",
    className
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsx45("div", { className: classes, role: "tablist", "aria-orientation": orientation, ...rest, children: tabs.map((tab, index) => {
    const active = tab.value === activeValue;
    const tabClasses = ["mui-tabs__tab", active && "mui-tabs__tab--active"].filter(Boolean).join(" ");
    return /* @__PURE__ */ jsx45(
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
import { jsx as jsx46, jsxs as jsxs22 } from "react/jsx-runtime";
function TextLink({
  active = false,
  size,
  arrow = false,
  arrowDirection = "right",
  className = "",
  children,
  ...rest
}) {
  const classes = [
    "mui-text-link",
    active && "mui-text-link--active",
    size && `mui-text-link--${size}`,
    arrow && `mui-text-link--arrow-${arrowDirection}`,
    className
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxs22("a", { className: classes, "aria-current": active ? "page" : void 0, ...rest, children: [
    children,
    arrow && /* @__PURE__ */ jsx46("span", { className: "mui-text-link__arrow", "aria-hidden": "true", children: arrowDirection === "up-right" ? "\u2197" : "\u2192" })
  ] });
}

// src/components/Progress/Progress.tsx
import { jsx as jsx47 } from "react/jsx-runtime";
function Progress({
  value,
  max = 100,
  label,
  className = "",
  ...rest
}) {
  const classes = ["mui-progress", value == null && "mui-progress--indeterminate", className].filter(Boolean).join(" ");
  if (value == null) {
    return /* @__PURE__ */ jsx47("div", { className: classes, role: "progressbar", "aria-label": label, ...rest, children: /* @__PURE__ */ jsx47("div", { className: "mui-progress__fill" }) });
  }
  const clamped = Math.min(Math.max(value, 0), max);
  const percent = max > 0 ? clamped / max * 100 : 0;
  return /* @__PURE__ */ jsx47(
    "div",
    {
      className: classes,
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": max,
      "aria-valuenow": clamped,
      "aria-label": label,
      ...rest,
      children: /* @__PURE__ */ jsx47("div", { className: "mui-progress__fill", style: { width: `${percent}%` } })
    }
  );
}

// src/components/AppBar/AppBar.tsx
import { useEffect as useEffect5, useRef as useRef5, useState as useState6 } from "react";
import { jsx as jsx48, jsxs as jsxs23 } from "react/jsx-runtime";
var CloseGlyph = /* @__PURE__ */ jsxs23("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ jsx48("line", { x1: "6", y1: "6", x2: "18", y2: "18" }),
  /* @__PURE__ */ jsx48("line", { x1: "18", y1: "6", x2: "6", y2: "18" })
] });
function AppBar({
  brand,
  links = [],
  actions,
  className = "",
  ...rest
}) {
  const [open, setOpen] = useState6(false);
  const overlayRef = useRef5(null);
  const burgerRef = useRef5(null);
  useEffect5(() => {
    if (!open || typeof document === "undefined") return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusables2 = () => Array.from(
      overlayRef.current?.querySelectorAll(
        "a[href], button:not([disabled])"
      ) ?? []
    );
    focusables2()[0]?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusables2();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      burgerRef.current?.focus();
    };
  }, [open]);
  const classes = ["mui-app-bar", className].filter(Boolean).join(" ");
  const linkAttrs = (link) => link.external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  const closeOnBackdrop = (event) => {
    if (event.target === event.currentTarget) setOpen(false);
  };
  return /* @__PURE__ */ jsxs23("header", { className: classes, ...rest, children: [
    brand != null && /* @__PURE__ */ jsx48("div", { className: "mui-app-bar__brand", children: brand }),
    links.length > 0 && /* @__PURE__ */ jsx48("nav", { className: "mui-app-bar__links", "aria-label": "Primary", children: links.map((link) => /* @__PURE__ */ jsx48(
      "a",
      {
        href: link.href,
        className: "mui-app-bar__link",
        "aria-current": link.active ? "page" : void 0,
        ...linkAttrs(link),
        children: link.label
      },
      link.href
    )) }),
    /* @__PURE__ */ jsxs23("div", { className: "mui-app-bar__actions", children: [
      !open && actions,
      links.length > 0 && /* @__PURE__ */ jsx48(
        "button",
        {
          type: "button",
          ref: burgerRef,
          className: "mui-app-bar__burger",
          "aria-label": "Open menu",
          "aria-expanded": open,
          onClick: () => setOpen(true),
          children: /* @__PURE__ */ jsxs23("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: [
            /* @__PURE__ */ jsx48("line", { x1: "4", y1: "7", x2: "20", y2: "7" }),
            /* @__PURE__ */ jsx48("line", { x1: "4", y1: "12", x2: "20", y2: "12" }),
            /* @__PURE__ */ jsx48("line", { x1: "4", y1: "17", x2: "20", y2: "17" })
          ] })
        }
      )
    ] }),
    open && /* @__PURE__ */ jsxs23(
      "div",
      {
        className: "mui-app-bar__overlay",
        role: "dialog",
        "aria-modal": "true",
        ref: overlayRef,
        onClick: closeOnBackdrop,
        children: [
          /* @__PURE__ */ jsx48("div", { className: "mui-app-bar__overlay-top", children: /* @__PURE__ */ jsx48(
            "button",
            {
              type: "button",
              className: "mui-app-bar__burger",
              "aria-label": "Close menu",
              onClick: () => setOpen(false),
              children: CloseGlyph
            }
          ) }),
          /* @__PURE__ */ jsx48("nav", { className: "mui-app-bar__overlay-links", "aria-label": "Primary", children: links.map((link) => /* @__PURE__ */ jsx48(
            "a",
            {
              href: link.href,
              className: "mui-app-bar__link",
              "aria-current": link.active ? "page" : void 0,
              onClick: () => setOpen(false),
              ...linkAttrs(link),
              children: link.label
            },
            link.href
          )) }),
          actions != null && /* @__PURE__ */ jsx48("div", { className: "mui-app-bar__overlay-actions", children: actions })
        ]
      }
    )
  ] });
}

// src/components/TableOfContents/TableOfContents.tsx
import { useEffect as useEffect6, useRef as useRef6, useState as useState7 } from "react";
import { jsx as jsx49 } from "react/jsx-runtime";
var SCROLL_SETTLE_MS = 150;
function TableOfContents({
  items,
  selector = "[data-toc-title]",
  rootMargin = "-20% 0px -60% 0px",
  smooth = true,
  ariaLabel = "Table of contents",
  className = "",
  ...rest
}) {
  const [collected, setCollected] = useState7([]);
  const [targets, setTargets] = useState7([]);
  const [activeId, setActiveId] = useState7(null);
  const smoothRef = useRef6(smooth);
  smoothRef.current = smooth;
  const itemsRef = useRef6(items);
  itemsRef.current = items;
  const releaseRef = useRef6(null);
  const list = items ?? collected;
  const auto = items == null;
  const itemsKey = items?.map((item) => item.id).join("\0");
  useEffect6(() => {
    if (typeof document === "undefined") return;
    const sync = () => {
      let els;
      if (auto) {
        els = Array.from(document.querySelectorAll(selector)).filter((el) => el.id);
        const found = els.map((el) => ({
          id: el.id,
          label: el.dataset.tocTitle ?? el.textContent ?? el.id
        }));
        setCollected(
          (prev) => prev.length === found.length && prev.every((item, i) => item.id === found[i].id && item.label === found[i].label) ? prev : found
        );
      } else {
        els = (itemsRef.current ?? []).map((item) => document.getElementById(item.id)).filter((el) => el != null);
      }
      setTargets(
        (prev) => prev.length === els.length && prev.every((el, i) => el === els[i]) ? prev : els
      );
    };
    sync();
    if (typeof MutationObserver === "undefined") return;
    let frame = 0;
    const observer = new MutationObserver(() => {
      if (frame === 0) frame = requestAnimationFrame(() => {
        frame = 0;
        sync();
      });
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["id", "data-toc-title"]
    });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [auto, selector, itemsKey]);
  useEffect6(() => {
    if (targets.length === 0 || typeof IntersectionObserver === "undefined") return;
    const ordered = [...targets].sort(
      (a, b) => a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
    );
    const inBand = /* @__PURE__ */ new Set();
    let bandTop = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) inBand.add(entry.target);
          else inBand.delete(entry.target);
          if (entry.rootBounds) bandTop = entry.rootBounds.top;
        }
        if (releaseRef.current) return;
        const current = ordered.find((el) => inBand.has(el));
        if (current) {
          setActiveId(current.id);
          return;
        }
        let above = null;
        for (const el of ordered) {
          if (el.getBoundingClientRect().top >= bandTop) break;
          above = el.id;
        }
        setActiveId(above);
      },
      { rootMargin, threshold: 0 }
    );
    ordered.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [targets, rootMargin]);
  useEffect6(() => () => releaseRef.current?.(), []);
  if (list.length === 0) return null;
  function handleClick(event, id) {
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    setActiveId(id);
    releaseRef.current?.();
    let timer = 0;
    const onScroll = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(release, SCROLL_SETTLE_MS);
    };
    const release = () => {
      window.clearTimeout(timer);
      document.removeEventListener("scroll", onScroll, true);
      releaseRef.current = null;
    };
    releaseRef.current = release;
    document.addEventListener("scroll", onScroll, { capture: true, passive: true });
    onScroll();
    target.scrollIntoView({ behavior: smoothRef.current ? "smooth" : "auto", block: "start" });
  }
  const classes = ["mui-toc", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsx49("nav", { className: classes, "aria-label": ariaLabel, ...rest, children: /* @__PURE__ */ jsx49("ul", { className: "mui-toc__list", children: list.map((item) => {
    const active = item.id === activeId;
    return /* @__PURE__ */ jsx49("li", { className: "mui-toc__item", children: /* @__PURE__ */ jsx49(
      "a",
      {
        className: "mui-toc__link" + (active ? " mui-toc__link--active" : ""),
        href: `#${item.id}`,
        "aria-current": active ? "true" : void 0,
        onClick: (event) => handleClick(event, item.id),
        children: item.label
      }
    ) }, item.id);
  }) }) });
}

// src/components/Section/Section.tsx
import { jsx as jsx50 } from "react/jsx-runtime";
function Section({
  tone = "none",
  spacing = "md",
  ruled = false,
  as: Tag = "section",
  className = "",
  children,
  ...rest
}) {
  const classes = [
    "mui-section",
    `mui-section--${tone}`,
    `mui-section--space-${spacing}`,
    ruled && "mui-section--ruled",
    className
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsx50(Tag, { className: classes, ...rest, children });
}

// src/components/Container/Container.tsx
import { jsx as jsx51 } from "react/jsx-runtime";
function Container({ size = "lg", as: Tag = "div", className = "", children, ...rest }) {
  const classes = ["mui-container", `mui-container--${size}`, className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsx51(Tag, { className: classes, ...rest, children });
}

// src/components/Split/Split.tsx
import { jsx as jsx52 } from "react/jsx-runtime";
function Split({
  ratio = [1, 1],
  gap = "md",
  align = "start",
  stackAt = "md",
  reverseOnStack = false,
  className = "",
  style,
  children,
  ...rest
}) {
  const classes = [
    "mui-split",
    `mui-split--gap-${gap}`,
    `mui-split--align-${align}`,
    `mui-split--stack-${stackAt}`,
    reverseOnStack && "mui-split--reverse",
    className
  ].filter(Boolean).join(" ");
  const columns = { "--split-columns": `minmax(0, ${ratio[0]}fr) minmax(0, ${ratio[1]}fr)` };
  return /* @__PURE__ */ jsx52("div", { className: classes, style: { ...columns, ...style }, ...rest, children });
}

// src/components/Grid/Grid.tsx
import { jsx as jsx53 } from "react/jsx-runtime";
function Grid({
  cols = 3,
  minItemWidth,
  gap = "md",
  as: Tag = "div",
  className = "",
  style,
  children,
  ...rest
}) {
  const classes = [
    "mui-grid",
    minItemWidth ? "mui-grid--fit" : `mui-grid--cols-${cols}`,
    `mui-grid--gap-${gap}`,
    className
  ].filter(Boolean).join(" ");
  const vars = minItemWidth ? { "--grid-min": minItemWidth } : void 0;
  return /* @__PURE__ */ jsx53(Tag, { className: classes, style: { ...vars, ...style }, ...rest, children });
}

// src/components/ContentLayout/ContentLayout.tsx
import { jsx as jsx54, jsxs as jsxs24 } from "react/jsx-runtime";
function ContentLayout({
  variant = "split",
  sidebar,
  leftRatio = 1,
  rightRatio = 2,
  stickyLeft = false,
  maxWidth = "standard",
  className = "",
  children,
  ...rest
}) {
  if (variant === "prose") {
    const classes2 = ["mui-content", "mui-content--prose", `mui-content--${maxWidth}`, className].filter(Boolean).join(" ");
    return /* @__PURE__ */ jsx54("div", { className: classes2, ...rest, children });
  }
  const classes = ["mui-content", "mui-content--split", className].filter(Boolean).join(" ");
  const sideClasses = "mui-content__side" + (stickyLeft ? " mui-content__side--sticky" : "");
  return /* @__PURE__ */ jsxs24(Split, { ratio: [leftRatio, rightRatio], gap: "md", align: "start", stackAt: "md", className: classes, ...rest, children: [
    /* @__PURE__ */ jsx54("aside", { className: sideClasses, children: sidebar }),
    /* @__PURE__ */ jsx54("div", { className: "mui-content__main", children })
  ] });
}

// src/components/Sidebar/Sidebar.tsx
import { useEffect as useEffect7, useRef as useRef7, useState as useState8 } from "react";
import { jsx as jsx55, jsxs as jsxs25 } from "react/jsx-runtime";
function Sidebar({
  header,
  footer,
  navLabel = "Sidebar",
  className = "",
  children,
  ...rest
}) {
  const navRef = useRef7(null);
  const [edges, setEdges] = useState8({ above: false, below: false });
  useEffect7(() => {
    const nav = navRef.current;
    if (!nav) return;
    const measure = () => {
      const above = nav.scrollTop > 1;
      const below = nav.scrollTop + nav.clientHeight < nav.scrollHeight - 1;
      setEdges((prev) => prev.above === above && prev.below === below ? prev : { above, below });
    };
    measure();
    nav.addEventListener("scroll", measure, { passive: true });
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    observer?.observe(nav);
    return () => {
      nav.removeEventListener("scroll", measure);
      observer?.disconnect();
    };
  }, []);
  const classes = [
    "mui-sidebar",
    edges.above && "mui-sidebar--scrolled-above",
    edges.below && "mui-sidebar--scrolled-below",
    className
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxs25("aside", { className: classes, ...rest, children: [
    header != null && /* @__PURE__ */ jsx55("div", { className: "mui-sidebar__header", children: header }),
    /* @__PURE__ */ jsx55("nav", { ref: navRef, className: "mui-sidebar__nav", "aria-label": navLabel, children }),
    footer != null && /* @__PURE__ */ jsx55("div", { className: "mui-sidebar__footer", children: footer })
  ] });
}
function SidebarGroup({
  title,
  className = "",
  children,
  ...rest
}) {
  const classes = ["mui-sidebar__group", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxs25("div", { className: classes, ...rest, children: [
    title != null && /* @__PURE__ */ jsx55("p", { className: "mui-sidebar__group-title", children: title }),
    children
  ] });
}
function SidebarItem({
  as,
  active = false,
  icon,
  className = "",
  children,
  ...rest
}) {
  const Component = as ?? "a";
  const classes = [
    "mui-sidebar__link",
    active && "mui-sidebar__link--active",
    className
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxs25(
    Component,
    {
      className: classes,
      "aria-current": active ? "page" : void 0,
      ...rest,
      children: [
        icon != null && /* @__PURE__ */ jsx55("span", { className: "mui-sidebar__icon", children: icon }),
        /* @__PURE__ */ jsx55("span", { className: "mui-sidebar__label", children })
      ]
    }
  );
}

// src/components/Typewriter/Typewriter.tsx
import { useEffect as useEffect8, useState as useState9 } from "react";
import { jsx as jsx56, jsxs as jsxs26 } from "react/jsx-runtime";
function useTypewriter(text, duration2 = 2500, delay = 0) {
  const [shown, setShown] = useState9(0);
  useEffect8(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !text.length) {
      setShown(text.length);
      return;
    }
    setShown(0);
    const step = duration2 / text.length;
    const start = performance.now() + delay;
    let frame = requestAnimationFrame(function tick(now) {
      const n = Math.max(0, Math.min(text.length, Math.floor((now - start) / step)));
      setShown(n);
      if (n < text.length) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [text, duration2, delay]);
  return [text.slice(0, shown), shown === text.length];
}
function Typewriter({
  text,
  duration: duration2 = 2500,
  delay = 0,
  cursor = true,
  renderText = (s) => s,
  onDone,
  className = "",
  ...rest
}) {
  const [typed, done] = useTypewriter(text, duration2, delay);
  useEffect8(() => {
    if (done) onDone?.();
  }, [done]);
  return /* @__PURE__ */ jsxs26("span", { className: ["mui-typewriter", className].filter(Boolean).join(" "), "data-done": done || void 0, ...rest, children: [
    /* @__PURE__ */ jsx56("span", { className: "mui-typewriter__sr", children: text }),
    /* @__PURE__ */ jsxs26("span", { className: "mui-typewriter__body", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsx56("span", { className: "mui-typewriter__ghost", children: renderText(text) }),
      /* @__PURE__ */ jsxs26("span", { className: "mui-typewriter__typed", children: [
        renderText(typed),
        cursor && /* @__PURE__ */ jsx56("span", { className: done ? "mui-typewriter__cursor mui-typewriter__cursor--idle" : "mui-typewriter__cursor" })
      ] })
    ] })
  ] });
}

// src/components/CopyField/CopyField.tsx
import { useCallback as useCallback2, useEffect as useEffect9, useRef as useRef8, useState as useState10 } from "react";
import { jsx as jsx57, jsxs as jsxs27 } from "react/jsx-runtime";
async function copyToClipboard(value) {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
    }
  }
  if (typeof document === "undefined") return false;
  try {
    const textarea = document.createElement("textarea");
    textarea.value = value;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "absolute";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, value.length);
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
function CopyButton({
  value,
  children = "Copy",
  className = "",
  onClick,
  type = "button",
  "aria-label": ariaLabel,
  ...rest
}) {
  const [copied, setCopied] = useState10(false);
  const timer = useRef8(void 0);
  useEffect9(
    () => () => clearTimeout(timer.current),
    []
  );
  const handleClick = useCallback2(
    async (event) => {
      onClick?.(event);
      if (event.defaultPrevented) return;
      const ok = await copyToClipboard(value);
      if (!ok) return;
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1500);
    },
    [onClick, value]
  );
  const classes = ["mui-copy-button", copied && "mui-copy-button--copied", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsx57(
    "button",
    {
      type,
      className: classes,
      onClick: handleClick,
      "aria-live": "polite",
      ...rest,
      "aria-label": ariaLabel && (copied ? "Copied" : ariaLabel),
      children: copied ? "Copied" : children
    }
  );
}
function CopyField({
  value,
  label,
  readOnly = true,
  mono = false,
  className = "",
  onFocus,
  ...inputProps
}) {
  const classes = ["mui-copy-field", mono && "mui-copy-field--mono", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxs27("div", { className: classes, children: [
    /* @__PURE__ */ jsx57(
      "input",
      {
        "aria-label": label,
        ...inputProps,
        type: "text",
        className: "mui-copy-field__input",
        value,
        readOnly,
        onFocus: (event) => {
          event.currentTarget.select();
          onFocus?.(event);
        }
      }
    ),
    /* @__PURE__ */ jsx57(CopyButton, { value, "aria-label": label ? `Copy ${label}` : "Copy" })
  ] });
}

// src/components/CodeBlock/CodeBlock.tsx
import { jsx as jsx58, jsxs as jsxs28 } from "react/jsx-runtime";
function CodeBlock({
  code,
  language,
  title,
  copy = true,
  wrap = true,
  children,
  className = "",
  ...rest
}) {
  const header = title != null || language != null;
  const copyButton = copy && /* @__PURE__ */ jsx58(CopyButton, { value: code, "aria-label": "Copy code", className: "mui-code-block__copy" });
  const classes = ["mui-code-block", wrap && "mui-code-block--wrap", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxs28("div", { className: classes, "data-language": language, ...rest, children: [
    header ? /* @__PURE__ */ jsxs28("div", { className: "mui-code-block__header", children: [
      title != null && /* @__PURE__ */ jsx58("span", { className: "mui-code-block__title", children: title }),
      language != null && /* @__PURE__ */ jsx58("span", { className: "mui-code-block__language", children: language }),
      copyButton
    ] }) : copyButton && /* @__PURE__ */ jsx58("div", { className: "mui-code-block__float", children: copyButton }),
    /* @__PURE__ */ jsx58("pre", { className: "mui-code-block__pre", tabIndex: 0, children: /* @__PURE__ */ jsx58("code", { children: children ?? code }) })
  ] });
}
var prismCodeTheme = {
  plain: { color: "var(--code-fg)", backgroundColor: "transparent" },
  styles: [
    { types: ["comment", "prolog", "cdata", "doctype"], style: { color: "var(--code-comment)", fontStyle: "italic" } },
    { types: ["punctuation", "operator"], style: { color: "var(--code-punctuation)" } },
    { types: ["keyword", "boolean", "builtin", "important", "atrule", "selector", "tag"], style: { color: "var(--code-keyword)" } },
    { types: ["string", "char", "attr-value", "regex", "url"], style: { color: "var(--code-string)" } },
    { types: ["template-string", "template-punctuation"], style: { color: "var(--code-string-expression)" } },
    { types: ["number", "constant", "symbol", "property"], style: { color: "var(--code-constant)" } },
    { types: ["function", "class-name", "function-variable", "maybe-class-name"], style: { color: "var(--code-function)" } },
    { types: ["attr-name", "parameter", "variable"], style: { color: "var(--code-parameter)" } },
    { types: ["inserted"], style: { color: "var(--code-inserted)" } },
    { types: ["deleted"], style: { color: "var(--code-deleted)" } },
    { types: ["changed"], style: { color: "var(--code-changed)" } },
    { types: ["bold"], style: { fontWeight: "bold" } },
    { types: ["italic"], style: { fontStyle: "italic" } }
  ]
};

// src/components/Skeleton/Skeleton.tsx
import { jsx as jsx59 } from "react/jsx-runtime";
function Skeleton({
  width,
  height,
  radius,
  circle = false,
  className = "",
  style,
  ...rest
}) {
  const classes = ["mui-skeleton", circle && "mui-skeleton--circle", className].filter(Boolean).join(" ");
  const sizing = {
    width,
    height,
    borderRadius: circle ? "var(--radius-full)" : radius
  };
  return /* @__PURE__ */ jsx59("span", { className: classes, "aria-hidden": "true", style: { ...sizing, ...style }, ...rest });
}

// src/components/Media/Media.tsx
import { useEffect as useEffect10, useRef as useRef9, useState as useState11 } from "react";
import { jsx as jsx60, jsxs as jsxs29 } from "react/jsx-runtime";
var VIDEO_EXT = /\.(mp4|webm|mov|m4v|ogv|ogg)(\?|#|$)/i;
var MAX_CONCURRENT = 3;
var ratios = /* @__PURE__ */ new Map();
var hovered = /* @__PURE__ */ new Set();
var registered = /* @__PURE__ */ new Set();
var videoIO = null;
function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function playVideo(v) {
  const p = v.play();
  if (p && typeof p.catch === "function") p.catch(() => {
  });
}
function reconcile() {
  const visible = Array.from(registered).filter((v) => (ratios.get(v) || 0) > 0);
  const toPlay = /* @__PURE__ */ new Set();
  visible.forEach((v) => {
    if (hovered.has(v)) toPlay.add(v);
  });
  if (!prefersReducedMotion()) {
    const inView = visible.filter((v) => !toPlay.has(v) && (ratios.get(v) || 0) >= 0.35).sort((a, b) => (ratios.get(b) || 0) - (ratios.get(a) || 0));
    let slots = Math.max(0, MAX_CONCURRENT - toPlay.size);
    for (const v of inView) {
      if (slots <= 0) break;
      toPlay.add(v);
      slots--;
    }
  }
  registered.forEach((v) => toPlay.has(v) ? playVideo(v) : v.pause());
}
function registerVideo(v) {
  if (registered.has(v) || typeof IntersectionObserver === "undefined") return;
  registered.add(v);
  v.muted = true;
  if (!videoIO) {
    videoIO = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const el = e.target;
          ratios.set(el, e.isIntersecting ? e.intersectionRatio : 0);
          if (!e.isIntersecting) hovered.delete(el);
        }
        reconcile();
      },
      { threshold: [0, 0.35, 0.6, 1] }
    );
  }
  videoIO.observe(v);
}
function unregisterVideo(v) {
  if (!registered.has(v)) return;
  videoIO?.unobserve(v);
  registered.delete(v);
  ratios.delete(v);
  hovered.delete(v);
  v.pause();
  reconcile();
}
function Media({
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
}) {
  const isVideo = type === "video" || type !== "image" && (sources != null && sources.length > 0 || VIDEO_EXT.test(src));
  const imgRef = useRef9(null);
  const videoRef = useRef9(null);
  const [loaded, setLoaded] = useState11(false);
  useEffect10(() => {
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
  useEffect10(() => {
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
  const classes = ["mui-media", rounded && "mui-media--rounded", className].filter(Boolean).join(" ");
  const frameStyle = {
    ["--mui-media-ar"]: `${aspectRatio}`,
    ["--mui-media-max-w"]: maxWidth,
    ["--mui-media-fit"]: fit,
    ...style
  };
  const elClass = "mui-media__el" + (loaded ? " is-loaded" : "");
  return /* @__PURE__ */ jsxs29("figure", { className: classes, style: frameStyle, ...rest, children: [
    /* @__PURE__ */ jsxs29("div", { className: "mui-media__frame", children: [
      /* @__PURE__ */ jsx60("span", { className: "mui-media__skeleton" + (loaded ? " is-loaded" : ""), "aria-hidden": "true" }),
      isVideo ? /* @__PURE__ */ jsx60(
        "video",
        {
          ref: videoRef,
          className: elClass,
          muted: true,
          loop: true,
          playsInline: true,
          preload: "metadata",
          poster,
          "aria-label": alt,
          tabIndex: -1,
          disablePictureInPicture: true,
          ...sources == null || sources.length === 0 ? { src } : {},
          children: sources?.map((s) => /* @__PURE__ */ jsx60("source", { src: s.src, type: s.type }, s.src))
        }
      ) : /* @__PURE__ */ jsx60(
        "img",
        {
          ref: imgRef,
          className: elClass,
          src,
          alt,
          loading: "lazy",
          decoding: "async"
        }
      )
    ] }),
    caption != null && /* @__PURE__ */ jsx60("figcaption", { className: "mui-media__caption", children: caption })
  ] });
}

// src/components/Lightbox/Lightbox.tsx
import { useEffect as useEffect11, useRef as useRef10, useState as useState12 } from "react";
import { createPortal as createPortal2 } from "react-dom";
import { Fragment, jsx as jsx61, jsxs as jsxs30 } from "react/jsx-runtime";
var CloseGlyph2 = /* @__PURE__ */ jsxs30("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ jsx61("line", { x1: "6", y1: "6", x2: "18", y2: "18" }),
  /* @__PURE__ */ jsx61("line", { x1: "18", y1: "6", x2: "6", y2: "18" })
] });
function Lightbox({
  src,
  alt,
  zoomSrc,
  caption,
  className = "",
  ...rest
}) {
  const [open, setOpen] = useState12(false);
  const thumbRef = useRef10(null);
  const closeRef = useRef10(null);
  useEffect11(() => {
    if (!open || typeof document === "undefined") return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "Tab") {
        event.preventDefault();
        closeRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    const thumb = thumbRef.current;
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      thumb?.focus();
    };
  }, [open]);
  const thumbClasses = ["mui-lightbox__thumb", className].filter(Boolean).join(" ");
  const closeOnBackdrop = (event) => {
    if (event.target === event.currentTarget) setOpen(false);
  };
  return /* @__PURE__ */ jsxs30(Fragment, { children: [
    /* @__PURE__ */ jsx61(
      "button",
      {
        ref: thumbRef,
        type: "button",
        className: thumbClasses,
        onClick: () => setOpen(true),
        "aria-haspopup": "dialog",
        ...rest,
        children: /* @__PURE__ */ jsx61("img", { src, alt, loading: "lazy", decoding: "async" })
      }
    ),
    open && typeof document !== "undefined" && createPortal2(
      /* @__PURE__ */ jsxs30(
        "div",
        {
          className: "mui-lightbox__overlay",
          role: "dialog",
          "aria-modal": "true",
          "aria-label": alt,
          onClick: closeOnBackdrop,
          children: [
            /* @__PURE__ */ jsx61(
              "button",
              {
                ref: closeRef,
                type: "button",
                className: "mui-lightbox__close",
                "aria-label": "Close",
                onClick: () => setOpen(false),
                children: CloseGlyph2
              }
            ),
            /* @__PURE__ */ jsxs30("figure", { className: "mui-lightbox__figure", children: [
              /* @__PURE__ */ jsx61("img", { className: "mui-lightbox__img", src: zoomSrc ?? src, alt }),
              caption != null && /* @__PURE__ */ jsx61("figcaption", { className: "mui-lightbox__caption", children: caption })
            ] })
          ]
        }
      ),
      document.body
    )
  ] });
}

// src/components/Figure/Figure.tsx
import { jsx as jsx62, jsxs as jsxs31 } from "react/jsx-runtime";
function Figure({
  src,
  alt,
  size = "column",
  frame = "none",
  caption,
  zoom = size !== "full",
  zoomSrc,
  className = "",
  ...rest
}) {
  const classes = ["mui-figure", `mui-figure--${size}`, frame === "browser" && "mui-figure--browser", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxs31("figure", { className: classes, ...rest, children: [
    /* @__PURE__ */ jsxs31("div", { className: "mui-figure__frame", children: [
      frame === "browser" && /* @__PURE__ */ jsxs31("div", { className: "mui-figure__bar", "aria-hidden": "true", children: [
        /* @__PURE__ */ jsx62("span", {}),
        /* @__PURE__ */ jsx62("span", {}),
        /* @__PURE__ */ jsx62("span", {})
      ] }),
      zoom ? /* @__PURE__ */ jsx62(Lightbox, { src, zoomSrc, alt, caption, className: "mui-figure__zoom" }) : /* @__PURE__ */ jsx62("img", { className: "mui-figure__img", src, alt, loading: "lazy", decoding: "async" })
    ] }),
    caption != null && /* @__PURE__ */ jsx62("figcaption", { className: "mui-figure__caption", children: caption })
  ] });
}

// src/components/Table/Table.tsx
import { useEffect as useEffect13, useRef as useRef12, useState as useState13 } from "react";

// src/components/Checkbox/Checkbox.tsx
import { useEffect as useEffect12, useRef as useRef11 } from "react";
import { jsx as jsx63, jsxs as jsxs32 } from "react/jsx-runtime";
function Checkbox({
  label,
  indeterminate = false,
  size = "medium",
  invalid: invalidProp = false,
  "aria-describedby": describedByProp,
  disabled,
  className = "",
  ...rest
}) {
  const { invalid, describedBy } = useFormGroupField(invalidProp, describedByProp);
  const inputRef = useRef11(null);
  useEffect12(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);
  const classes = [
    "mui-checkbox",
    `mui-checkbox--${size}`,
    invalid && "mui-checkbox--invalid",
    disabled && "mui-checkbox--disabled",
    className
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxs32("label", { className: classes, children: [
    /* @__PURE__ */ jsx63(
      "input",
      {
        ref: inputRef,
        type: "checkbox",
        className: "mui-checkbox__input",
        disabled,
        "aria-invalid": invalid || void 0,
        "aria-describedby": describedBy,
        ...rest
      }
    ),
    /* @__PURE__ */ jsx63("span", { className: "mui-checkbox__box", "aria-hidden": "true", children: /* @__PURE__ */ jsxs32(
      "svg",
      {
        className: "mui-checkbox__check",
        viewBox: "0 0 16 16",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        children: [
          /* @__PURE__ */ jsx63(
            "path",
            {
              className: "mui-checkbox__tick",
              d: "M3.5 8.5L6.5 11.5L12.5 4.5",
              stroke: "currentColor",
              strokeWidth: "2",
              strokeLinecap: "round",
              strokeLinejoin: "round"
            }
          ),
          /* @__PURE__ */ jsx63(
            "path",
            {
              className: "mui-checkbox__dash",
              d: "M4 8H12",
              stroke: "currentColor",
              strokeWidth: "2",
              strokeLinecap: "round"
            }
          )
        ]
      }
    ) }),
    label != null && /* @__PURE__ */ jsx63("span", { className: "mui-checkbox__label", children: label })
  ] });
}

// src/components/Table/Table.tsx
import { jsx as jsx64, jsxs as jsxs33 } from "react/jsx-runtime";
function useOverflows(ref) {
  const [overflows, setOverflows] = useState13(false);
  useEffect13(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const measure = () => setOverflows(el.scrollHeight > el.clientHeight || el.scrollWidth > el.clientWidth);
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    if (el.firstElementChild) observer.observe(el.firstElementChild);
    return () => observer.disconnect();
  }, [ref]);
  return overflows;
}
function Table({
  size = "medium",
  maxHeight,
  stickyHeader = false,
  caption,
  className = "",
  children,
  ...rest
}) {
  const classes = [
    "mui-table",
    `mui-table--${size}`,
    stickyHeader && "mui-table--sticky",
    className
  ].filter(Boolean).join(" ");
  const scrollRef = useRef12(null);
  const scrollable = useOverflows(scrollRef);
  return (
    // A frame that scrolls takes focus, so keyboard users can scroll it too.
    /* @__PURE__ */ jsx64(
      "div",
      {
        ref: scrollRef,
        className: "mui-table-scroll",
        style: { maxHeight },
        tabIndex: scrollable ? 0 : void 0,
        children: /* @__PURE__ */ jsxs33("table", { className: classes, ...rest, children: [
          caption != null && /* @__PURE__ */ jsx64("caption", { className: "mui-table__caption", children: caption }),
          children
        ] })
      }
    )
  );
}
function TableHead({ className = "", ...rest }) {
  return /* @__PURE__ */ jsx64("thead", { className: ["mui-table__head", className].filter(Boolean).join(" "), ...rest });
}
function TableBody({ className = "", ...rest }) {
  return /* @__PURE__ */ jsx64("tbody", { className: ["mui-table__body", className].filter(Boolean).join(" "), ...rest });
}
function TableRow({
  selected = false,
  interactive = false,
  className = "",
  ...rest
}) {
  const classes = [
    "mui-table__row",
    interactive && "mui-table__row--interactive",
    selected && "mui-table__row--selected",
    className
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsx64("tr", { className: classes, "aria-selected": selected || void 0, ...rest });
}
function cellClass(base, { align = "start", tone = "default", mono = false }, className) {
  return [
    base,
    align !== "start" && `mui-table__cell--${align}`,
    tone !== "default" && `mui-table__cell--${tone}`,
    mono && "mui-table__cell--mono",
    className
  ].filter(Boolean).join(" ");
}
function TableHeaderCell({
  align,
  scope = "col",
  className = "",
  ...rest
}) {
  return /* @__PURE__ */ jsx64("th", { scope, className: cellClass("mui-table__th", { align }, className), ...rest });
}
function TableCell({ align, tone, mono, className = "", ...rest }) {
  return /* @__PURE__ */ jsx64("td", { className: cellClass("mui-table__td", { align, tone, mono }, className), ...rest });
}
function nextSort(sort, key) {
  if (sort?.key !== key) return { key, direction: "asc" };
  return sort.direction === "asc" ? { key, direction: "desc" } : null;
}
function SortIcon() {
  return /* @__PURE__ */ jsxs33("svg", { className: "mui-table__sort-icon", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: [
    /* @__PURE__ */ jsx64(
      "path",
      {
        className: "mui-table__sort-asc",
        d: "M5 6.5L8 3.5L11 6.5",
        stroke: "currentColor",
        strokeWidth: "1.75",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }
    ),
    /* @__PURE__ */ jsx64(
      "path",
      {
        className: "mui-table__sort-desc",
        d: "M5 9.5L8 12.5L11 9.5",
        stroke: "currentColor",
        strokeWidth: "1.75",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }
    )
  ] });
}
var SKELETON_WIDTHS = ["72%", "48%", "86%", "60%", "40%"];
function DataTable({
  columns,
  rows,
  rowKey,
  empty = "Nothing to show.",
  onRowClick,
  isRowSelected,
  sort,
  onSortChange,
  selection,
  onSelectionChange,
  rowLabel,
  loading = false,
  loadingRows = 5,
  size = "medium",
  ...tableProps
}) {
  const keys = rows.map(
    (row, index) => typeof rowKey === "function" ? rowKey(row, index) : rowKey != null ? row[rowKey] : index
  );
  const selectable = selection != null;
  const selected = new Set(selection);
  const selectedCount = selectable && !loading ? keys.reduce((n, key) => n + (selected.has(key) ? 1 : 0), 0) : 0;
  const allSelected = keys.length > 0 && selectedCount === keys.length;
  const checkboxSize = size === "large" ? "medium" : "small";
  const checkboxBox = checkboxSize === "small" ? "1rem" : "1.375rem";
  const span = columns.length + (selectable ? 1 : 0);
  const toggleAll = () => {
    if (!selection) return;
    if (allSelected) {
      const visible = new Set(keys);
      onSelectionChange?.(selection.filter((key) => !visible.has(key)));
    } else {
      onSelectionChange?.([...selection, ...keys.filter((key) => !selected.has(key))]);
    }
  };
  const toggleRow = (key) => {
    if (!selection) return;
    onSelectionChange?.(
      selected.has(key) ? selection.filter((k) => k !== key) : [...selection, key]
    );
  };
  let body;
  if (loading) {
    body = Array.from({ length: loadingRows }, (_, r) => /* @__PURE__ */ jsxs33(TableRow, { "aria-hidden": "true", children: [
      selectable && /* @__PURE__ */ jsx64(TableCell, { className: "mui-table__select", children: /* @__PURE__ */ jsx64(Skeleton, { width: checkboxBox, height: checkboxBox, className: "mui-table__skeleton" }) }),
      columns.map((column, c) => /* @__PURE__ */ jsx64(TableCell, { align: column.align, children: /* @__PURE__ */ jsx64(
        Skeleton,
        {
          width: SKELETON_WIDTHS[(r + c) % SKELETON_WIDTHS.length],
          height: "1em",
          className: "mui-table__skeleton"
        }
      ) }, column.key))
    ] }, r));
  } else if (rows.length === 0) {
    body = /* @__PURE__ */ jsx64(TableRow, { children: /* @__PURE__ */ jsx64(TableCell, { colSpan: span, tone: "muted", className: "mui-table__empty", children: empty }) });
  } else {
    body = rows.map((row, index) => {
      const key = keys[index];
      const checked = selectable && selected.has(key);
      return /* @__PURE__ */ jsxs33(
        TableRow,
        {
          selected: checked || isRowSelected?.(row, index),
          interactive: onRowClick != null,
          tabIndex: onRowClick ? 0 : void 0,
          onClick: onRowClick && (() => onRowClick(row, index)),
          onKeyDown: onRowClick && ((event) => {
            if (event.target !== event.currentTarget) return;
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              onRowClick(row, index);
            }
          }),
          children: [
            selectable && /* @__PURE__ */ jsx64(
              TableCell,
              {
                className: "mui-table__select",
                onClick: (event) => {
                  event.stopPropagation();
                  if (event.target === event.currentTarget) toggleRow(key);
                },
                children: /* @__PURE__ */ jsx64(
                  Checkbox,
                  {
                    size: checkboxSize,
                    "aria-label": rowLabel ? rowLabel(row, index) : `Select row ${index + 1}`,
                    checked,
                    onChange: () => toggleRow(key)
                  }
                )
              }
            ),
            columns.map((column) => /* @__PURE__ */ jsx64(TableCell, { align: column.align, tone: column.tone, mono: column.mono, children: column.cell ? column.cell(row, index) : row[column.key] }, column.key))
          ]
        },
        key
      );
    });
  }
  return /* @__PURE__ */ jsxs33(Table, { size, "aria-busy": loading || void 0, ...tableProps, children: [
    /* @__PURE__ */ jsx64(TableHead, { children: /* @__PURE__ */ jsxs33(TableRow, { children: [
      selectable && /* @__PURE__ */ jsx64(TableHeaderCell, { className: "mui-table__select", children: /* @__PURE__ */ jsx64(
        Checkbox,
        {
          size: checkboxSize,
          "aria-label": "Select all rows",
          checked: allSelected,
          indeterminate: selectedCount > 0 && !allSelected,
          disabled: loading || keys.length === 0,
          onChange: toggleAll
        }
      ) }),
      columns.map((column) => {
        const direction = sort?.key === column.key ? sort.direction : void 0;
        return /* @__PURE__ */ jsx64(
          TableHeaderCell,
          {
            align: column.align,
            style: { width: column.width },
            "aria-sort": direction === "asc" ? "ascending" : direction === "desc" ? "descending" : void 0,
            children: column.sortable ? /* @__PURE__ */ jsxs33(
              "button",
              {
                type: "button",
                className: ["mui-table__sort", direction && `mui-table__sort--${direction}`].filter(Boolean).join(" "),
                onClick: () => onSortChange?.(nextSort(sort, column.key)),
                children: [
                  column.header,
                  /* @__PURE__ */ jsx64(SortIcon, {})
                ]
              }
            ) : column.header
          },
          column.key
        );
      })
    ] }) }),
    /* @__PURE__ */ jsx64(TableBody, { children: body })
  ] });
}

// src/components/Prose/Prose.tsx
import { jsx as jsx65 } from "react/jsx-runtime";
var MARKERS = {
  disc: "disc",
  circle: "circle",
  square: "square",
  dash: '"\u2013 "',
  none: "none"
};
function Prose({ as: Tag = "div", marker, className = "", style, ...rest }) {
  const classes = ["mui-prose", className].filter(Boolean).join(" ");
  const markerStyle = marker ? { "--list-marker": MARKERS[marker], ...style } : style;
  return /* @__PURE__ */ jsx65(Tag, { className: classes, style: markerStyle, ...rest });
}

// src/motion.ts
var duration = {
  /** 180ms — state changes: hover, focus, toggles, colour. */
  fast: 0.18,
  /** 300ms — enter / exit: overlays, menus, progress. */
  medium: 0.3,
  /** 400ms — large surfaces, image fade-ins. */
  slow: 0.4,
  /** 800ms — one turn of a loading spinner (loop). */
  spin: 0.8,
  /** 1.5s — one sweep of a skeleton shimmer (loop). */
  shimmer: 1.5,
  /** 40ms — gap between items entering one after another (`staggerChildren`). */
  stagger: 0.04
};
var ease = {
  /** CSS `ease` — state changes (default). */
  standard: [0.25, 0.1, 0.25, 1],
  /** Entering: fast start, soft landing. */
  out: [0.16, 1, 0.3, 1],
  /** Leaving: gentle start, quick exit. */
  in: [0.7, 0, 0.84, 0],
  /** Moving between two places. */
  inOut: [0.65, 0, 0.35, 1],
  /** Light spring as a curve: overshoots ~5% and settles (CSS `--ease-spring`). */
  spring: [0.34, 1.4, 0.64, 1]
};
var motionTokens = {
  duration,
  ease,
  /** Hover / focus / toggle state changes. */
  state: { duration: duration.fast, ease: ease.standard },
  /** Something appearing: menus, toasts, overlays. */
  enter: { duration: duration.medium, ease: ease.out },
  /** Something leaving. Slightly quicker than entering. */
  exit: { duration: duration.fast, ease: ease.in },
  /** Moving or resizing between two positions. */
  move: { duration: duration.medium, ease: ease.inOut },
  /** A real physics spring with a little give — for drags, toggles, playful
   *  arrivals. Settles in about `duration.slow`. */
  spring: { type: "spring", bounce: 0.25, duration: duration.slow }
};

// src/components/Slider/Slider.tsx
import { useRef as useRef13, useState as useState14 } from "react";
import { jsx as jsx66, jsxs as jsxs34 } from "react/jsx-runtime";
var GRIP = /* @__PURE__ */ jsx66("svg", { className: "mui-slider__grip", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ jsx66(
  "path",
  {
    d: "M5.5 5v6M8 5v6M10.5 5v6",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round"
  }
) });
function decimals(n) {
  const text = String(n);
  const dot = text.indexOf(".");
  return dot === -1 ? 0 : text.length - dot - 1;
}
function Slider({
  value: valueProp,
  defaultValue,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  name,
  invalid: invalidProp = false,
  size = "medium",
  disabled = false,
  className = "",
  style,
  "aria-describedby": describedByProp,
  onKeyDown,
  ...rest
}) {
  const { invalid, describedBy } = useFormGroupField(invalidProp, describedByProp);
  const isControlled = valueProp !== void 0;
  const [internal, setInternal] = useState14(() => defaultValue ?? min);
  const values = [isControlled ? valueProp : internal];
  const trackRef = useRef13(null);
  const thumbRefs = useRef13([]);
  const [dragging, setDragging] = useState14(-1);
  const span = max - min || 1;
  const places = Math.max(decimals(step), decimals(min));
  function snap(raw) {
    const stepped = min + Math.round((raw - min) / step) * step;
    const clamped = Math.min(max, Math.max(min, stepped));
    return Number(clamped.toFixed(places));
  }
  function commit(index, next) {
    const snapped = snap(next);
    if (snapped === values[index]) return;
    if (!isControlled) setInternal(snapped);
    onChange?.(snapped);
  }
  const percent = (v) => (Math.min(max, Math.max(min, v)) - min) / span * 100;
  function valueAt(clientX) {
    const track = trackRef.current;
    if (!track) return min;
    const rect = track.getBoundingClientRect();
    const knob = thumbRefs.current[0]?.offsetWidth ?? 0;
    const usable = rect.width - knob;
    const ratio = usable > 0 ? (clientX - rect.left - knob / 2) / usable : 0;
    return min + Math.min(1, Math.max(0, ratio)) * span;
  }
  function nearestThumb(target) {
    let best = 0;
    values.forEach((v, i) => {
      if (Math.abs(v - target) < Math.abs(values[best] - target)) best = i;
    });
    return best;
  }
  function handlePointerDown(event) {
    if (disabled || event.button !== 0) return;
    event.preventDefault();
    const target = valueAt(event.clientX);
    const index = nearestThumb(target);
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(index);
    commit(index, target);
    thumbRefs.current[index]?.focus();
  }
  function handlePointerMove(event) {
    if (dragging === -1) return;
    commit(dragging, valueAt(event.clientX));
  }
  function endDrag(event) {
    if (dragging === -1) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setDragging(-1);
  }
  function handleKeyDown(index, event) {
    onKeyDown?.(event);
    if (event.defaultPrevented || disabled) return;
    const big = Math.max(step, Math.round(span / 10 / step) * step);
    const current = values[index];
    let next;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowUp":
        next = current + step;
        break;
      case "ArrowLeft":
      case "ArrowDown":
        next = current - step;
        break;
      case "PageUp":
        next = current + big;
        break;
      case "PageDown":
        next = current - big;
        break;
      case "Home":
        next = min;
        break;
      case "End":
        next = max;
        break;
      default:
        return;
    }
    event.preventDefault();
    commit(index, next);
  }
  const classes = [
    "mui-slider",
    `mui-slider--${size}`,
    invalid && "mui-slider--invalid",
    disabled && "mui-slider--disabled",
    dragging !== -1 && "mui-slider--dragging",
    className
  ].filter(Boolean).join(" ");
  const fillEnd = percent(values[values.length - 1]);
  return /* @__PURE__ */ jsxs34("div", { className: classes, style, children: [
    /* @__PURE__ */ jsxs34(
      "div",
      {
        ref: trackRef,
        className: "mui-slider__control",
        onPointerDown: handlePointerDown,
        onPointerMove: handlePointerMove,
        onPointerUp: endDrag,
        onPointerCancel: endDrag,
        children: [
          /* @__PURE__ */ jsx66("div", { className: "mui-slider__track", "aria-hidden": "true", children: /* @__PURE__ */ jsx66(
            "div",
            {
              className: "mui-slider__fill",
              style: { "--mui-slider-at": fillEnd / 100 }
            }
          ) }),
          values.map((v, index) => /* @__PURE__ */ jsx66(
            "button",
            {
              ref: (el) => {
                thumbRefs.current[index] = el;
              },
              type: "button",
              className: "mui-slider__thumb",
              role: "slider",
              "aria-valuemin": min,
              "aria-valuemax": max,
              "aria-valuenow": v,
              "aria-orientation": "horizontal",
              "aria-invalid": invalid || void 0,
              "aria-describedby": describedBy,
              disabled,
              style: { "--mui-slider-at": percent(v) / 100 },
              onKeyDown: (event) => handleKeyDown(index, event),
              ...rest,
              children: GRIP
            },
            index
          ))
        ]
      }
    ),
    name != null && /* @__PURE__ */ jsx66("input", { type: "hidden", name, value: values[0] })
  ] });
}

// src/components/Alert/ToneIcon.tsx
import { Fragment as Fragment2, jsx as jsx67, jsxs as jsxs35 } from "react/jsx-runtime";
var PATHS = {
  info: /* @__PURE__ */ jsxs35(Fragment2, { children: [
    /* @__PURE__ */ jsx67("circle", { cx: "8", cy: "8", r: "6.25" }),
    /* @__PURE__ */ jsx67("path", { d: "M8 7.25V11" }),
    /* @__PURE__ */ jsx67("path", { d: "M8 4.9v.1" })
  ] }),
  success: /* @__PURE__ */ jsxs35(Fragment2, { children: [
    /* @__PURE__ */ jsx67("circle", { cx: "8", cy: "8", r: "6.25" }),
    /* @__PURE__ */ jsx67("path", { d: "M5.25 8.25 7.1 10.1 10.75 6" })
  ] }),
  warning: /* @__PURE__ */ jsxs35(Fragment2, { children: [
    /* @__PURE__ */ jsx67("path", { d: "M8 2.25 14.25 13.25H1.75Z" }),
    /* @__PURE__ */ jsx67("path", { d: "M8 6.5v3" }),
    /* @__PURE__ */ jsx67("path", { d: "M8 11.4v.1" })
  ] }),
  error: /* @__PURE__ */ jsxs35(Fragment2, { children: [
    /* @__PURE__ */ jsx67("circle", { cx: "8", cy: "8", r: "6.25" }),
    /* @__PURE__ */ jsx67("path", { d: "M5.9 5.9l4.2 4.2M10.1 5.9l-4.2 4.2" })
  ] })
};
function ToneIcon({ tone, className }) {
  return /* @__PURE__ */ jsx67(
    "svg",
    {
      className,
      viewBox: "0 0 16 16",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: PATHS[tone]
    }
  );
}

// src/components/Alert/Alert.tsx
import { jsx as jsx68, jsxs as jsxs36 } from "react/jsx-runtime";
function Alert({ tone = "info", title, className = "", children, ...rest }) {
  const classes = ["mui-alert", `mui-alert--${tone}`, className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxs36("div", { className: classes, role: tone === "error" ? "alert" : "status", ...rest, children: [
    /* @__PURE__ */ jsx68(ToneIcon, { tone, className: "mui-alert__icon" }),
    /* @__PURE__ */ jsxs36("div", { className: "mui-alert__body", children: [
      title != null && /* @__PURE__ */ jsx68("div", { className: "mui-alert__title", children: title }),
      children
    ] })
  ] });
}

// src/components/Radio/Radio.tsx
import {
  createContext as createContext2,
  useContext as useContext2,
  useState as useState15
} from "react";
import { jsx as jsx69, jsxs as jsxs37 } from "react/jsx-runtime";
var RadioGroupContext = createContext2(null);
function Radio({ label, size, className = "", checked, onChange, ...rest }) {
  const group = useContext2(RadioGroupContext);
  let resolvedName = rest.name;
  let resolvedChecked = checked;
  let resolvedOnChange = onChange;
  if (group) {
    resolvedName = group.name;
    if (rest.value !== void 0) {
      resolvedChecked = group.value === rest.value;
    }
    resolvedOnChange = (event) => {
      group.onChange(event.target.value);
      onChange?.(event);
    };
  }
  const resolvedSize = size ?? group?.size ?? "medium";
  const classes = ["mui-radio", `mui-radio--${resolvedSize}`, className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxs37("label", { className: classes, children: [
    /* @__PURE__ */ jsx69(
      "input",
      {
        type: "radio",
        className: "mui-radio__input",
        ...rest,
        name: resolvedName,
        checked: resolvedChecked,
        onChange: resolvedOnChange
      }
    ),
    /* @__PURE__ */ jsx69("span", { className: "mui-radio__dot", "aria-hidden": "true" }),
    label !== void 0 && /* @__PURE__ */ jsx69("span", { className: "mui-radio__label", children: label })
  ] });
}
function RadioGroup({
  name,
  value,
  defaultValue,
  onChange,
  size,
  invalid: invalidProp = false,
  "aria-describedby": describedByProp,
  children,
  className = "",
  ...rest
}) {
  const { invalid, describedBy } = useFormGroupField(invalidProp, describedByProp);
  const isControlled = value !== void 0;
  const [internalValue, setInternalValue] = useState15(defaultValue);
  const currentValue = isControlled ? value : internalValue;
  const handleChange = (next) => {
    if (!isControlled) {
      setInternalValue(next);
    }
    onChange?.(next);
  };
  const classes = ["mui-radio-group", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsx69(RadioGroupContext.Provider, { value: { name, size, value: currentValue, onChange: handleChange }, children: /* @__PURE__ */ jsx69(
    "div",
    {
      role: "radiogroup",
      className: classes,
      "aria-invalid": invalid || void 0,
      "aria-describedby": describedBy,
      ...rest,
      children
    }
  ) });
}

// src/components/Switch/Switch.tsx
import { jsx as jsx70, jsxs as jsxs38 } from "react/jsx-runtime";
function Switch({ label, size = "medium", className = "", ...rest }) {
  const classes = ["mui-switch", `mui-switch--${size}`, className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxs38("label", { className: classes, children: [
    /* @__PURE__ */ jsx70("input", { className: "mui-switch__input", type: "checkbox", role: "switch", ...rest }),
    /* @__PURE__ */ jsx70("span", { className: "mui-switch__track", "aria-hidden": "true", children: /* @__PURE__ */ jsx70("span", { className: "mui-switch__thumb", children: /* @__PURE__ */ jsxs38("svg", { className: "mui-switch__icon", viewBox: "0 0 16 16", fill: "none", children: [
      /* @__PURE__ */ jsx70(
        "path",
        {
          className: "mui-switch__tick",
          d: "M3.5 8.5L6.5 11.5L12.5 4.5",
          stroke: "currentColor",
          strokeWidth: "2",
          strokeLinecap: "round",
          strokeLinejoin: "round"
        }
      ),
      /* @__PURE__ */ jsx70(
        "path",
        {
          className: "mui-switch__x",
          d: "M4.75 4.75L11.25 11.25M11.25 4.75L4.75 11.25",
          stroke: "currentColor",
          strokeWidth: "2",
          strokeLinecap: "round"
        }
      )
    ] }) }) }),
    label != null && /* @__PURE__ */ jsx70("span", { className: "mui-switch__label", children: label })
  ] });
}

// src/components/MaskedIcon/MaskedIcon.tsx
import { jsx as jsx71 } from "react/jsx-runtime";
var toDimension = (value) => typeof value === "number" ? `${value}px` : value;
function MaskedIcon({
  src,
  size = 24,
  badge = false,
  label,
  className = "",
  style,
  ...rest
}) {
  const classes = ["mui-masked-icon", badge && "mui-masked-icon--badge", className].filter(Boolean).join(" ");
  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  const mergedStyle = {
    ...style,
    ["--mui-masked-icon-size"]: toDimension(size),
    ["--mui-masked-icon-src"]: `url("${src}")`
  };
  return /* @__PURE__ */ jsx71("span", { className: classes, style: mergedStyle, ...a11y, ...rest, children: /* @__PURE__ */ jsx71("span", { className: "mui-masked-icon__glyph" }) });
}

// src/components/SearchBar/SearchBar.tsx
import { useState as useState17, useEffect as useEffect14, useRef as useRef14, useMemo, useId as useId3 } from "react";

// src/components/SearchBar/SuggestionMenu.tsx
import { useState as useState16 } from "react";

// src/components/SearchBar/SuggestionItem.tsx
import { jsx as jsx72, jsxs as jsxs39 } from "react/jsx-runtime";
var TYPE_LABEL = {
  artist: "Artist",
  shop: "Shop",
  location: "Location"
};
function ArtistsIcon(props) {
  return /* @__PURE__ */ jsxs39("svg", { viewBox: "0 0 40 40", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...props, children: [
    /* @__PURE__ */ jsxs39("g", { clipPath: "url(#mui-sugg-artist-clip)", children: [
      /* @__PURE__ */ jsx72("circle", { cx: "20.5", cy: "12.5", r: "9", stroke: "currentColor", strokeWidth: "3" }),
      /* @__PURE__ */ jsx72(
        "path",
        {
          d: "M8.24856 26.6286L5.04856 34.6286C4.78581 35.2855 5.26957 36 5.97703 36H35.023C35.7304 36 36.2142 35.2855 35.9514 34.6286L32.7514 26.6286C32.5996 26.249 32.2319 26 31.823 26H9.17703C8.76813 26 8.40042 26.249 8.24856 26.6286Z",
          stroke: "currentColor",
          strokeWidth: "3",
          strokeLinejoin: "bevel"
        }
      )
    ] }),
    /* @__PURE__ */ jsx72("defs", { children: /* @__PURE__ */ jsx72("clipPath", { id: "mui-sugg-artist-clip", children: /* @__PURE__ */ jsx72("rect", { width: "40", height: "40", fill: "white" }) }) })
  ] });
}
function ShopsIcon(props) {
  return /* @__PURE__ */ jsxs39("svg", { viewBox: "0 0 40 40", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...props, children: [
    /* @__PURE__ */ jsx72("g", { clipPath: "url(#mui-sugg-shop-clip)", children: /* @__PURE__ */ jsx72(
      "path",
      {
        fillRule: "evenodd",
        clipRule: "evenodd",
        d: "M4.97 12.7062C4.67762 12.889 4.5 13.2095 4.5 13.5542V35C4.5 35.5523 4.94772 36 5.5 36H14.5C15.0523 36 15.5 35.5523 15.5 35V22C15.5 21.4477 15.9477 21 16.5 21H25C25.5523 21 26 21.4477 26 22V35C26 35.5523 26.4477 36 27 36H35.5C36.0523 36 36.5 35.5523 36.5 35V13.5542C36.5 13.2095 36.3224 12.889 36.03 12.7062L21.03 3.33125C20.7057 3.12858 20.2943 3.12858 19.97 3.33125L4.97 12.7062Z",
        stroke: "currentColor",
        strokeWidth: "3",
        strokeLinejoin: "bevel"
      }
    ) }),
    /* @__PURE__ */ jsx72("defs", { children: /* @__PURE__ */ jsx72("clipPath", { id: "mui-sugg-shop-clip", children: /* @__PURE__ */ jsx72("rect", { width: "40", height: "40", fill: "white" }) }) })
  ] });
}
function LocationIcon(props) {
  return /* @__PURE__ */ jsx72("svg", { viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...props, children: /* @__PURE__ */ jsx72(
    "path",
    {
      d: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z",
      fill: "currentColor"
    }
  ) });
}
function TypeIcon({ type }) {
  const className = "mui-suggestion-item__icon";
  if (type === "artist") return /* @__PURE__ */ jsx72(ArtistsIcon, { className, "aria-hidden": "true" });
  if (type === "shop") return /* @__PURE__ */ jsx72(ShopsIcon, { className, "aria-hidden": "true" });
  return /* @__PURE__ */ jsx72(LocationIcon, { className, "aria-hidden": "true" });
}
function SuggestionItem({
  suggestion,
  active = false,
  onSelect,
  id,
  showTypeBadge = false
}) {
  const { type, label, detail, artistCount } = suggestion;
  return /* @__PURE__ */ jsxs39(
    "li",
    {
      id,
      role: "option",
      "aria-selected": active,
      className: `mui-suggestion-item${active ? " mui-suggestion-item--active" : ""}`,
      "data-suggestion-type": type,
      onMouseDown: (e) => {
        e.preventDefault();
        onSelect?.(suggestion);
      },
      onTouchEnd: (e) => {
        e.preventDefault();
        onSelect?.(suggestion);
      },
      children: [
        /* @__PURE__ */ jsx72(TypeIcon, { type }),
        /* @__PURE__ */ jsx72("span", { className: "mui-suggestion-item__label", children: label }),
        detail && /* @__PURE__ */ jsx72("span", { className: "mui-suggestion-item__detail", children: detail }),
        type === "location" && artistCount !== void 0 && /* @__PURE__ */ jsxs39("span", { className: "mui-suggestion-item__count", children: [
          artistCount,
          " ",
          artistCount === 1 ? "artist" : "artists"
        ] }),
        showTypeBadge && /* @__PURE__ */ jsx72("span", { className: "mui-suggestion-item__badge", children: TYPE_LABEL[type] })
      ]
    }
  );
}

// src/components/SearchBar/SuggestionMenu.tsx
import { jsx as jsx73 } from "react/jsx-runtime";
function SuggestionMenu({
  items,
  activeIndex = -1,
  onSelect,
  id,
  itemIdPrefix = "suggestion",
  emptyLabel,
  showTypeBadge = false,
  className,
  "aria-label": ariaLabel = "Suggestions"
}) {
  if (items.length === 0) {
    return emptyLabel ? /* @__PURE__ */ jsx73("div", { className: "mui-suggestion-menu__empty", role: "status", children: emptyLabel }) : null;
  }
  return /* @__PURE__ */ jsx73(
    "ul",
    {
      id,
      role: "listbox",
      "aria-label": ariaLabel,
      className: `mui-suggestion-menu${className ? ` ${className}` : ""}`,
      children: items.map((suggestion, index) => /* @__PURE__ */ jsx73(
        SuggestionItem,
        {
          id: `${itemIdPrefix}-${index}`,
          suggestion,
          active: index === activeIndex,
          onSelect: () => onSelect(suggestion, index),
          showTypeBadge
        },
        `${suggestion.type}-${suggestion.id ?? suggestion.label}-${index}`
      ))
    }
  );
}
function useSuggestionNav({ count, onSelect, onClose }) {
  const [activeIndex, setActiveIndex] = useState16(-1);
  const onKeyDown = (e) => {
    if (count === 0) return;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActiveIndex((i) => (i + 1) % count);
        break;
      case "ArrowUp":
        e.preventDefault();
        setActiveIndex((i) => i <= 0 ? count - 1 : i - 1);
        break;
      case "Enter":
        if (activeIndex >= 0) {
          e.preventDefault();
          onSelect(activeIndex);
        }
        break;
      case "Escape":
        setActiveIndex(-1);
        onClose?.();
        break;
    }
  };
  return { activeIndex, setActiveIndex, onKeyDown };
}

// src/components/SearchBar/SearchBar.tsx
import { jsx as jsx74, jsxs as jsxs40 } from "react/jsx-runtime";
function SearchBar({
  onSearch,
  suggestions = [],
  onSelectSuggestion,
  value,
  onValueChange,
  size = "medium",
  debug = false,
  placeholder = "Search by artist, shop, city, or country...",
  keepOpen = false,
  className,
  ...inputProps
}) {
  const menuId = `mui-search-suggestions-${useId3().replace(/:/g, "")}`;
  const named = inputProps.id || inputProps["aria-label"] || inputProps["aria-labelledby"];
  const [internalQuery, setInternalQuery] = useState17(keepOpen ? "test" : "");
  const query = value !== void 0 ? value : internalQuery;
  const setQuery = (next) => {
    if (value === void 0) setInternalQuery(next);
    onValueChange?.(next);
  };
  const [showSuggestions, setShowSuggestions] = useState17(keepOpen);
  const [highlightedIndex, setHighlightedIndex] = useState17(-1);
  const wrapperRef = useRef14(null);
  const inputRef = useRef14(null);
  const filteredSuggestions = useMemo(() => {
    if (keepOpen && !query.trim()) {
      const allSuggestions = suggestions.slice(0, 20);
      const grouped2 = { artist: [], shop: [], location: [] };
      allSuggestions.forEach((suggestion) => {
        grouped2[suggestion.type]?.push(suggestion);
      });
      return [...grouped2.artist, ...grouped2.shop, ...grouped2.location];
    }
    if (!query.trim()) return [];
    const normalizedQuery = query.toLowerCase().trim().replace(/^@/, "");
    if (!normalizedQuery) return [];
    const filtered = suggestions.filter((suggestion) => {
      const labelMatch = suggestion.label.toLowerCase().includes(normalizedQuery);
      const detailMatch = suggestion.detail?.toLowerCase().includes(normalizedQuery);
      return labelMatch || detailMatch;
    });
    const grouped = { artist: [], shop: [], location: [] };
    filtered.forEach((suggestion) => {
      grouped[suggestion.type]?.push(suggestion);
    });
    return [...grouped.artist, ...grouped.shop, ...grouped.location];
  }, [query, suggestions, keepOpen]);
  useEffect14(() => {
    if (keepOpen) return;
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setShowSuggestions(false);
        setHighlightedIndex(-1);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [keepOpen]);
  useEffect14(() => {
    if (highlightedIndex >= 0) {
      document.getElementById(`${menuId}-${highlightedIndex}`)?.scrollIntoView({ block: "nearest" });
    }
  }, [highlightedIndex, menuId]);
  useEffect14(() => {
    if (query.trim() && filteredSuggestions.length > 0) {
      setHighlightedIndex(0);
    } else if (query.trim()) {
      setHighlightedIndex(-1);
    }
  }, [query, filteredSuggestions.length]);
  const handleInputChange = (e) => {
    const newQuery = e.target.value;
    setQuery(newQuery);
    if (newQuery.trim()) {
      setShowSuggestions(true);
    } else if (keepOpen) {
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
      setHighlightedIndex(-1);
    }
  };
  const selectSuggestion = (suggestion) => {
    setQuery(suggestion.label);
    if (!keepOpen) {
      setShowSuggestions(false);
      setHighlightedIndex(-1);
    }
    if (onSelectSuggestion) {
      onSelectSuggestion(suggestion);
    } else {
      onSearch?.(suggestion.label);
    }
  };
  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown" && showSuggestions && filteredSuggestions.length > 0) {
      e.preventDefault();
      setHighlightedIndex(
        (prev) => prev < filteredSuggestions.length - 1 ? prev + 1 : 0
      );
      return;
    }
    if (e.key === "ArrowUp" && showSuggestions && filteredSuggestions.length > 0) {
      e.preventDefault();
      setHighlightedIndex(
        (prev) => prev > 0 ? prev - 1 : filteredSuggestions.length - 1
      );
      return;
    }
    if (e.key === "Enter") {
      e.preventDefault();
      if (showSuggestions && filteredSuggestions.length > 0) {
        const index = highlightedIndex >= 0 ? highlightedIndex : 0;
        selectSuggestion(filteredSuggestions[index]);
      } else if (query.trim() !== "") {
        onSearch?.(query);
        setShowSuggestions(false);
      }
      return;
    }
    if (e.key === "Escape") {
      if (!keepOpen) {
        setShowSuggestions(false);
        setHighlightedIndex(-1);
        inputRef.current?.blur();
      }
    }
  };
  const handleInputFocus = () => {
    if (query.trim() || keepOpen) {
      setShowSuggestions(true);
    }
  };
  const classes = [
    "mui-search-bar",
    `mui-search-bar--${size}`,
    keepOpen && "mui-search-bar--keep-open",
    className
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsx74(
    "div",
    {
      className: classes,
      ref: wrapperRef,
      "data-debug": debug ? "true" : void 0,
      "data-keep-open": keepOpen ? "true" : void 0,
      "data-testid": "search-bar",
      children: /* @__PURE__ */ jsxs40("div", { className: "mui-search-bar__wrapper", children: [
        /* @__PURE__ */ jsx74(
          "span",
          {
            className: `mui-search-bar__icon mui-search-bar__icon--${size}`,
            "aria-hidden": "true",
            children: /* @__PURE__ */ jsx74(SearchIcon, {})
          }
        ),
        /* @__PURE__ */ jsx74(
          "input",
          {
            "aria-label": named ? void 0 : "Search",
            ...inputProps,
            ref: inputRef,
            type: "text",
            value: query,
            onChange: handleInputChange,
            onKeyDown: handleKeyDown,
            onFocus: handleInputFocus,
            placeholder,
            className: "mui-search-bar__input",
            role: "combobox",
            "aria-autocomplete": "list",
            "aria-expanded": showSuggestions,
            "aria-controls": menuId,
            "aria-activedescendant": showSuggestions && highlightedIndex >= 0 && highlightedIndex < filteredSuggestions.length ? `${menuId}-${highlightedIndex}` : void 0,
            "data-testid": "search-input"
          }
        ),
        query && /* @__PURE__ */ jsx74(
          "button",
          {
            className: "mui-search-bar__clear",
            onClick: () => {
              setQuery("");
              setShowSuggestions(false);
              setHighlightedIndex(-1);
              inputRef.current?.focus();
            },
            "aria-label": "Clear search",
            type: "button",
            children: /* @__PURE__ */ jsxs40(
              "svg",
              {
                viewBox: "0 0 16 16",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.5",
                strokeLinecap: "round",
                children: [
                  /* @__PURE__ */ jsx74("line", { x1: "4", y1: "4", x2: "12", y2: "12" }),
                  /* @__PURE__ */ jsx74("line", { x1: "12", y1: "4", x2: "4", y2: "12" })
                ]
              }
            )
          }
        ),
        showSuggestions && filteredSuggestions.length > 0 && /* @__PURE__ */ jsx74(
          SuggestionMenu,
          {
            id: menuId,
            className: "mui-search-bar__menu",
            itemIdPrefix: menuId,
            items: filteredSuggestions,
            activeIndex: highlightedIndex,
            onSelect: selectSuggestion,
            showTypeBadge: debug
          }
        )
      ] })
    }
  );
}

// src/components/SearchBar/sample-data.ts
var sampleSuggestions = [
  { type: "artist", label: "Dmitriy Samohin", detail: "@dmitriysamohin", id: 1 },
  { type: "artist", label: "Nikko Hurtado", detail: "@nikkohurtado", id: 2 },
  { type: "artist", label: "Kari Barba", detail: "@karibarba", id: 3 },
  { type: "shop", label: "Black Anchor Collective", detail: "Hesperia, CA", id: 4 },
  { type: "shop", label: "Elektric Revival", detail: "Austin, TX", id: 5 },
  { type: "location", label: "Los Angeles", artistCount: 128 },
  { type: "location", label: "London", artistCount: 64 },
  { type: "location", label: "Tokyo", artistCount: 1 }
];

// src/components/List/List.tsx
import { Fragment as Fragment3, jsx as jsx75, jsxs as jsxs41 } from "react/jsx-runtime";
function List({ className = "", children, ...rest }) {
  return /* @__PURE__ */ jsx75("div", { role: "list", className: ["mui-list", className].filter(Boolean).join(" "), ...rest, children });
}
function ListRow({
  variant = "compact",
  href,
  start,
  title,
  description,
  end,
  active = false,
  className = "",
  children,
  ...rest
}) {
  const classes = [
    "mui-list-row",
    `mui-list-row--${variant}`,
    active && "mui-list-row--active",
    className
  ].filter(Boolean).join(" ");
  const inner = /* @__PURE__ */ jsxs41(Fragment3, { children: [
    start != null && /* @__PURE__ */ jsx75("div", { className: "mui-list-row__start", children: start }),
    /* @__PURE__ */ jsxs41("div", { className: "mui-list-row__text", children: [
      /* @__PURE__ */ jsx75("span", { className: "mui-list-row__title", children: title }),
      description != null && /* @__PURE__ */ jsx75("span", { className: "mui-list-row__description", children: description })
    ] }),
    (end != null || children != null) && /* @__PURE__ */ jsxs41("div", { className: "mui-list-row__end", children: [
      end,
      children
    ] })
  ] });
  if (href != null) {
    return /* @__PURE__ */ jsx75("div", { role: "listitem", children: /* @__PURE__ */ jsx75(
      "a",
      {
        className: classes,
        href,
        "aria-current": active ? "page" : void 0,
        ...rest,
        children: inner
      }
    ) });
  }
  return /* @__PURE__ */ jsx75("div", { role: "listitem", className: classes, ...rest, children: inner });
}

// src/components/SegmentedControl/SegmentedControl.tsx
import { useRef as useRef15 } from "react";
import { jsx as jsx76, jsxs as jsxs42 } from "react/jsx-runtime";
function SegmentedControl({
  options,
  value,
  onChange,
  size = "medium",
  "aria-label": ariaLabel,
  fullWidth = false,
  className = ""
}) {
  const refs = useRef15([]);
  const selectedIndex = options.findIndex((o) => o.value === value);
  function move2(to) {
    const n = options.length;
    const next = (to % n + n) % n;
    refs.current[next]?.focus();
    onChange(options[next].value);
  }
  function onKeyDown(e, i) {
    switch (e.key) {
      case "ArrowRight":
      case "ArrowDown":
        e.preventDefault();
        move2(i + 1);
        break;
      case "ArrowLeft":
      case "ArrowUp":
        e.preventDefault();
        move2(i - 1);
        break;
      case "Home":
        e.preventDefault();
        move2(0);
        break;
      case "End":
        e.preventDefault();
        move2(options.length - 1);
        break;
    }
  }
  const classes = [
    "mui-segmented",
    `mui-segmented--${size}`,
    fullWidth && "mui-segmented--full",
    className
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsx76("div", { className: classes, role: "radiogroup", "aria-label": ariaLabel, children: options.map((opt, i) => {
    const selected = opt.value === value;
    const tabbable = selected || selectedIndex === -1 && i === 0;
    return /* @__PURE__ */ jsxs42(
      "button",
      {
        ref: (el) => {
          refs.current[i] = el;
        },
        type: "button",
        role: "radio",
        "aria-checked": selected,
        tabIndex: tabbable ? 0 : -1,
        className: `mui-segmented__option${selected ? " mui-segmented__option--selected" : ""}`,
        onClick: () => onChange(opt.value),
        onKeyDown: (e) => onKeyDown(e, i),
        children: [
          opt.icon != null && /* @__PURE__ */ jsx76("span", { className: "mui-segmented__icon", "aria-hidden": "true", children: opt.icon }),
          /* @__PURE__ */ jsx76("span", { className: "mui-segmented__label", children: opt.label })
        ]
      },
      opt.value
    );
  }) });
}

// src/components/Timeline/Timeline.tsx
import {
  useEffect as useEffect15,
  useRef as useRef16
} from "react";
import { jsx as jsx77, jsxs as jsxs43 } from "react/jsx-runtime";
function Timeline({
  variant = "rail",
  card = false,
  endCap = false,
  progress = false,
  reveal = false,
  className = "",
  children,
  ...rest
}) {
  const ref = useRef16(null);
  useEffect15(() => {
    const root = ref.current;
    if (!progress || !root) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const dots = root.querySelectorAll(":scope > li > .mui-timeline__dot");
      if (!dots.length) return;
      const box = root.getBoundingClientRect();
      const centre = (d) => {
        const r = d.getBoundingClientRect();
        return r.top + r.height / 2;
      };
      const start = centre(dots[0]);
      const end = centre(dots[dots.length - 1]);
      const edge = window.innerHeight / 2;
      root.style.setProperty("--mui-timeline-fill-top", `${start - box.top}px`);
      root.style.setProperty("--mui-timeline-fill", `${Math.max(0, Math.min(edge, end) - start)}px`);
      dots.forEach((d) => d.classList.toggle("mui-timeline__dot--active", centre(d) <= edge));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true, capture: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule, { capture: true });
      window.removeEventListener("resize", schedule);
    };
  }, [progress, children]);
  useEffect15(() => {
    const root = ref.current;
    if (!reveal || !root || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = [...root.querySelectorAll(":scope > .mui-timeline__item")];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("mui-timeline__item--visible");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
    );
    for (const item of items) {
      if (item.getBoundingClientRect().top < window.innerHeight) {
        item.classList.add("mui-timeline__item--visible");
      } else {
        io.observe(item);
      }
    }
    root.classList.add("mui-timeline--reveal");
    return () => {
      io.disconnect();
      root.classList.remove("mui-timeline--reveal");
    };
  }, [reveal, children]);
  const classes = ["mui-timeline", `mui-timeline--${variant}`, card && "mui-timeline--card", progress && "mui-timeline--progress", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxs43("ol", { ref, className: classes, ...rest, children: [
    children,
    endCap && /* @__PURE__ */ jsx77("li", { className: "mui-timeline__cap", "aria-hidden": "true", children: /* @__PURE__ */ jsx77("span", { className: "mui-timeline__dot mui-timeline__dot--minor" }) })
  ] });
}
function TimelineItem({
  title,
  titleAs: Title = "h3",
  href,
  meta,
  weight = "minor",
  icon,
  className = "",
  children,
  ...rest
}) {
  const classes = ["mui-timeline__item", `mui-timeline__item--${weight}`, className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxs43("li", { className: classes, ...rest, children: [
    /* @__PURE__ */ jsx77("span", { className: `mui-timeline__dot mui-timeline__dot--${weight}`, "aria-hidden": "true", children: weight === "major" && icon }),
    /* @__PURE__ */ jsxs43("div", { className: "mui-timeline__content", children: [
      /* @__PURE__ */ jsx77(Title, { className: "mui-timeline__title", children: href ? /* @__PURE__ */ jsx77("a", { className: "mui-timeline__link", href, children: title }) : title }),
      meta != null && /* @__PURE__ */ jsx77("p", { className: "mui-timeline__meta", children: meta }),
      children != null && /* @__PURE__ */ jsx77("div", { className: "mui-timeline__body", children })
    ] })
  ] });
}

// src/components/Toast/Toast.tsx
import { useEffect as useEffect16, useState as useState18, useSyncExternalStore } from "react";
import { createPortal as createPortal3 } from "react-dom";
import { jsx as jsx78, jsxs as jsxs44 } from "react/jsx-runtime";
var STORE_KEY = "__manhartUiToastStore";
var store = globalThis[STORE_KEY] ?? (globalThis[STORE_KEY] = { records: [], counter: 0, listeners: /* @__PURE__ */ new Set() });
var EMPTY = [];
function emit(next) {
  store.records = next;
  store.listeners.forEach((listener) => listener());
}
function subscribe(listener) {
  store.listeners.add(listener);
  return () => {
    store.listeners.delete(listener);
  };
}
function show(message, options = {}) {
  const { id: givenId, ...rest } = options;
  const id = givenId ?? `mui-toast-${++store.counter}`;
  const existing = store.records.find((r) => r.id === id && !r.closing);
  if (existing) {
    emit(store.records.map((r) => r.id === id ? { ...r, ...rest, message, tone: rest.tone ?? r.tone, version: r.version + 1 } : r));
  } else {
    emit([...store.records, { ...rest, id, message, tone: rest.tone ?? "neutral", version: 0, closing: false }]);
  }
  return id;
}
function close(id, reason) {
  const record = store.records.find((r) => r.id === id);
  if (!record || record.closing) return;
  emit(store.records.map((r) => r.id === id ? { ...r, closing: true } : r));
  record.onDismiss?.(reason);
}
function remove(id) {
  emit(store.records.filter((r) => r.id !== id));
}
var withTone = (tone) => (message, options) => show(message, { ...options, tone });
var toast = Object.assign(show, {
  info: withTone("info"),
  success: withTone("success"),
  warning: withTone("warning"),
  error: withTone("error"),
  /** Spinner, never times out. Turn it into a result with `toast.update(id, …)`. */
  loading: withTone("loading"),
  /** Change a live toast (message, tone, action…); its timer restarts. */
  update(id, patch) {
    const record = store.records.find((r) => r.id === id && !r.closing);
    if (!record) return;
    const { message, ...options } = patch;
    show(message ?? record.message, { ...options, id });
  },
  /** Close one toast, or every toast when called without an id. */
  dismiss(id) {
    if (id) close(id, "dismiss");
    else store.records.forEach((r) => close(r.id, "dismiss"));
  }
});
function durationOf(record) {
  if (record.tone === "loading") return Infinity;
  return record.duration ?? (record.action ? 8e3 : 5e3);
}
var POSITIONS = ["bottom-left", "bottom-center", "bottom-right"];
function Toaster({ position = "bottom-right", max = 3, label = "Notifications", className = "" }) {
  const items = useSyncExternalStore(subscribe, () => store.records, () => EMPTY);
  const [mounted, setMounted] = useState18(false);
  const [hidden, setHidden] = useState18(false);
  const [pausedAt, setPausedAt] = useState18(null);
  const [narrow, setNarrow] = useState18(false);
  useEffect16(() => {
    setMounted(true);
    const phone = window.matchMedia("(max-width: 640px)");
    const onPhone = () => setNarrow(phone.matches);
    onPhone();
    phone.addEventListener("change", onPhone);
    const onVisibility = () => setHidden(document.hidden);
    const onKey = (event) => {
      if (!event.altKey || event.code !== "KeyT") return;
      const toasts = document.querySelectorAll(".mui-toaster .mui-toast:not(.mui-toast--closing)");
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
  return createPortal3(
    /* @__PURE__ */ jsx78("section", { className: ["mui-toaster", className].filter(Boolean).join(" "), "aria-label": label, children: POSITIONS.map((pos) => {
      const visible = items.filter((r) => (narrow ? "bottom-center" : r.position ?? position) === pos).slice(0, max);
      return /* @__PURE__ */ jsx78(
        "ol",
        {
          className: `mui-toaster__list mui-toaster__list--${pos}`,
          "aria-live": "polite",
          onMouseEnter: () => setPausedAt(pos),
          onMouseLeave: (event) => {
            if (!event.currentTarget.contains(document.activeElement)) setPausedAt((p) => p === pos ? null : p);
          },
          onFocus: () => setPausedAt(pos),
          onBlur: (event) => {
            if (!event.currentTarget.contains(event.relatedTarget) && !event.currentTarget.matches(":hover"))
              setPausedAt((p) => p === pos ? null : p);
          },
          children: visible.map((record) => /* @__PURE__ */ jsx78(ToastItem, { record, paused: hidden || pausedAt === pos }, record.id))
        },
        pos
      );
    }) }),
    document.body
  );
}
function ToastItem({ record, paused }) {
  const { id, tone, message, description, icon, action, link, dismissible = true, closing } = record;
  const duration2 = durationOf(record);
  const timed = Number.isFinite(duration2);
  const countdown = timed && (record.countdown ?? Boolean(action));
  useEffect16(() => {
    if (!closing) return;
    const timer = window.setTimeout(() => remove(id), 400);
    return () => window.clearTimeout(timer);
  }, [closing, id]);
  const glyph = icon === false ? null : icon !== void 0 ? /* @__PURE__ */ jsx78("span", { className: "mui-toast__icon", "aria-hidden": "true", children: icon }) : tone === "loading" ? /* @__PURE__ */ jsxs44("svg", { className: "mui-toast__icon mui-toast__spinner", viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", "aria-hidden": "true", children: [
    /* @__PURE__ */ jsx78("circle", { cx: "8", cy: "8", r: "6.25", opacity: "0.25" }),
    /* @__PURE__ */ jsx78("path", { d: "M8 1.75A6.25 6.25 0 0 1 14.25 8" })
  ] }) : tone === "neutral" ? null : /* @__PURE__ */ jsx78(ToneIcon, { tone, className: "mui-toast__icon" });
  const classes = ["mui-toast", `mui-toast--${tone}`, closing && "mui-toast--closing"].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxs44(
    "li",
    {
      className: classes,
      role: tone === "error" || tone === "warning" ? "alert" : "status",
      "aria-atomic": "true",
      tabIndex: -1,
      onAnimationEnd: (event) => {
        if (closing && event.target === event.currentTarget) remove(id);
      },
      children: [
        glyph,
        /* @__PURE__ */ jsxs44("div", { className: "mui-toast__body", children: [
          /* @__PURE__ */ jsx78("div", { className: "mui-toast__message", children: message }),
          description != null && /* @__PURE__ */ jsx78("div", { className: "mui-toast__description", children: description })
        ] }),
        (link || action) && /* @__PURE__ */ jsxs44("div", { className: "mui-toast__actions", children: [
          link && /* @__PURE__ */ jsx78(TextLink, { className: "mui-toast__link", href: link.href, target: link.target, rel: link.rel ?? (link.target === "_blank" ? "noopener noreferrer" : void 0), children: link.label }),
          action && /* @__PURE__ */ jsx78(
            Button,
            {
              size: "small",
              variant: "secondary",
              onClick: (event) => {
                action.onClick(event);
                if (action.dismiss !== false) close(id, "action");
              },
              children: action.label
            }
          )
        ] }),
        dismissible && /* @__PURE__ */ jsx78("button", { type: "button", className: "mui-toast__close", "aria-label": "Dismiss notification", onClick: () => close(id, "close"), children: /* @__PURE__ */ jsx78(CloseIcon, { size: 14 }) }),
        timed && !closing && // The timer *is* this animation: pausing it pauses the toast, its end closes it.
        /* @__PURE__ */ jsx78(
          "span",
          {
            className: ["mui-toast__timer", countdown && "mui-toast__timer--visible"].filter(Boolean).join(" "),
            style: { animationDuration: `${duration2}ms`, animationPlayState: paused ? "paused" : "running" },
            onAnimationEnd: (event) => {
              event.stopPropagation();
              close(id, "timeout");
            },
            "aria-hidden": "true"
          },
          record.version
        )
      ]
    }
  );
}

// src/components/Tooltip/Tooltip.tsx
import { Children, cloneElement, isValidElement, useEffect as useEffect18, useId as useId4, useRef as useRef17, useState as useState19 } from "react";
import { createPortal as createPortal4 } from "react-dom";

// src/lib/anchor.ts
import { useEffect as useEffect17, useLayoutEffect as useLayoutEffect2 } from "react";
var EDGE = 8;
var OPPOSITE = { top: "bottom", bottom: "top", left: "right", right: "left" };
function place(trigger, floating, preferred, align, gap) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const fits = (side2) => side2 === "top" ? trigger.top - gap - floating.height >= EDGE : side2 === "bottom" ? trigger.bottom + gap + floating.height <= vh - EDGE : side2 === "left" ? trigger.left - gap - floating.width >= EDGE : trigger.right + gap + floating.width <= vw - EDGE;
  const side = fits(preferred) || !fits(OPPOSITE[preferred]) ? preferred : OPPOSITE[preferred];
  const vertical = side === "top" || side === "bottom";
  const cross = (start, length, size) => align === "start" ? start : align === "end" ? start + length - size : start + (length - size) / 2;
  const clamp = (value, size, max) => Math.min(Math.max(value, EDGE), max - size - EDGE);
  if (vertical) {
    const top = side === "top" ? trigger.top - gap - floating.height : trigger.bottom + gap;
    return { side, top, left: clamp(cross(trigger.left, trigger.width, floating.width), floating.width, vw) };
  }
  const left = side === "left" ? trigger.left - gap - floating.width : trigger.right + gap;
  return { side, left, top: clamp(cross(trigger.top, trigger.height, floating.height), floating.height, vh) };
}
var useIsoLayoutEffect2 = typeof window === "undefined" ? useEffect17 : useLayoutEffect2;
var chain = (theirs, ours) => (event) => {
  theirs?.(event);
  ours(event);
};

// src/components/Tooltip/Tooltip.tsx
import { Fragment as Fragment4, jsx as jsx79, jsxs as jsxs45 } from "react/jsx-runtime";
var GAP = 8;
var CLOSE_GRACE = 100;
var SKIP_WINDOW = 300;
var lastClosedAt = 0;
var openTooltips = /* @__PURE__ */ new Set();
function Tooltip({
  content,
  shortcut,
  placement = "top",
  align = "center",
  delay = 300,
  open: openProp,
  onOpenChange,
  disabled = false,
  className = "",
  children
}) {
  const id = `mui-tooltip-${useId4().replace(/:/g, "")}`;
  const [openState, setOpenState] = useState19(false);
  const open = !disabled && (openProp ?? openState);
  const [mounted, setMounted] = useState19(false);
  const [position, setPosition] = useState19(null);
  const trigger = useRef17(null);
  const tip = useRef17(null);
  const timer = useRef17(void 0);
  useEffect18(() => setMounted(true), []);
  useEffect18(() => () => window.clearTimeout(timer.current), []);
  const setOpen = (next) => {
    if (openProp === void 0) setOpenState(next);
    onOpenChange?.(next);
  };
  const show2 = (immediate) => {
    window.clearTimeout(timer.current);
    if (open) return;
    if (immediate || openTooltips.size > 0 || Date.now() - lastClosedAt < SKIP_WINDOW) setOpen(true);
    else timer.current = window.setTimeout(() => setOpen(true), delay);
  };
  const hide = (immediate) => {
    window.clearTimeout(timer.current);
    if (!open) return;
    if (immediate) setOpen(false);
    else timer.current = window.setTimeout(() => setOpen(false), CLOSE_GRACE);
  };
  const closeNow = useRef17(() => {
  });
  closeNow.current = () => hide(true);
  useEffect18(() => {
    if (!open) return;
    const close2 = () => closeNow.current();
    openTooltips.forEach((other) => other());
    openTooltips.add(close2);
    return () => {
      openTooltips.delete(close2);
      lastClosedAt = Date.now();
    };
  }, [open]);
  useIsoLayoutEffect2(() => {
    if (!open) {
      setPosition(null);
      return;
    }
    let frame = 0;
    const update = () => {
      if (!trigger.current || !tip.current) return;
      setPosition(place(trigger.current.getBoundingClientRect(), tip.current.getBoundingClientRect(), placement, align, GAP));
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
  }, [open, placement, align, content, shortcut]);
  useEffect18(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key === "Escape") hide(true);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });
  const child = Children.only(children);
  if (!isValidElement(child)) return children;
  const props = child.props;
  const redundant = typeof content === "string" && props["aria-label"] === content;
  const describedBy = [props["aria-describedby"], open && !redundant ? id : null].filter(Boolean).join(" ") || void 0;
  const triggerProps = {
    "aria-describedby": describedBy,
    onPointerEnter: chain(props.onPointerEnter, (event) => {
      if (event.pointerType === "touch") return;
      trigger.current = event.currentTarget;
      show2(false);
    }),
    onPointerLeave: chain(props.onPointerLeave, (event) => {
      if (event.pointerType !== "touch") hide(false);
    }),
    onPointerDown: chain(props.onPointerDown, () => hide(true)),
    onFocus: chain(props.onFocus, (event) => {
      trigger.current = event.currentTarget;
      if (event.currentTarget.matches(":focus-visible")) show2(true);
    }),
    onBlur: chain(props.onBlur, () => hide(true)),
    onKeyDown: chain(props.onKeyDown, (event) => {
      if (event.key === "Enter" || event.key === " ") hide(true);
    })
  };
  return /* @__PURE__ */ jsxs45(Fragment4, { children: [
    cloneElement(child, triggerProps),
    mounted && open && createPortal4(
      /* @__PURE__ */ jsxs45(
        "div",
        {
          ref: tip,
          id,
          role: "tooltip",
          className: ["mui-tooltip", className].filter(Boolean).join(" "),
          "data-side": position?.side ?? placement,
          style: position ? { top: position.top, left: position.left } : { top: 0, left: 0, visibility: "hidden" },
          onPointerEnter: () => window.clearTimeout(timer.current),
          onPointerLeave: () => hide(false),
          children: [
            /* @__PURE__ */ jsx79("span", { className: "mui-tooltip__label", children: content }),
            shortcut != null && /* @__PURE__ */ jsx79("kbd", { className: "mui-tooltip__shortcut", children: shortcut })
          ]
        }
      ),
      document.body
    )
  ] });
}

// src/components/Popover/Popover.tsx
import { Children as Children2, cloneElement as cloneElement2, isValidElement as isValidElement2, useEffect as useEffect19, useId as useId5, useRef as useRef18, useState as useState20 } from "react";
import { createPortal as createPortal5 } from "react-dom";
import { Fragment as Fragment5, jsx as jsx80, jsxs as jsxs46 } from "react/jsx-runtime";
var GAP2 = 8;
var SHEET_QUERY = "(max-width: 640px)";
function usePhone(enabled) {
  const [phone, setPhone] = useState20(false);
  useEffect19(() => {
    if (!enabled) {
      setPhone(false);
      return;
    }
    const query = window.matchMedia(SHEET_QUERY);
    const update = () => setPhone(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [enabled]);
  return phone;
}
function Popover({
  content,
  title,
  footer,
  "aria-label": ariaLabel,
  placement = "bottom",
  align = "start",
  anchor,
  width,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  sheet: sheetProp = true,
  className = "",
  children
}) {
  const id = `mui-popover-${useId5().replace(/:/g, "")}`;
  const titleId = `${id}-title`;
  const [openState, setOpenState] = useState20(defaultOpen);
  const open = openProp ?? openState;
  const [mounted, setMounted] = useState20(false);
  const [position, setPosition] = useState20(null);
  const panel = useRef18(null);
  const sheet = usePhone(sheetProp);
  useEffect19(() => setMounted(true), []);
  const getTrigger = () => document.querySelector(`[data-mui-popover-trigger="${id}"]`);
  const setOpen = (next) => {
    if (openProp === void 0) setOpenState(next);
    onOpenChange?.(next);
  };
  const close2 = (focus) => {
    const trigger = getTrigger();
    setOpen(false);
    if (!trigger || focus === "none") return;
    if (focus === "trigger") {
      trigger.focus({ preventScroll: true });
      return;
    }
    const order = focusables(document.body).filter((el) => !panel.current?.contains(el));
    (order[order.indexOf(trigger) + 1] ?? trigger).focus();
  };
  const closeRef = useRef18(close2);
  closeRef.current = close2;
  const api = { close: () => close2("trigger") };
  useIsoLayoutEffect2(() => {
    if (!open || sheet) {
      setPosition(null);
      return;
    }
    let frame = 0;
    const update = () => {
      const target = anchor?.current ?? getTrigger();
      if (!target || !panel.current) return;
      setPosition(place(target.getBoundingClientRect(), panel.current.getBoundingClientRect(), placement, align, GAP2));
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
  }, [open, sheet, placement, align, width, mounted]);
  const ready = open && mounted && (sheet || position !== null);
  const focused = useRef18(false);
  useEffect19(() => {
    if (!open) {
      focused.current = false;
      return;
    }
    if (!ready || focused.current || !panel.current) return;
    focused.current = true;
    const root = panel.current;
    const marked = root.querySelector("[data-autofocus], [autofocus]");
    const first = focusables(root).find((el) => !el.closest(".mui-popover__header"));
    (marked ?? first ?? root).focus({ preventScroll: true });
  }, [open, ready]);
  useEffect19(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key !== "Escape") return;
      event.stopPropagation();
      closeRef.current("trigger");
    };
    const onPointer = (event) => {
      const target = event.target;
      if (panel.current?.contains(target) || getTrigger()?.contains(target)) return;
      closeRef.current("none");
    };
    document.addEventListener("keydown", onKey, true);
    document.addEventListener("pointerdown", onPointer, true);
    const overflow = document.body.style.overflow;
    if (sheet) document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey, true);
      document.removeEventListener("pointerdown", onPointer, true);
      if (sheet) document.body.style.overflow = overflow;
    };
  }, [open, sheet]);
  const onPanelKeyDown = (event) => {
    if (event.key !== "Tab" || !panel.current) return;
    const items = focusables(panel.current);
    const active = document.activeElement;
    if (!event.shiftKey && (items.length === 0 || active === items[items.length - 1])) {
      event.preventDefault();
      close2("after");
    } else if (event.shiftKey && (items.length === 0 || active === items[0] || active === panel.current)) {
      event.preventDefault();
      close2("trigger");
    }
  };
  const child = Children2.only(children);
  if (!isValidElement2(child)) return children;
  const props = child.props;
  const triggerProps = {
    "data-mui-popover-trigger": id,
    "aria-haspopup": "dialog",
    "aria-expanded": open,
    "aria-controls": open ? id : void 0,
    onClick: chain(props.onClick, (event) => {
      if (event.defaultPrevented) return;
      if (open) close2("none");
      else setOpen(true);
    })
  };
  const render = (slot) => typeof slot === "function" ? slot(api) : slot;
  const size = typeof width === "number" ? `${width}px` : width;
  return /* @__PURE__ */ jsxs46(Fragment5, { children: [
    cloneElement2(child, triggerProps),
    mounted && open && createPortal5(
      /* @__PURE__ */ jsxs46(Fragment5, { children: [
        sheet && /* @__PURE__ */ jsx80("div", { className: "mui-popover__scrim", "aria-hidden": "true" }),
        /* @__PURE__ */ jsxs46(
          "div",
          {
            ref: panel,
            id,
            role: "dialog",
            "aria-labelledby": title != null ? titleId : void 0,
            "aria-label": title != null ? void 0 : ariaLabel,
            tabIndex: -1,
            className: ["mui-popover", sheet && "mui-popover--sheet", className].filter(Boolean).join(" "),
            "data-side": sheet ? void 0 : position?.side ?? placement,
            style: {
              ...size ? { ["--mui-popover-width"]: size } : null,
              ...sheet ? null : position ? { top: position.top, left: position.left } : { top: 0, left: 0, visibility: "hidden" }
            },
            onKeyDown: onPanelKeyDown,
            children: [
              title != null && /* @__PURE__ */ jsxs46("div", { className: "mui-popover__header", children: [
                /* @__PURE__ */ jsx80("h2", { className: "mui-popover__title", id: titleId, children: title }),
                /* @__PURE__ */ jsx80("button", { type: "button", className: "mui-popover__close", "aria-label": "Close", onClick: () => close2("trigger"), children: /* @__PURE__ */ jsx80(CloseIcon, { size: 16 }) })
              ] }),
              /* @__PURE__ */ jsx80("div", { className: "mui-popover__body", children: render(content) }),
              footer != null && /* @__PURE__ */ jsx80("div", { className: "mui-popover__footer", children: render(footer) })
            ]
          }
        )
      ] }),
      document.body
    )
  ] });
}

// src/components/Drawer/Drawer.tsx
import { useEffect as useEffect20, useId as useId6, useRef as useRef19, useState as useState21 } from "react";
import { createPortal as createPortal6 } from "react-dom";
import { Fragment as Fragment6, jsx as jsx81, jsxs as jsxs47 } from "react/jsx-runtime";
var SWIPE_START = 10;
var SWIPE_CLOSE = 0.3;
var SWIPE_FLICK = 0.5;
var OUTWARD = {
  left: [-1, 0],
  right: [1, 0],
  top: [0, -1],
  bottom: [0, 1]
};
function Drawer({
  open,
  onClose,
  side = "right",
  size = "md",
  title,
  footer,
  modal = true,
  closeOnBackdrop = true,
  closeOnEscape = true,
  swipe = true,
  className = "",
  children,
  ...rest
}) {
  const titleId = `mui-drawer-${useId6().replace(/:/g, "")}-title`;
  const panel = useRef19(null);
  const [present, setPresent] = useState21(open);
  const [mounted, setMounted] = useState21(false);
  const [offset, setOffset] = useState21(0);
  const drag = useRef19(null);
  const swipedOut = useRef19(false);
  const onCloseRef = useRef19(onClose);
  onCloseRef.current = onClose;
  useEffect20(() => setMounted(true), []);
  useEffect20(() => {
    if (open) {
      swipedOut.current = false;
      setOffset(0);
      setPresent(true);
      return;
    }
    if (!present) return;
    const node = panel.current;
    const seconds = node ? parseFloat(getComputedStyle(node).animationDuration) || 0 : 0;
    if (swipedOut.current || seconds === 0) {
      setPresent(false);
      return;
    }
    const done = () => setPresent(false);
    node?.addEventListener("animationend", done, { once: true });
    const fallback = window.setTimeout(done, seconds * 1e3 + 100);
    return () => {
      node?.removeEventListener("animationend", done);
      window.clearTimeout(fallback);
    };
  }, [open, present]);
  useEffect20(() => {
    if (!open || !mounted || !present) return;
    const opener = document.activeElement;
    const root = panel.current;
    if (root) {
      const marked = root.querySelector("[data-autofocus], [autofocus]");
      const first = focusables(root).find((el) => !el.closest(".mui-drawer__header"));
      (marked ?? first ?? root).focus({ preventScroll: true });
    }
    const overflow = document.body.style.overflow;
    if (modal) document.body.style.overflow = "hidden";
    return () => {
      if (modal) document.body.style.overflow = overflow;
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, [open, mounted, modal, present]);
  useEffect20(() => {
    if (!open) return;
    const onKey = (event) => {
      const root = panel.current;
      if (!root) return;
      if (event.key === "Escape") {
        if (closeOnEscape && (modal || root.contains(document.activeElement))) onCloseRef.current();
        return;
      }
      if (event.key !== "Tab" || !modal) return;
      const items = focusables(root);
      if (items.length === 0) {
        event.preventDefault();
        root.focus();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      const outside = !root.contains(active);
      if (event.shiftKey && (active === first || active === root || outside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || outside)) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, modal, closeOnEscape]);
  const [ox, oy] = OUTWARD[side];
  const vertical = side === "top" || side === "bottom";
  const onPointerDown = (event) => {
    if (!swipe || event.pointerType !== "touch") return;
    if (vertical && !event.target.closest(".mui-drawer__handle, .mui-drawer__header")) return;
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, t: event.timeStamp, active: false, offset: 0, velocity: 0 };
  };
  const onPointerMove = (event) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    const dx = event.clientX - d.x;
    const dy = event.clientY - d.y;
    const along = dx * ox + dy * oy;
    const across = vertical ? dx : dy;
    if (!d.active) {
      if (Math.abs(along) < SWIPE_START && Math.abs(across) < SWIPE_START) return;
      if (along <= 0 || Math.abs(across) > Math.abs(along)) {
        drag.current = null;
        return;
      }
      d.active = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    const next = Math.max(0, along);
    const dt = event.timeStamp - d.t;
    if (dt > 0) d.velocity = (next - d.offset) / dt;
    d.offset = next;
    d.t = event.timeStamp;
    setOffset(next);
  };
  const onPointerEnd = (event) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    drag.current = null;
    if (!d.active) return;
    const extent = vertical ? event.currentTarget.offsetHeight : event.currentTarget.offsetWidth;
    if (event.type === "pointerup" && (d.offset > extent * SWIPE_CLOSE || d.velocity > SWIPE_FLICK)) {
      swipedOut.current = true;
      setOffset(extent);
      window.setTimeout(() => onCloseRef.current(), 180);
    } else {
      setOffset(0);
    }
  };
  if (!mounted || !present) return null;
  const closing = !open;
  const dragging = offset > 0 && !swipedOut.current && drag.current?.active;
  const classes = [
    "mui-drawer",
    `mui-drawer--${side}`,
    `mui-drawer--${size}`,
    !modal && "mui-drawer--floating",
    swipe && "mui-drawer--swipe",
    className
  ].filter(Boolean).join(" ");
  return createPortal6(
    /* @__PURE__ */ jsxs47(Fragment6, { children: [
      modal && /* @__PURE__ */ jsx81(
        "div",
        {
          className: "mui-drawer__backdrop",
          "data-state": closing ? "closed" : "open",
          style: offset ? { opacity: Math.max(0, 1 - offset / 400) } : void 0,
          "aria-hidden": "true",
          onClick: () => closeOnBackdrop && onClose()
        }
      ),
      /* @__PURE__ */ jsxs47(
        "div",
        {
          ref: panel,
          className: classes,
          role: "dialog",
          "aria-modal": modal || void 0,
          "aria-labelledby": title != null ? titleId : void 0,
          tabIndex: -1,
          "data-state": closing ? "closed" : "open",
          "data-dragging": dragging || void 0,
          style: offset ? { transform: `translate(${ox * offset}px, ${oy * offset}px)` } : void 0,
          onPointerDown,
          onPointerMove,
          onPointerUp: onPointerEnd,
          onPointerCancel: onPointerEnd,
          ...rest,
          children: [
            swipe && vertical && /* @__PURE__ */ jsx81("div", { className: "mui-drawer__handle", "aria-hidden": "true" }),
            title != null && /* @__PURE__ */ jsxs47("div", { className: "mui-drawer__header", children: [
              /* @__PURE__ */ jsx81("h2", { className: "mui-drawer__title", id: titleId, children: title }),
              /* @__PURE__ */ jsx81("button", { type: "button", className: "mui-drawer__close", "aria-label": "Close", onClick: onClose, children: /* @__PURE__ */ jsx81(CloseIcon, { size: 18 }) })
            ] }),
            /* @__PURE__ */ jsx81("div", { className: "mui-drawer__body", children }),
            footer != null && /* @__PURE__ */ jsx81("div", { className: "mui-drawer__footer", children: footer })
          ]
        }
      )
    ] }),
    document.body
  );
}

// src/components/Pagination/Pagination.tsx
import { useId as useId7 } from "react";
import { Fragment as Fragment7, jsx as jsx82, jsxs as jsxs48 } from "react/jsx-runtime";
function paginationRange(page, pageCount, siblings = 1) {
  const slots = siblings * 2 + 5;
  if (pageCount <= slots) return Array.from({ length: pageCount }, (_, i) => i + 1);
  const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
  const left = Math.max(page - siblings, 2);
  const right = Math.min(page + siblings, pageCount - 1);
  const showStart = left > 3;
  const showEnd = right < pageCount - 2;
  if (!showStart) return [...range(1, slots - 2), "end-ellipsis", pageCount];
  if (!showEnd) return [1, "start-ellipsis", ...range(pageCount - (slots - 3), pageCount)];
  return [1, "start-ellipsis", ...range(left, right), "end-ellipsis", pageCount];
}
function Pagination({
  page,
  pageCount,
  onPageChange,
  href,
  linkAs: LinkAs = "a",
  linkProp = "href",
  variant = "numbered",
  siblings = 1,
  showFirstLast = false,
  hasNext,
  prevLabel = "Previous",
  nextLabel = "Next",
  total,
  pageSize,
  pageSizeOptions,
  onPageSizeChange,
  size = "medium",
  "aria-label": ariaLabel = "Pagination",
  className = "",
  ...rest
}) {
  const sizeLabelId = `mui-pagination-${useId7().replace(/:/g, "")}-size`;
  const current = Math.max(1, Math.min(page, pageCount ?? page));
  const canPrev = current > 1;
  const canNext = pageCount != null ? current < pageCount : hasNext ?? false;
  const control = (target, enabled, content, extra) => {
    const classes = ["mui-pagination__item", extra.className, extra.current && "mui-pagination__item--current"].filter(Boolean).join(" ");
    const shared = { className: classes, "aria-label": extra.label, "aria-current": extra.current ? "page" : void 0 };
    if (!enabled) {
      return href ? /* @__PURE__ */ jsx82("span", { ...shared, "aria-disabled": "true", className: `${classes} mui-pagination__item--disabled`, children: content }) : /* @__PURE__ */ jsx82("button", { type: "button", ...shared, disabled: true, children: content });
    }
    if (href) {
      return /* @__PURE__ */ jsx82(LinkAs, { ...shared, ...{ [linkProp]: href(target) }, children: content });
    }
    return /* @__PURE__ */ jsx82("button", { type: "button", ...shared, onClick: () => !extra.current && onPageChange?.(target), children: content });
  };
  const chevron = (dir, double = false) => /* @__PURE__ */ jsxs48("span", { className: `mui-pagination__chevron mui-pagination__chevron--${dir}`, "aria-hidden": "true", children: [
    /* @__PURE__ */ jsx82(ChevronIcon, { size: 12 }),
    double && /* @__PURE__ */ jsx82(ChevronIcon, { size: 12 })
  ] });
  const first = showFirstLast && pageCount != null && /* @__PURE__ */ jsx82("li", { children: control(1, canPrev, chevron("prev", true), { className: "mui-pagination__edge", label: "First page" }) });
  const lastCtl = showFirstLast && pageCount != null && /* @__PURE__ */ jsx82("li", { children: control(pageCount, canNext, chevron("next", true), { className: "mui-pagination__edge", label: "Last page" }) });
  const prev = /* @__PURE__ */ jsx82("li", { children: control(current - 1, canPrev, /* @__PURE__ */ jsxs48(Fragment7, { children: [
    chevron("prev"),
    /* @__PURE__ */ jsx82("span", { className: "mui-pagination__step-label", children: prevLabel })
  ] }), {
    className: "mui-pagination__step",
    label: typeof prevLabel === "string" ? void 0 : "Previous page"
  }) });
  const next = /* @__PURE__ */ jsx82("li", { children: control(current + 1, canNext, /* @__PURE__ */ jsxs48(Fragment7, { children: [
    /* @__PURE__ */ jsx82("span", { className: "mui-pagination__step-label", children: nextLabel }),
    chevron("next")
  ] }), {
    className: "mui-pagination__step",
    label: typeof nextLabel === "string" ? void 0 : "Next page"
  }) });
  const status = pageCount != null && /* @__PURE__ */ jsxs48("li", { className: "mui-pagination__status", "aria-live": "polite", children: [
    "Page ",
    current,
    " of ",
    pageCount
  ] });
  const pages = pageCount != null && paginationRange(current, pageCount, siblings).map(
    (item) => typeof item === "number" ? /* @__PURE__ */ jsx82("li", { className: "mui-pagination__page", children: control(item, true, item, { className: "", label: `Page ${item}`, current: item === current }) }, item) : /* @__PURE__ */ jsx82("li", { className: "mui-pagination__page mui-pagination__ellipsis", "aria-hidden": "true", children: "\u2026" }, item)
  );
  const from = total != null && pageSize ? Math.min((current - 1) * pageSize + 1, total) : null;
  const to = total != null && pageSize ? Math.min(current * pageSize, total) : null;
  return /* @__PURE__ */ jsxs48(
    "nav",
    {
      "aria-label": ariaLabel,
      className: ["mui-pagination", `mui-pagination--${variant}`, `mui-pagination--${size}`, className].filter(Boolean).join(" "),
      ...rest,
      children: [
        total != null && from != null && /* @__PURE__ */ jsx82("p", { className: "mui-pagination__summary", children: total === 0 ? "No results" : /* @__PURE__ */ jsxs48(Fragment7, { children: [
          "Showing ",
          from,
          "\u2013",
          to,
          " of ",
          total.toLocaleString()
        ] }) }),
        /* @__PURE__ */ jsxs48("ul", { className: "mui-pagination__list", children: [
          first,
          prev,
          variant === "numbered" && pages,
          variant !== "simple" && status,
          next,
          lastCtl
        ] }),
        pageSizeOptions && onPageSizeChange && pageSize != null && /* @__PURE__ */ jsxs48("div", { className: "mui-pagination__size", children: [
          /* @__PURE__ */ jsx82("span", { id: sizeLabelId, className: "mui-pagination__size-label", children: "Rows per page" }),
          /* @__PURE__ */ jsx82(
            Select,
            {
              "aria-labelledby": sizeLabelId,
              size: "small",
              value: String(pageSize),
              onChange: (value) => onPageSizeChange(Number(value)),
              options: pageSizeOptions.map((n) => ({ value: String(n), label: String(n) }))
            }
          )
        ] })
      ]
    }
  );
}

// src/components/Combobox/Combobox.tsx
import { Fragment as Fragment8, useEffect as useEffect21, useId as useId8, useMemo as useMemo2, useRef as useRef20, useState as useState22 } from "react";
import { createPortal as createPortal7 } from "react-dom";
import { Fragment as Fragment9, jsx as jsx83, jsxs as jsxs49 } from "react/jsx-runtime";
var PHONE = "(max-width: 640px)";
var fold = (s) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
function highlight(label, query) {
  if (!query) return label;
  const at2 = fold(label).indexOf(fold(query));
  if (at2 < 0) return label;
  return /* @__PURE__ */ jsxs49(Fragment9, { children: [
    label.slice(0, at2),
    /* @__PURE__ */ jsx83("mark", { className: "mui-combobox__match", children: label.slice(at2, at2 + query.length) }),
    label.slice(at2 + query.length)
  ] });
}
function usePhone2(enabled) {
  const [phone, setPhone] = useState22(false);
  useEffect21(() => {
    if (!enabled) return setPhone(false);
    const query = window.matchMedia(PHONE);
    const update = () => setPhone(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [enabled]);
  return phone;
}
var Check = () => /* @__PURE__ */ jsx83("svg", { width: "14", height: "14", viewBox: "0 0 14 14", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ jsx83("path", { d: "M2.5 7.5 5.5 10.5 11.5 3.5", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round" }) });
function Combobox(props) {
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
    className = ""
  } = props;
  const multiple = props.multiple === true;
  const uid = useId8().replace(/:/g, "");
  const listId = `mui-combobox-${uid}-list`;
  const optionId2 = (index2) => `mui-combobox-${uid}-opt-${index2}`;
  const initial = props.defaultValue == null ? [] : Array.isArray(props.defaultValue) ? props.defaultValue : [props.defaultValue];
  const [valueState, setValueState] = useState22(initial);
  const controlled = props.value !== void 0;
  const values = controlled ? props.value == null ? [] : Array.isArray(props.value) ? props.value : [props.value] : valueState;
  const commit = (next) => {
    if (!controlled) setValueState(next);
    if (multiple) props.onChange?.(next);
    else props.onChange?.(next[0] ?? null);
  };
  const known = useRef20(/* @__PURE__ */ new Map());
  for (const option of options) known.current.set(option.value, option);
  const labelOf = (value) => known.current.get(value)?.label ?? value;
  const [open, setOpen] = useState22(false);
  const [query, setQuery] = useState22("");
  const [typing, setTyping] = useState22(false);
  const [active, setActive] = useState22(-1);
  const [remote, setRemote] = useState22(null);
  const [loading, setLoading] = useState22(false);
  const phone = usePhone2(sheetProp);
  useEffect21(() => {
    if (!onSearch) return;
    if (!query) {
      setRemote(null);
      setLoading(false);
      return;
    }
    let live = true;
    setLoading(true);
    const timer = window.setTimeout(() => {
      onSearch(query).then((found) => {
        if (!live) return;
        for (const option of found) known.current.set(option.value, option);
        setRemote(found);
      }).catch(() => live && setRemote([])).finally(() => live && setLoading(false));
    }, debounce);
    return () => {
      live = false;
      window.clearTimeout(timer);
    };
  }, [query, onSearch, debounce]);
  const filter = typing || multiple ? query : "";
  const results = useMemo2(() => {
    if (onSearch) return remote ?? options;
    if (!filter) return options;
    const q = fold(filter);
    return options.filter((o) => fold(o.label).includes(q) || o.description != null && fold(o.description).includes(q));
  }, [onSearch, remote, options, filter]);
  const ordered = useMemo2(() => {
    const groups = /* @__PURE__ */ new Map();
    for (const option of results) {
      const key = option.group ?? "";
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(option);
    }
    const ungrouped = groups.get("") ?? [];
    groups.delete("");
    return { ungrouped, groups: [...groups.entries()] };
  }, [results]);
  const flat = [...ordered.ungrouped, ...ordered.groups.flatMap(([, list2]) => list2)];
  const trimmed = query.trim();
  const canCreate = !!onCreate && !!trimmed && !loading && !flat.some((o) => fold(o.label) === fold(trimmed)) && (typing || multiple);
  const count = flat.length + (canCreate ? 1 : 0);
  useEffect21(() => {
    if (!open) return setActive(-1);
    const selected = multiple ? -1 : flat.findIndex((o) => o.value === values[0]);
    setActive(selected >= 0 && !filter ? selected : flat.findIndex((o) => !o.disabled));
  }, [open, filter, results]);
  const field = useRef20(null);
  const input = useRef20(null);
  const sheetInput = useRef20(null);
  const list = useRef20(null);
  const [position, setPosition] = useState22(null);
  const [mounted, setMounted] = useState22(false);
  useEffect21(() => setMounted(true), []);
  const inSheet = phone && open;
  useIsoLayoutEffect2(() => {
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
  useEffect21(() => {
    if (active < 0) return;
    document.getElementById(active === flat.length ? optionId2(-1) : optionId2(active))?.scrollIntoView({ block: "nearest" });
  }, [active]);
  useEffect21(() => {
    if (!open || phone) return;
    const onPointer = (event) => {
      const target = event.target;
      if (field.current?.contains(target) || list.current?.contains(target)) return;
      close2();
    };
    document.addEventListener("pointerdown", onPointer, true);
    return () => document.removeEventListener("pointerdown", onPointer, true);
  });
  const close2 = () => {
    setOpen(false);
    setTyping(false);
    setQuery("");
  };
  const choose = (option) => {
    if (option.disabled) return;
    if (multiple) {
      commit(values.includes(option.value) ? values.filter((v) => v !== option.value) : [...values, option.value]);
      setQuery("");
      (inSheet ? sheetInput : input).current?.focus();
    } else {
      commit([option.value]);
      close2();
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
  const move2 = (delta) => {
    if (count === 0) return;
    let next = active;
    for (let i = 0; i < count; i++) {
      next = (next + delta + count) % count;
      if (next === flat.length || !flat[next]?.disabled) break;
    }
    setActive(next);
  };
  const onKeyDown = (event) => {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        if (!open) setOpen(true);
        else move2(1);
        break;
      case "ArrowUp":
        event.preventDefault();
        if (!open) setOpen(true);
        else move2(-1);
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
          close2();
        } else if (!multiple && values.length && clearable) {
          event.preventDefault();
          commit([]);
        }
        break;
      case "Backspace":
        if (multiple && !query && values.length) commit(values.slice(0, -1));
        break;
      case "Tab":
        if (open && !inSheet) close2();
        break;
    }
  };
  const onType = (text) => {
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
  const hasValue = values.length > 0;
  const inputValue = multiple ? query : typing ? query : hasValue ? labelOf(values[0]) : "";
  const activeId = open && active >= 0 ? active === flat.length ? optionId2(-1) : optionId2(active) : void 0;
  let index = -1;
  const renderOption = (option) => {
    index += 1;
    const i = index;
    const selected = values.includes(option.value);
    return /* @__PURE__ */ jsxs49(
      "li",
      {
        id: optionId2(i),
        role: "option",
        "aria-selected": selected,
        "aria-disabled": option.disabled || void 0,
        className: ["mui-combobox__option", i === active && "mui-combobox__option--active"].filter(Boolean).join(" "),
        onPointerDown: (e) => e.preventDefault(),
        onPointerMove: () => !option.disabled && active !== i && setActive(i),
        onClick: () => choose(option),
        children: [
          /* @__PURE__ */ jsx83("span", { className: "mui-combobox__check", children: selected && /* @__PURE__ */ jsx83(Check, {}) }),
          /* @__PURE__ */ jsxs49("span", { className: "mui-combobox__text", children: [
            /* @__PURE__ */ jsx83("span", { className: "mui-combobox__label", children: highlight(option.label, filter) }),
            option.description && /* @__PURE__ */ jsx83("span", { className: "mui-combobox__description", children: highlight(option.description, filter) })
          ] })
        ]
      },
      option.value
    );
  };
  const listbox = /* @__PURE__ */ jsxs49(
    "ul",
    {
      ref: list,
      id: listId,
      role: "listbox",
      "aria-label": ariaLabel ?? placeholder,
      "aria-labelledby": ariaLabel ? void 0 : ariaLabelledBy,
      "aria-multiselectable": multiple || void 0,
      className: ["mui-combobox__list", `mui-combobox--${size}`, inSheet && "mui-combobox__list--sheet"].filter(Boolean).join(" "),
      style: inSheet ? void 0 : position ? { top: position.top, left: position.left, width: position.width } : { top: 0, left: 0, width: field.current?.offsetWidth, visibility: "hidden" },
      "data-side": inSheet ? void 0 : position?.side,
      children: [
        ordered.ungrouped.map(renderOption),
        ordered.groups.map(([group, items]) => /* @__PURE__ */ jsxs49(Fragment8, { children: [
          /* @__PURE__ */ jsx83("li", { role: "presentation", className: "mui-combobox__group", id: `mui-combobox-${uid}-g-${group}`, children: group }),
          items.map(renderOption)
        ] }, group)),
        canCreate && /* @__PURE__ */ jsxs49(
          "li",
          {
            id: optionId2(-1),
            role: "option",
            "aria-selected": false,
            className: ["mui-combobox__option", "mui-combobox__create", active === flat.length && "mui-combobox__option--active"].filter(Boolean).join(" "),
            onPointerDown: (e) => e.preventDefault(),
            onPointerMove: () => setActive(flat.length),
            onClick: create,
            children: [
              /* @__PURE__ */ jsx83("span", { className: "mui-combobox__check", children: "+" }),
              /* @__PURE__ */ jsxs49("span", { className: "mui-combobox__label", children: [
                "Create \u201C",
                trimmed,
                "\u201D"
              ] })
            ]
          }
        ),
        loading && /* @__PURE__ */ jsxs49("li", { role: "presentation", className: "mui-combobox__status", children: [
          /* @__PURE__ */ jsx83("span", { className: "mui-combobox__spinner", "aria-hidden": "true" }),
          " Searching\u2026"
        ] }),
        !loading && count === 0 && /* @__PURE__ */ jsx83("li", { role: "presentation", className: "mui-combobox__status", children: emptyText })
      ]
    }
  );
  const inputProps = {
    role: "combobox",
    "aria-expanded": open,
    "aria-controls": listId,
    "aria-autocomplete": "list",
    "aria-activedescendant": activeId,
    autoComplete: "off",
    spellCheck: false,
    onKeyDown
  };
  const tags = multiple && hasValue && /* @__PURE__ */ jsx83("ul", { className: "mui-combobox__tags", "aria-label": "Selected", children: values.map((value) => /* @__PURE__ */ jsxs49("li", { className: "mui-combobox__tag", children: [
    /* @__PURE__ */ jsx83("span", { className: "mui-combobox__tag-label", children: labelOf(value) }),
    /* @__PURE__ */ jsx83(
      "button",
      {
        type: "button",
        className: "mui-combobox__tag-remove",
        "aria-label": `Remove ${labelOf(value)}`,
        disabled,
        onClick: () => commit(values.filter((v) => v !== value)),
        children: /* @__PURE__ */ jsx83(CloseIcon, { size: 12 })
      }
    )
  ] }, value)) });
  return /* @__PURE__ */ jsxs49(
    "div",
    {
      className: [
        "mui-combobox",
        `mui-combobox--${size}`,
        open && "mui-combobox--open",
        invalid && "mui-combobox--invalid",
        disabled && "mui-combobox--disabled",
        multiple && "mui-combobox--multiple",
        className
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ jsxs49("div", { ref: field, className: "mui-combobox__field", onClick: () => !disabled && input.current?.focus(), children: [
          tags,
          /* @__PURE__ */ jsx83(
            "input",
            {
              ref: input,
              id,
              className: "mui-combobox__input",
              value: inputValue,
              placeholder: multiple && hasValue ? void 0 : placeholder,
              disabled,
              "aria-label": ariaLabel,
              "aria-labelledby": ariaLabelledBy,
              "aria-describedby": ariaDescribedBy,
              "aria-invalid": invalid || void 0,
              readOnly: phone,
              inputMode: phone ? "none" : void 0,
              ...inputProps,
              "aria-controls": inSheet ? void 0 : listId,
              "aria-activedescendant": inSheet ? void 0 : activeId,
              onChange: (e) => onType(e.target.value),
              onClick: () => !open && setOpen(true)
            }
          ),
          clearable && hasValue && !disabled && /* @__PURE__ */ jsx83("button", { type: "button", className: "mui-combobox__clear", "aria-label": "Clear", onClick: clear, children: /* @__PURE__ */ jsx83(CloseIcon, { size: 14 }) }),
          /* @__PURE__ */ jsx83("span", { className: "mui-combobox__chevron", "aria-hidden": "true", children: /* @__PURE__ */ jsx83("svg", { width: "12", height: "12", viewBox: "0 0 12 12", fill: "none", children: /* @__PURE__ */ jsx83("path", { d: "M3 4.5 6 7.5 9 4.5", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }) }) })
        ] }),
        name && values.map((value) => /* @__PURE__ */ jsx83("input", { type: "hidden", name, value }, value)),
        mounted && open && !phone && createPortal7(listbox, document.body),
        phone && /* @__PURE__ */ jsxs49(
          Drawer,
          {
            open,
            onClose: close2,
            side: "bottom",
            size: "lg",
            title: sheetTitle ?? ariaLabel ?? placeholder ?? "Choose",
            className: "mui-combobox__sheet",
            footer: multiple ? /* @__PURE__ */ jsx83(Button, { onClick: close2, children: "Done" }) : void 0,
            children: [
              /* @__PURE__ */ jsx83(
                "input",
                {
                  ref: sheetInput,
                  className: "mui-combobox__sheet-input mui-input",
                  value: query,
                  placeholder: "Search",
                  "aria-label": sheetTitle ?? ariaLabel ?? placeholder ?? "Search",
                  "data-autofocus": true,
                  ...inputProps,
                  onChange: (e) => onType(e.target.value)
                }
              ),
              listbox
            ]
          }
        )
      ]
    }
  );
}

// src/components/Calendar/Calendar.tsx
import { useEffect as useEffect23, useId as useId9, useMemo as useMemo3, useRef as useRef22, useState as useState24 } from "react";

// src/lib/date.ts
var ISO = /^(\d{4})-(\d{2})-(\d{2})$/;
function parseISO(value) {
  const match = value ? ISO.exec(value) : null;
  if (!match) return null;
  const [y, m, d] = [Number(match[1]), Number(match[2]), Number(match[3])];
  return m >= 1 && m <= 12 && d >= 1 && d <= daysInMonth(y, m) ? { y, m, d } : null;
}
var toISO = ({ y, m, d }) => `${String(y).padStart(4, "0")}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
var daysInMonth = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate();
var utc = (iso) => {
  const { y, m, d } = parseISO(iso);
  return new Date(Date.UTC(y, m - 1, d));
};
var fromUTC = (date) => toISO({ y: date.getUTCFullYear(), m: date.getUTCMonth() + 1, d: date.getUTCDate() });
function addDays(iso, days) {
  const date = utc(iso);
  date.setUTCDate(date.getUTCDate() + days);
  return fromUTC(date);
}
function addMonths(iso, months) {
  const { y, m, d } = parseISO(iso);
  const index = y * 12 + (m - 1) + months;
  const ny = Math.floor(index / 12);
  const nm = index % 12 + 1;
  return toISO({ y: ny, m: nm, d: Math.min(d, daysInMonth(ny, nm)) });
}
var weekday = (iso) => utc(iso).getUTCDay();
var startOfMonth = (iso) => `${iso.slice(0, 7)}-01`;
var endOfMonth = (iso) => addDays(addMonths(startOfMonth(iso), 1), -1);
var daysBetween = (a, b) => Math.round((utc(b).getTime() - utc(a).getTime()) / 864e5);
function isoWeek(iso) {
  const date = utc(iso);
  const day = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - day);
  const yearStart = Date.UTC(date.getUTCFullYear(), 0, 1);
  return Math.ceil(((date.getTime() - yearStart) / 864e5 + 1) / 7);
}
function today() {
  const now = /* @__PURE__ */ new Date();
  return toISO({ y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() });
}
var clampISO = (iso, min, max) => min && iso < min ? min : max && iso > max ? max : iso;
function localeWeekStart(locale) {
  try {
    const loc = new Intl.Locale(locale ?? new Intl.DateTimeFormat().resolvedOptions().locale);
    const first = loc.getWeekInfo?.().firstDay ?? loc.weekInfo?.firstDay;
    if (first) return first % 7;
  } catch {
  }
  return 0;
}
var formatters = /* @__PURE__ */ new Map();
function formatter(locale, options) {
  const key = `${locale ?? ""}|${JSON.stringify(options)}`;
  let fmt = formatters.get(key);
  if (!fmt) {
    fmt = new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" });
    formatters.set(key, fmt);
  }
  return fmt;
}
var formatISO = (iso, locale, options) => formatter(locale, options).format(utc(iso));
var dayNumber = (iso, locale) => formatter(locale, { day: "numeric" }).formatToParts(utc(iso)).find((part) => part.type === "day")?.value ?? String(Number(iso.slice(8)));
function formatRangeISO(start, end, locale, options) {
  const fmt = formatter(locale, options);
  return fmt.formatRange ? fmt.formatRange(utc(start), utc(end)) : `${fmt.format(utc(start))} \u2013 ${fmt.format(utc(end))}`;
}
function parseTyped(text, locale, fallback, year = "current") {
  const trimmed = text.trim();
  if (!trimmed) return null;
  if (parseISO(trimmed)) return trimmed;
  const tokens = trimmed.match(/\p{L}+|\d+/gu) ?? [];
  const words = tokens.filter((t) => /\p{L}/u.test(t));
  const numbers = tokens.filter((t) => /^\d+$/.test(t)).map(Number);
  const thisYear = Number(today().slice(0, 4));
  let y;
  let m;
  let d;
  if (words.length) {
    m = monthFromWord(words[0], locale);
    if (!m) return null;
    const yearAt = numbers.findIndex((n) => n > 31);
    if (yearAt >= 0) y = numbers.splice(yearAt, 1)[0];
    d = numbers[0];
    if (y === void 0 && numbers[1] !== void 0) y = numbers[1];
  } else if (numbers.length === 1 && fallback) {
    ({ y, m } = fallback);
    d = numbers[0];
  } else if (numbers.length === 2 && fallback && numbers.some((n) => n > 31)) {
    m = fallback.m;
    y = numbers.find((n) => n > 31);
    d = numbers.find((n) => n <= 31);
  } else {
    if (numbers.length < 2) return null;
    const order = numericOrder(locale);
    const parts = {};
    const fields = numbers.length === 2 ? order.filter((f) => f !== "y") : order;
    fields.forEach((field, i) => parts[field] = numbers[i]);
    ({ y, m, d } = parts);
  }
  const guessed = y === void 0 && !fallback;
  if (y === void 0) y = fallback?.y ?? thisYear;
  else if (y < 100) y += 2e3;
  if (!m || !d) return null;
  if (guessed && year === "upcoming" && parseISO(toISO({ y, m, d })) && toISO({ y, m, d }) < today()) y += 1;
  return parseISO(toISO({ y, m, d })) ? toISO({ y, m, d }) : null;
}
function numericOrder(locale) {
  const parts = formatter(locale, { year: "numeric", month: "numeric", day: "numeric" }).formatToParts(new Date(Date.UTC(2026, 11, 21)));
  const order = parts.flatMap((p) => p.type === "year" ? ["y"] : p.type === "month" ? ["m"] : p.type === "day" ? ["d"] : []);
  return order.length === 3 ? order : ["m", "d", "y"];
}
function monthFromWord(word, locale) {
  const needle = word.toLocaleLowerCase(locale);
  if (needle.length < 3) return void 0;
  for (const style of ["long", "short"]) {
    const fmt = formatter(locale, { month: style });
    for (let m = 1; m <= 12; m++) {
      const name = fmt.format(new Date(Date.UTC(2026, m - 1, 1))).toLocaleLowerCase(locale).replace(/\.$/, "");
      if (name.startsWith(needle) || needle.startsWith(name)) return m;
    }
  }
  return void 0;
}
var dates = {
  today,
  addDays,
  addMonths,
  startOfMonth,
  endOfMonth,
  daysBetween,
  isValid: (value) => parseISO(value) !== null
};

// src/components/Calendar/PeriodGrid.tsx
import { useEffect as useEffect22, useRef as useRef21, useState as useState23 } from "react";
import { jsx as jsx84, jsxs as jsxs50 } from "react/jsx-runtime";
var yearBlock = (year) => year - (year % 12 + 12) % 12;
function PeriodGrid({
  view,
  year,
  onYearChange,
  selected,
  min,
  max,
  locale,
  onPick,
  onTitle,
  autoFocus = false,
  width
}) {
  const months = view === "months";
  const now = /* @__PURE__ */ new Date();
  const current = months ? `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}` : String(now.getFullYear());
  const block = yearBlock(year);
  const values = Array.from({ length: 12 }, (_, i) => months ? `${year}-${String(i + 1).padStart(2, "0")}` : String(block + i));
  const minKey = min ? months ? min.slice(0, 7) : min.slice(0, 4) : void 0;
  const maxKey = max ? months ? max.slice(0, 7) : max.slice(0, 4) : void 0;
  const off = (value) => minKey !== void 0 && value < minKey || maxKey !== void 0 && value > maxKey;
  const label = (value, style) => months ? formatter(locale, { month: style, timeZone: "UTC" }).format(new Date(Date.UTC(year, Number(value.slice(5)) - 1, 1))) : value;
  const title = months ? String(year) : `${block} \u2013 ${block + 11}`;
  const initial = [selected, current].find((v) => v && values.includes(v) && !off(v)) ?? values.find((v) => !off(v)) ?? values[0];
  const [focused, setFocused] = useState23(initial);
  const active = values.includes(focused) ? focused : initial;
  const grid = useRef21(null);
  const moveFocus = useRef21(autoFocus);
  useEffect22(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    grid.current?.querySelector(`[data-period="${active}"]`)?.focus();
  });
  const shift = (delta) => onYearChange(months ? year + delta : year + delta * 12);
  const canPrev = !minKey || (months ? String(year - 1) >= minKey.slice(0, 4) : String(block - 1) >= minKey);
  const canNext = !maxKey || (months ? String(year + 1) <= maxKey.slice(0, 4) : String(block + 12) <= maxKey);
  const onKeyDown = (event) => {
    const index = values.indexOf(event.currentTarget.dataset.period);
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -3, ArrowDown: 3, Home: -(index % 3), End: 2 - index % 3 };
    if (event.key === "PageUp" || event.key === "PageDown") {
      event.preventDefault();
      const delta = event.key === "PageUp" ? -1 : 1;
      const nextYear = months ? year + delta : year + delta * 12;
      const nextBlockStart = months ? nextYear : yearBlock(nextYear);
      setFocused(months ? `${nextYear}${active.slice(4)}` : String(nextBlockStart + index));
      moveFocus.current = true;
      shift(delta);
      return;
    }
    if (!(event.key in step)) return;
    event.preventDefault();
    const target = index + step[event.key];
    if (target < 0 || target > 11) {
      const delta = target < 0 ? -1 : 1;
      const wrapped = (target + 12) % 12;
      const nextYear = months ? year + delta : year + delta * 12;
      setFocused(months ? `${nextYear}-${String(wrapped + 1).padStart(2, "0")}` : String(yearBlock(nextYear) + wrapped));
      shift(delta);
    } else {
      setFocused(values[target]);
    }
    moveFocus.current = true;
  };
  return /* @__PURE__ */ jsxs50("div", { className: "mui-calendar__period", style: width ? { width } : void 0, children: [
    /* @__PURE__ */ jsxs50("div", { className: "mui-calendar__header", children: [
      /* @__PURE__ */ jsx84(
        "button",
        {
          type: "button",
          className: "mui-calendar__nav",
          "aria-label": months ? "Previous year" : "Previous years",
          disabled: !canPrev,
          onClick: () => shift(-1),
          children: /* @__PURE__ */ jsx84(ChevronIcon, { size: "0.875em" })
        }
      ),
      onTitle ? /* @__PURE__ */ jsx84("button", { type: "button", className: "mui-calendar__title mui-calendar__title--button", "aria-live": "polite", onClick: onTitle, children: title }) : /* @__PURE__ */ jsx84("div", { className: "mui-calendar__title", "aria-live": "polite", children: title }),
      /* @__PURE__ */ jsx84(
        "button",
        {
          type: "button",
          className: "mui-calendar__nav mui-calendar__nav--next",
          "aria-label": months ? "Next year" : "Next years",
          disabled: !canNext,
          onClick: () => shift(1),
          children: /* @__PURE__ */ jsx84(ChevronIcon, { size: "0.875em" })
        }
      )
    ] }),
    /* @__PURE__ */ jsx84("div", { ref: grid, className: "mui-calendar__periods", role: "grid", "aria-label": months ? `Months of ${year}` : `Years ${title}`, children: [0, 1, 2, 3].map((row) => /* @__PURE__ */ jsx84("div", { role: "row", className: "mui-calendar__periods-row", children: values.slice(row * 3, row * 3 + 3).map((value) => {
      const disabled = off(value);
      return /* @__PURE__ */ jsx84("div", { role: "gridcell", "aria-selected": value === selected, children: /* @__PURE__ */ jsx84(
        "button",
        {
          type: "button",
          "data-period": value,
          className: [
            "mui-calendar__period-cell",
            value === selected && "mui-calendar__period-cell--selected",
            value === current && "mui-calendar__period-cell--current"
          ].filter(Boolean).join(" "),
          tabIndex: value === active ? 0 : -1,
          "data-autofocus": autoFocus && value === active ? "" : void 0,
          "aria-label": months ? `${label(value, "long")} ${year}` : value,
          "aria-current": value === current ? months ? "date" : "true" : void 0,
          "aria-disabled": disabled || void 0,
          onClick: () => !disabled && onPick(value),
          onKeyDown,
          onFocus: () => setFocused(value),
          children: label(value, "short")
        }
      ) }, value);
    }) }, row)) })
  ] });
}

// src/components/Calendar/Calendar.tsx
import { jsx as jsx85, jsxs as jsxs51 } from "react/jsx-runtime";
var monthOf = (iso) => iso.slice(0, 7);
var firstOf = (month) => `${month}-01`;
var SUNDAY = "2026-01-04";
var SCAN = 366;
var monthsBetween = (from, to) => Number(to.slice(0, 4)) * 12 + Number(to.slice(5, 7)) - (Number(from.slice(0, 4)) * 12 + Number(from.slice(5, 7)));
function Calendar(props) {
  const {
    mode = "single",
    min,
    max,
    isDateDisabled,
    month: monthProp,
    defaultMonth,
    onMonthChange,
    months = 1,
    weekStartsOn: weekStartProp,
    locale,
    size = "medium",
    showOutsideDays = months === 1,
    name,
    autoFocus = false,
    showWeekNumbers = false,
    renderDay,
    dayLabel,
    minDays,
    maxDays,
    allowBlockedInRange = false,
    "aria-label": ariaLabel,
    className = ""
  } = props;
  const range = mode === "range";
  const id = `mui-calendar-${useId9().replace(/:/g, "")}`;
  const root = useRef22(null);
  const [valueState, setValueState] = useState24(props.defaultValue ?? null);
  const value = props.value !== void 0 ? props.value : valueState;
  const setValue = (next) => {
    if (props.value === void 0) setValueState(next);
    props.onChange?.(next);
  };
  const single = !range && typeof value === "string" && parseISO(value) ? value : null;
  const rangeValue = range && value && typeof value === "object" && parseISO(value.start) ? value : null;
  const anchor = rangeValue && !rangeValue.end ? rangeValue.start : null;
  const today2 = today();
  const initialFocus = clampISO(single ?? rangeValue?.start ?? today2, min, max);
  const [monthState, setMonthState] = useState24(() => {
    if (defaultMonth) return defaultMonth;
    const start = monthOf(initialFocus);
    if (months > 1 && max) {
      const latest = monthOf(addMonths(startOfMonth(max), -(months - 1)));
      if (start > latest) return min && latest < monthOf(min) ? start : latest;
    }
    return start;
  });
  const month = monthProp ?? monthState;
  const setMonth = (next) => {
    if (next === month) return;
    if (monthProp === void 0) setMonthState(next);
    onMonthChange?.(next);
  };
  const first = firstOf(month);
  const last = endOfMonth(addMonths(first, months - 1));
  const [focusState, setFocusState] = useState24(initialFocus);
  const focused = focusState >= first && focusState <= last ? focusState : clampISO(clampISO(addMonths(focusState, monthsBetween(monthOf(focusState), month)), min, max), first, last);
  const [hover, setHover] = useState24(null);
  const moveFocus = useRef22(false);
  const weekStart = weekStartProp ?? localeWeekStart(locale);
  const blocked = (iso) => min !== void 0 && iso < min || max !== void 0 && iso > max || Boolean(isDateDisabled?.(iso));
  const reach = useMemo3(() => {
    if (!anchor) return null;
    const limit = maxDays ? maxDays - 1 : SCAN;
    let lo = addDays(anchor, -limit);
    let hi = addDays(anchor, limit);
    if (!allowBlockedInRange) {
      for (let i = 1; i <= limit; i++) {
        if (blocked(addDays(anchor, i))) {
          hi = addDays(anchor, i - 1);
          break;
        }
      }
      for (let i = 1; i <= limit; i++) {
        if (blocked(addDays(anchor, -i))) {
          lo = addDays(anchor, -(i - 1));
          break;
        }
      }
    }
    return { lo, hi, near: minDays && minDays > 1 ? minDays - 1 : 0 };
  }, [anchor, maxDays, minDays, allowBlockedInRange, min, max, isDateDisabled]);
  const outOfReach = (iso) => {
    if (!reach || !anchor) return false;
    if (iso < reach.lo || iso > reach.hi) return true;
    const gap = Math.abs(daysBetween(anchor, iso));
    return reach.near > 0 && gap < reach.near && iso !== anchor;
  };
  const disabled = (iso) => blocked(iso) || outOfReach(iso);
  const [view, setView] = useState24("days");
  const [viewYear, setViewYear] = useState24(Number(month.slice(0, 4)));
  const go = (iso) => {
    const target = clampISO(iso, min, max);
    if (target < first) setMonth(monthOf(target));
    else if (target > last) setMonth(monthOf(addMonths(startOfMonth(target), -(months - 1))));
    setFocusState(target);
    moveFocus.current = true;
  };
  useEffect23(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    root.current?.querySelector(`[data-date="${focused}"]:not([data-outside])`)?.focus();
  });
  const pick = (iso) => {
    if (disabled(iso)) return;
    setFocusState(iso);
    if (iso < first || iso > last) go(iso);
    if (!range) {
      setValue(iso);
      return;
    }
    if (!anchor) setValue({ start: iso, end: null });
    else setValue(iso < anchor ? { start: iso, end: anchor } : { start: anchor, end: iso });
    setHover(null);
  };
  const onKeyDown = (event) => {
    const from = event.currentTarget.dataset.date;
    const offset = (weekday(from) - weekStart + 7) % 7;
    const moves = {
      ArrowLeft: () => addDays(from, -1),
      ArrowRight: () => addDays(from, 1),
      ArrowUp: () => addDays(from, -7),
      ArrowDown: () => addDays(from, 7),
      Home: () => addDays(from, -offset),
      End: () => addDays(from, 6 - offset),
      PageUp: () => addMonths(from, event.shiftKey ? -12 : -1),
      PageDown: () => addMonths(from, event.shiftKey ? 12 : 1)
    };
    const move2 = moves[event.key];
    if (!move2) return;
    event.preventDefault();
    const target = move2();
    go(target);
    if (anchor) setHover(clampISO(target, min, max));
  };
  const preview = anchor ? hover ?? null : null;
  const span = rangeValue?.end != null ? { start: rangeValue.start, end: rangeValue.end } : anchor && preview ? preview < anchor ? { start: preview, end: anchor } : { start: anchor, end: preview } : anchor ? { start: anchor, end: anchor } : null;
  const labels = useMemo3(() => {
    const short = Array.from({ length: 7 }, (_, i) => addDays(SUNDAY, (weekStart + i) % 7));
    return short.map((iso) => ({
      short: formatISO(iso, locale, { weekday: size === "small" ? "narrow" : "short" }),
      long: formatISO(iso, locale, { weekday: "long" })
    }));
  }, [locale, weekStart, size]);
  const canPrev = !min || addDays(first, -1) >= min;
  const canNext = !max || addDays(last, 1) <= max;
  const formValue = !range ? single : rangeValue?.end ? `${rangeValue.start}/${rangeValue.end}` : null;
  const renderMonth = (index) => {
    const monthFirst = addMonths(first, index);
    const title = formatISO(monthFirst, locale, { month: "long", year: "numeric" });
    const monthLast = endOfMonth(monthFirst);
    const gridStart = addDays(monthFirst, -((weekday(monthFirst) - weekStart + 7) % 7));
    const titleId = `${id}-title-${index}`;
    const weeks = Array.from({ length: 6 }, (_, w) => Array.from({ length: 7 }, (_2, d) => addDays(gridStart, w * 7 + d)));
    return /* @__PURE__ */ jsxs51("div", { className: "mui-calendar__month", children: [
      /* @__PURE__ */ jsxs51("div", { className: "mui-calendar__header", children: [
        index === 0 ? /* @__PURE__ */ jsx85(
          "button",
          {
            type: "button",
            className: "mui-calendar__nav",
            "aria-label": "Previous month",
            disabled: !canPrev,
            onClick: () => setMonth(monthOf(addMonths(first, -1))),
            children: /* @__PURE__ */ jsx85(ChevronIcon, { size: "0.875em" })
          }
        ) : /* @__PURE__ */ jsx85("span", { className: "mui-calendar__nav-spacer", "aria-hidden": "true" }),
        index === 0 ? /* @__PURE__ */ jsx85(
          "button",
          {
            type: "button",
            className: "mui-calendar__title mui-calendar__title--button",
            id: titleId,
            "aria-live": "polite",
            "aria-label": `${title}, choose a month`,
            onClick: () => {
              setViewYear(Number(month.slice(0, 4)));
              setView("months");
            },
            children: title
          }
        ) : /* @__PURE__ */ jsx85("div", { className: "mui-calendar__title", id: titleId, "aria-live": "polite", children: title }),
        index === months - 1 ? /* @__PURE__ */ jsx85(
          "button",
          {
            type: "button",
            className: "mui-calendar__nav mui-calendar__nav--next",
            "aria-label": "Next month",
            disabled: !canNext,
            onClick: () => setMonth(monthOf(addMonths(first, 1))),
            children: /* @__PURE__ */ jsx85(ChevronIcon, { size: "0.875em" })
          }
        ) : /* @__PURE__ */ jsx85("span", { className: "mui-calendar__nav-spacer", "aria-hidden": "true" })
      ] }),
      /* @__PURE__ */ jsxs51("table", { className: "mui-calendar__grid", role: "grid", "aria-labelledby": titleId, "aria-multiselectable": range || void 0, children: [
        /* @__PURE__ */ jsx85("thead", { children: /* @__PURE__ */ jsxs51("tr", { children: [
          showWeekNumbers && /* @__PURE__ */ jsx85("th", { scope: "col", className: "mui-calendar__weekday mui-calendar__weekday--week", children: /* @__PURE__ */ jsx85("abbr", { title: "Week", children: size === "small" ? "#" : "Wk" }) }),
          labels.map((label) => /* @__PURE__ */ jsx85("th", { scope: "col", className: "mui-calendar__weekday", children: /* @__PURE__ */ jsx85("abbr", { title: label.long, children: label.short }) }, label.long))
        ] }) }),
        /* @__PURE__ */ jsx85("tbody", { onPointerLeave: () => setHover(null), children: weeks.map((week) => /* @__PURE__ */ jsxs51("tr", { children: [
          showWeekNumbers && /* @__PURE__ */ jsx85("th", { scope: "row", className: "mui-calendar__week", children: isoWeek(week[0]) }),
          week.map((iso) => {
            const outside = iso < monthFirst || iso > monthLast;
            if (outside && !showOutsideDays) return /* @__PURE__ */ jsx85("td", { className: "mui-calendar__cell", role: "presentation" }, iso);
            const off = disabled(iso);
            const inSpan = span !== null && iso >= span.start && iso <= span.end;
            const isStart = span !== null && iso === span.start;
            const isEnd = span !== null && iso === span.end;
            const selected = range ? inSpan && !(anchor && preview && iso !== anchor) : iso === single;
            const endpoint = range ? (isStart || isEnd) && (rangeValue?.end != null || iso === anchor || iso === preview) : selected;
            const classes = [
              "mui-calendar__cell",
              outside && "mui-calendar__cell--outside",
              off && "mui-calendar__cell--disabled",
              iso === today2 && "mui-calendar__cell--today",
              endpoint && "mui-calendar__cell--selected",
              range && inSpan && span.start !== span.end && "mui-calendar__cell--in-range",
              range && isStart && span.start !== span.end && "mui-calendar__cell--range-start",
              range && isEnd && span.start !== span.end && "mui-calendar__cell--range-end",
              range && anchor && preview && inSpan && "mui-calendar__cell--preview",
              renderDay && "mui-calendar__cell--meta"
            ].filter(Boolean).join(" ");
            const tabbable = iso === focused && !outside;
            return /* @__PURE__ */ jsx85("td", { role: "gridcell", className: classes, "aria-selected": selected, children: /* @__PURE__ */ jsxs51(
              "button",
              {
                type: "button",
                className: "mui-calendar__day",
                "data-date": iso,
                "data-outside": outside || void 0,
                "data-autofocus": autoFocus && tabbable ? "" : void 0,
                tabIndex: tabbable ? 0 : -1,
                "aria-label": [
                  formatISO(iso, locale, { weekday: "long", year: "numeric", month: "long", day: "numeric" }),
                  dayLabel?.(iso)
                ].filter(Boolean).join(", "),
                "aria-current": iso === today2 ? "date" : void 0,
                "aria-disabled": off || void 0,
                onClick: () => pick(iso),
                onKeyDown,
                onFocus: () => {
                  if (!outside) setFocusState(iso);
                  if (anchor) setHover(iso);
                },
                onPointerEnter: () => anchor && !off && setHover(iso),
                children: [
                  /* @__PURE__ */ jsx85("span", { className: "mui-calendar__num", children: dayNumber(iso, locale) }),
                  renderDay && /* @__PURE__ */ jsx85("span", { className: "mui-calendar__meta", children: renderDay(iso) })
                ]
              }
            ) }, iso);
          })
        ] }, week[0])) })
      ] })
    ] }, monthFirst);
  };
  return /* @__PURE__ */ jsxs51(
    "div",
    {
      ref: root,
      className: [
        "mui-calendar",
        `mui-calendar--${size}`,
        months > 1 && "mui-calendar--multi",
        showWeekNumbers && "mui-calendar--weeks",
        className
      ].filter(Boolean).join(" "),
      role: "group",
      "aria-label": ariaLabel,
      children: [
        view === "days" ? Array.from({ length: months }, (_, i) => renderMonth(i)) : /* @__PURE__ */ jsx85(
          PeriodGrid,
          {
            view,
            year: viewYear,
            onYearChange: setViewYear,
            selected: view === "months" ? month : month.slice(0, 4),
            min,
            max,
            locale,
            autoFocus: true,
            width: `calc(${showWeekNumbers ? 8 : 7} * var(--mui-calendar-cell))`,
            onTitle: view === "months" ? () => setView("years") : void 0,
            onPick: (picked) => {
              if (view === "years") {
                setViewYear(Number(picked));
                setView("months");
                return;
              }
              setMonth(picked);
              setFocusState(clampISO(addMonths(focused, monthsBetween(monthOf(focused), picked)), min, max));
              setView("days");
              moveFocus.current = true;
            }
          },
          view
        ),
        name && /* @__PURE__ */ jsx85("input", { type: "hidden", name, value: formValue ?? "" })
      ]
    }
  );
}

// src/components/DatePicker/DatePicker.tsx
import { useEffect as useEffect24, useId as useId10, useRef as useRef23, useState as useState25 } from "react";
import { Fragment as Fragment10, jsx as jsx86, jsxs as jsxs52 } from "react/jsx-runtime";
var PHONE2 = "(max-width: 640px)";
var MEDIUM = { dateStyle: "medium" };
var SHORT = { month: "short", day: "numeric" };
var SHORT_YEAR = { month: "short", day: "numeric", year: "numeric" };
var RANGE_SPLIT = /\s+(?:–|—|-|to)\s+|\s*[–—]\s*/i;
var same = (a, b) => a === b || a !== null && b !== null && typeof a === "object" && typeof b === "object" && a.start === b.start && a.end === b.end;
function relativeDay(iso, locale) {
  const diff = daysBetween(today(), iso);
  if (Math.abs(diff) > 1) return null;
  const words = new Intl.RelativeTimeFormat(locale, { numeric: "auto" }).format(diff, "day");
  return words.charAt(0).toLocaleUpperCase(locale) + words.slice(1);
}
function DatePicker(props) {
  const {
    variant = "field",
    mode = "single",
    min,
    max,
    isDateDisabled,
    months = 1,
    weekStartsOn,
    locale,
    format: formatProp,
    relative = true,
    size = "medium",
    placeholder: placeholderProp,
    clearable = true,
    showToday = true,
    align: alignProp,
    typedYear = "current",
    showWeekNumbers,
    renderDay,
    dayLabel,
    invalid = false,
    disabled = false,
    name,
    id,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    "aria-describedby": ariaDescribedBy,
    className = ""
  } = props;
  const range = mode === "range";
  const rangeProps = range ? props : null;
  const presets = props.presets ?? [];
  const trigger = variant === "trigger";
  const align = alignProp ?? (trigger ? "start" : "end");
  const placeholder = placeholderProp ?? (trigger ? range ? "Pick dates" : "Pick a date" : void 0);
  const field = useRef23(null);
  const [open, setOpen] = useState25(false);
  const labelId = `mui-date-picker-${useId10().replace(/:/g, "")}-label`;
  const group = useFormGroupField(invalid, ariaDescribedBy);
  const [valueState, setValueState] = useState25(props.defaultValue ?? null);
  const value = props.value !== void 0 ? props.value : valueState;
  const setValue = (next) => {
    if (props.value === void 0) setValueState(next);
    props.onChange?.(next);
  };
  const single = !range && typeof value === "string" && parseISO(value) ? value : null;
  const span = range && value && typeof value === "object" && parseISO(value.start) && parseISO(value.end) ? value : null;
  const hasValue = Boolean(single ?? span);
  const thisYear = String((/* @__PURE__ */ new Date()).getFullYear());
  const picked = [single, span?.start, span?.end].filter(Boolean);
  const format = formatProp ?? (trigger ? picked.every((iso) => iso.startsWith(thisYear)) ? SHORT : SHORT_YEAR : MEDIUM);
  const display = () => single ? formatISO(single, locale, format) : span ? span.start === span.end ? formatISO(span.start, locale, format) : formatRangeISO(span.start, span.end, locale, format) : "";
  const [text, setText] = useState25(display);
  const [editing, setEditing] = useState25(false);
  const shown = display();
  useEffect24(() => {
    if (!editing) setText(shown);
  }, [shown, editing]);
  const allowed2 = (iso) => clampISO(iso, min, max) === iso && !isDateDisabled?.(iso);
  const commit = () => {
    setEditing(false);
    if (text === shown) return;
    if (!text.trim()) {
      setValue(null);
      return;
    }
    if (!range) {
      const iso = parseTyped(text, locale, void 0, typedYear);
      if (iso && allowed2(iso)) setValue(iso);
      else setText(shown);
      return;
    }
    const [a = "", b] = text.split(RANGE_SPLIT);
    const year = /\d{4}/;
    let start = parseTyped(a, locale, void 0, typedYear);
    let end = b ? parseTyped(b, locale, start ? parseISO(start) : void 0) : start;
    if (start && end && b) {
      if (!year.test(a) && year.test(b)) {
        start = `${end.slice(0, 4)}${start.slice(4)}`;
        if (start > end) start = addMonths(start, -12);
      } else if (end < start && !year.test(b)) {
        end = addMonths(end, 12);
      }
    }
    if (start && end && parseISO(start) && allowed2(start) && allowed2(end)) setValue(end < start ? { start: end, end: start } : { start, end });
    else setText(shown);
  };
  const onKeyDown = (event) => {
    if (event.key === "Enter") {
      if (text !== shown) event.preventDefault();
      commit();
    } else if (event.key === "ArrowDown" && event.altKey) {
      event.preventDefault();
      commit();
      setOpen(true);
    }
  };
  const phone = typeof window !== "undefined" && window.matchMedia?.(PHONE2).matches;
  const formValue = single ?? (span ? `${span.start}/${span.end}` : "");
  const buttonLabel = `${range ? "Choose dates" : "Choose date"}${shown ? `, ${shown}` : ""}`;
  const today2 = today();
  const todayWord = relativeDay(today2, locale) ?? "Today";
  const triggerText = trigger && relative && single ? relativeDay(single, locale) ?? shown : shown;
  const classes = [
    "mui-date-picker",
    `mui-date-picker--${size}`,
    trigger && "mui-date-picker--trigger",
    !trigger && clearable && hasValue && "mui-date-picker--clearable",
    disabled && "mui-date-picker--disabled",
    trigger && group.invalid && "mui-date-picker--invalid",
    className
  ].filter(Boolean).join(" ");
  const calendarProps = {
    autoFocus: true,
    min,
    max,
    isDateDisabled,
    months: phone ? 1 : months,
    weekStartsOn,
    locale,
    showWeekNumbers,
    renderDay,
    dayLabel
  };
  const content = ({ close: close2 }) => {
    const choose = (next) => {
      setValue(next);
      close2();
    };
    const calendar = rangeProps ? /* @__PURE__ */ jsx86(
      Calendar,
      {
        ...calendarProps,
        mode: "range",
        defaultValue: span,
        minDays: rangeProps.minDays,
        maxDays: rangeProps.maxDays,
        allowBlockedInRange: rangeProps.allowBlockedInRange,
        onChange: (next) => next?.end && choose(next)
      }
    ) : /* @__PURE__ */ jsx86(Calendar, { ...calendarProps, defaultValue: single, onChange: (next) => choose(next) });
    if (!presets.length) return calendar;
    return /* @__PURE__ */ jsxs52("div", { className: "mui-date-picker__layout", children: [
      /* @__PURE__ */ jsx86("div", { className: "mui-date-picker__presets", role: "group", "aria-label": "Presets", children: presets.map((preset) => {
        const resolve = () => typeof preset.value === "function" ? preset.value() : preset.value;
        const active = same(resolve(), value);
        return /* @__PURE__ */ jsx86(
          "button",
          {
            type: "button",
            className: ["mui-date-picker__preset", active && "mui-date-picker__preset--active"].filter(Boolean).join(" "),
            "aria-pressed": active,
            onClick: () => choose(resolve()),
            children: preset.label
          },
          preset.label
        );
      }) }),
      calendar
    ] });
  };
  const footer = clearable && hasValue || showToday && !range && allowed2(today2) ? ({ close: close2 }) => /* @__PURE__ */ jsxs52(Fragment10, { children: [
    clearable && hasValue && /* @__PURE__ */ jsx86(
      "button",
      {
        type: "button",
        className: "mui-date-picker__footer-button",
        onClick: () => {
          setValue(null);
          close2();
        },
        children: "Clear"
      }
    ),
    showToday && !range && allowed2(today2) && /* @__PURE__ */ jsx86(
      "button",
      {
        type: "button",
        className: "mui-date-picker__footer-button mui-date-picker__footer-button--today",
        onClick: () => {
          setValue(today2);
          close2();
        },
        children: todayWord
      }
    )
  ] }) : void 0;
  const popover = (child, anchor) => /* @__PURE__ */ jsx86(
    Popover,
    {
      open,
      onOpenChange: setOpen,
      anchor,
      align,
      width: "auto",
      "aria-label": range ? "Choose dates" : "Choose date",
      className: "mui-date-picker__popover",
      content,
      footer,
      children: child
    }
  );
  if (trigger) {
    const label = ariaLabel ? `${ariaLabel}, ${triggerText || placeholder}` : void 0;
    return /* @__PURE__ */ jsxs52("div", { className: classes, children: [
      popover(
        /* @__PURE__ */ jsxs52(
          "button",
          {
            type: "button",
            id,
            className: "mui-date-picker__trigger",
            disabled,
            "aria-label": label,
            "aria-labelledby": !ariaLabel && ariaLabelledBy ? `${ariaLabelledBy} ${labelId}` : void 0,
            "aria-describedby": group.describedBy,
            children: [
              /* @__PURE__ */ jsx86(CalendarIcon, { className: "mui-date-picker__trigger-icon" }),
              /* @__PURE__ */ jsx86(
                "span",
                {
                  id: labelId,
                  className: triggerText ? "mui-date-picker__trigger-label" : "mui-date-picker__trigger-label mui-date-picker__trigger-label--empty",
                  children: triggerText || placeholder
                }
              ),
              /* @__PURE__ */ jsx86(ChevronIcon, { className: "mui-date-picker__trigger-chevron", size: "0.75em" })
            ]
          }
        )
      ),
      name && /* @__PURE__ */ jsx86("input", { type: "hidden", name, value: formValue })
    ] });
  }
  return /* @__PURE__ */ jsxs52("div", { ref: field, className: classes, children: [
    /* @__PURE__ */ jsx86(
      Input,
      {
        id,
        size,
        value: text,
        placeholder,
        invalid,
        disabled,
        autoComplete: "off",
        "aria-label": ariaLabel,
        "aria-labelledby": ariaLabelledBy,
        "aria-describedby": ariaDescribedBy,
        onFocus: () => setEditing(true),
        onChange: (event) => {
          setEditing(true);
          setText(event.target.value);
        },
        onBlur: commit,
        onKeyDown
      }
    ),
    /* @__PURE__ */ jsxs52("div", { className: "mui-date-picker__actions", children: [
      clearable && hasValue && !disabled && /* @__PURE__ */ jsx86(
        "button",
        {
          type: "button",
          className: "mui-date-picker__button mui-date-picker__button--clear",
          "aria-label": range ? "Clear dates" : "Clear date",
          onClick: () => {
            setValue(null);
            setText("");
            field.current?.querySelector(".mui-input")?.focus();
          },
          children: /* @__PURE__ */ jsx86(CloseIcon, { size: "0.875em" })
        }
      ),
      popover(
        /* @__PURE__ */ jsx86("button", { type: "button", className: "mui-date-picker__button", "aria-label": buttonLabel, disabled, children: /* @__PURE__ */ jsx86(CalendarIcon, {}) }),
        field
      )
    ] }),
    name && /* @__PURE__ */ jsx86("input", { type: "hidden", name, value: formValue })
  ] });
}

// src/components/MonthPicker/MonthPicker.tsx
import { useId as useId11, useState as useState26 } from "react";
import { Fragment as Fragment11, jsx as jsx87, jsxs as jsxs53 } from "react/jsx-runtime";
var MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;
function MonthPicker({
  value: valueProp,
  defaultValue = null,
  onChange,
  min,
  max,
  locale,
  format = { month: "short", year: "numeric" },
  size = "medium",
  placeholder = "Pick a month",
  clearable = true,
  align = "start",
  invalid = false,
  disabled = false,
  name,
  id,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
  className = ""
}) {
  const [valueState, setValueState] = useState26(defaultValue);
  const raw = valueProp !== void 0 ? valueProp : valueState;
  const value = raw && MONTH.test(raw) ? raw : null;
  const setValue = (next) => {
    if (valueProp === void 0) setValueState(next);
    onChange?.(next);
  };
  const [open, setOpen] = useState26(false);
  const [view, setView] = useState26("months");
  const now = /* @__PURE__ */ new Date();
  const thisMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  const [year, setYear] = useState26(Number((value ?? thisMonth).slice(0, 4)));
  const labelId = `mui-month-picker-${useId11().replace(/:/g, "")}-label`;
  const group = useFormGroupField(invalid, ariaDescribedBy);
  const shown = value ? formatter(locale, format).format(new Date(Date.UTC(Number(value.slice(0, 4)), Number(value.slice(5)) - 1, 1))) : "";
  const inRange = (month) => (!min || month >= min.slice(0, 7)) && (!max || month <= max.slice(0, 7));
  const label = ariaLabel ? `${ariaLabel}, ${shown || placeholder}` : void 0;
  return /* @__PURE__ */ jsxs53(
    "div",
    {
      className: [
        "mui-date-picker",
        "mui-date-picker--trigger",
        `mui-date-picker--${size}`,
        "mui-month-picker",
        disabled && "mui-date-picker--disabled",
        group.invalid && "mui-date-picker--invalid",
        className
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ jsx87(
          Popover,
          {
            open,
            onOpenChange: (next) => {
              setOpen(next);
              if (next) {
                setView("months");
                setYear(Number((value ?? thisMonth).slice(0, 4)));
              }
            },
            align,
            width: "auto",
            "aria-label": "Choose month",
            className: "mui-date-picker__popover",
            content: ({ close: close2 }) => /* @__PURE__ */ jsx87("div", { className: "mui-calendar mui-calendar--medium", children: /* @__PURE__ */ jsx87(
              PeriodGrid,
              {
                view,
                year,
                onYearChange: setYear,
                selected: view === "months" ? value : value?.slice(0, 4),
                min,
                max,
                locale,
                autoFocus: true,
                onTitle: view === "months" ? () => setView("years") : void 0,
                onPick: (picked) => {
                  if (view === "years") {
                    setYear(Number(picked));
                    setView("months");
                    return;
                  }
                  setValue(picked);
                  close2();
                }
              },
              view
            ) }),
            footer: clearable ? ({ close: close2 }) => /* @__PURE__ */ jsxs53(Fragment11, { children: [
              value && /* @__PURE__ */ jsx87(
                "button",
                {
                  type: "button",
                  className: "mui-date-picker__footer-button",
                  onClick: () => {
                    setValue(null);
                    close2();
                  },
                  children: "Clear"
                }
              ),
              inRange(thisMonth) && /* @__PURE__ */ jsx87(
                "button",
                {
                  type: "button",
                  className: "mui-date-picker__footer-button mui-date-picker__footer-button--today",
                  onClick: () => {
                    setValue(thisMonth);
                    close2();
                  },
                  children: "This month"
                }
              )
            ] }) : void 0,
            children: /* @__PURE__ */ jsxs53(
              "button",
              {
                type: "button",
                id,
                className: "mui-date-picker__trigger",
                disabled,
                "aria-label": label,
                "aria-labelledby": !ariaLabel && ariaLabelledBy ? `${ariaLabelledBy} ${labelId}` : void 0,
                "aria-describedby": group.describedBy,
                children: [
                  /* @__PURE__ */ jsx87(CalendarIcon, { className: "mui-date-picker__trigger-icon" }),
                  /* @__PURE__ */ jsx87("span", { id: labelId, className: shown ? "mui-date-picker__trigger-label" : "mui-date-picker__trigger-label mui-date-picker__trigger-label--empty", children: shown || placeholder }),
                  /* @__PURE__ */ jsx87(ChevronIcon, { className: "mui-date-picker__trigger-chevron", size: "0.75em" })
                ]
              }
            )
          }
        ),
        name && /* @__PURE__ */ jsx87("input", { type: "hidden", name, value: value ?? "" })
      ]
    }
  );
}

// src/useRevealOnScroll.ts
import { useEffect as useEffect25 } from "react";
function useRevealOnScroll(ref, options, deps = []) {
  useEffect25(() => revealOnScroll(ref?.current ?? document, options), deps);
}

// src/components/TimePicker/TimePicker.tsx
import { useEffect as useEffect29, useId as useId13, useMemo as useMemo4, useRef as useRef26, useState as useState30 } from "react";

// src/lib/time.ts
var HM = /^([01]\d|2[0-3]):([0-5]\d)$/;
function toMinutes(value) {
  const match = value ? HM.exec(value) : null;
  return match ? Number(match[1]) * 60 + Number(match[2]) : null;
}
var fromMinutes = (minutes) => {
  const m = (minutes % 1440 + 1440) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
};
var at = (minutes) => new Date(Date.UTC(2e3, 0, 1, Math.floor(minutes / 60), minutes % 60));
var formatters2 = /* @__PURE__ */ new Map();
function timeFormatter(locale, hour12) {
  const key = `${locale ?? ""}|${hour12 ?? ""}`;
  let fmt = formatters2.get(key);
  if (!fmt) {
    fmt = new Intl.DateTimeFormat(locale, { hour: "numeric", minute: "2-digit", hour12, timeZone: "UTC" });
    formatters2.set(key, fmt);
  }
  return fmt;
}
function localeHour12(locale) {
  const resolved = new Intl.DateTimeFormat(locale, { hour: "numeric" }).resolvedOptions();
  const cycle = "hourCycle" in resolved ? resolved.hourCycle : void 0;
  return cycle === "h11" || cycle === "h12";
}
var formatTime = (value, locale, hour12) => timeFormatter(locale, hour12).format(at(toMinutes(value)));
function formatTimeRange(start, end, locale, hour12) {
  const fmt = timeFormatter(locale, hour12);
  const a = at(toMinutes(start));
  const b = at(toMinutes(end));
  return fmt.formatRange ? fmt.formatRange(a, b) : `${fmt.format(a)} \u2013 ${fmt.format(b)}`;
}
function formatDuration(minutes, locale) {
  if (minutes < 60) return new Intl.NumberFormat(locale, { style: "unit", unit: "minute", unitDisplay: "short" }).format(minutes);
  return new Intl.NumberFormat(locale, { style: "unit", unit: "hour", unitDisplay: "short", maximumFractionDigits: 2 }).format(minutes / 60);
}
function dayPeriods(locale) {
  const word = (h) => new Intl.DateTimeFormat(locale, { hour: "numeric", hour12: true, timeZone: "UTC" }).formatToParts(at(h * 60)).find((p) => p.type === "dayPeriod")?.value.toLocaleLowerCase(locale).replace(/[.\s]/g, "");
  return { am: ["a", "am", word(1)].filter(Boolean), pm: ["p", "pm", word(13)].filter(Boolean) };
}
function parseTypedTime(text, locale) {
  const raw = text.trim().toLocaleLowerCase(locale);
  if (!raw) return null;
  if (raw === "noon") return "12:00";
  if (raw === "midnight") return "00:00";
  const marker = raw.replace(/[\d\s:.h]/g, "").replace(/\./g, "");
  const { am, pm } = dayPeriods(locale);
  const isPm = marker !== "" && pm.includes(marker);
  const isAm = marker !== "" && am.includes(marker);
  if (marker && !isPm && !isAm) return null;
  const digits = raw.match(/\d+/g) ?? [];
  let h;
  let m = 0;
  if (digits.length >= 2) {
    h = Number(digits[0]);
    m = Number(digits[1].padEnd(2, "0").slice(0, 2));
  } else if (digits.length === 1) {
    const d = digits[0];
    if (d.length <= 2) h = Number(d);
    else if (d.length === 3) [h, m] = [Number(d.slice(0, 1)), Number(d.slice(1))];
    else if (d.length === 4) [h, m] = [Number(d.slice(0, 2)), Number(d.slice(2))];
    else return null;
  } else {
    return null;
  }
  if (isPm || isAm) {
    if (h < 1 || h > 12) return null;
    if (isPm && h < 12) h += 12;
    if (isAm && h === 12) h = 0;
  }
  if (h > 23 || m > 59) return null;
  return fromMinutes(h * 60 + m);
}

// src/components/TimePicker/ClockPopover.tsx
import { useEffect as useEffect27, useState as useState28 } from "react";

// src/components/TimePicker/ClockDial.tsx
import { useEffect as useEffect26, useId as useId12, useRef as useRef24, useState as useState27 } from "react";
import { jsx as jsx88, jsxs as jsxs54 } from "react/jsx-runtime";
var SIZE = 240;
var C = SIZE / 2;
var OUTER = 96;
var INNER = 64;
var polar = (deg, r) => {
  const rad = (deg - 90) * Math.PI / 180;
  return { x: C + r * Math.cos(rad), y: C + r * Math.sin(rad) };
};
function ClockDial({ value, onChange, hour12, step, locale, allowed: allowed2, onCommit, autoFocus = false }) {
  const id = useId12().replace(/:/g, "");
  const total = toMinutes(value) ?? 0;
  const h24 = Math.floor(total / 60);
  const minute = total % 60;
  const pm = h24 >= 12;
  const [mode, setMode] = useState27("hours");
  const face = useRef24(null);
  const dragging = useRef24(false);
  const snap = step < 60 && 60 % step === 0 ? step : 1;
  const ok = (h, m) => allowed2(fromMinutes(h * 60 + m));
  const nearestMinute = (h, m) => {
    for (let d = 0; d <= 30; d++) {
      if (ok(h, (m + d) % 60)) return (m + d) % 60;
      if (ok(h, (m - d + 60) % 60)) return (m - d + 60) % 60;
    }
    return m;
  };
  const anyMinute = (h) => {
    for (let m = 0; m < 60; m++) if (ok(h, m)) return true;
    return false;
  };
  const set = (h, m) => onChange(fromMinutes((h + 24) % 24 * 60 + (m + 60) % 60));
  const setHour = (h) => {
    const hh = (h + 24) % 24;
    set(hh, nearestMinute(hh, minute));
  };
  const stepTo = (from, by, dir) => {
    for (let i = by; i < 1440 + by; i++) {
      const t = fromMinutes(((from + dir * i) % 1440 + 1440) % 1440);
      if (allowed2(t)) return t;
    }
    return fromMinutes(from);
  };
  const hourOn12 = h24 % 12 === 0 ? 12 : h24 % 12;
  const innerRing = !hour12 && (h24 === 0 || h24 > 12);
  const handDeg = mode === "hours" ? h24 % 12 * 30 : minute * 6;
  const handR = mode === "hours" && innerRing ? INNER : OUTER;
  const turn = useRef24(handDeg);
  const delta = (handDeg - turn.current % 360 + 540) % 360 - 180;
  const angle = turn.current + delta;
  useEffect26(() => {
    turn.current = angle;
  });
  const typed = useRef24({ digits: "", at: 0 });
  const typeDigit = (digit) => {
    const now = Date.now();
    const buffer = now - typed.current.at < 1e3 ? typed.current.digits + digit : digit;
    typed.current = { digits: buffer, at: now };
    const n = Number(buffer);
    if (mode === "hours") {
      const top = hour12 ? 12 : 23;
      if (n > top) return typed.current = { digits: "", at: 0 };
      const here = n % 12 + (pm ? 12 : 0);
      const h = hour12 && !anyMinute(here) && anyMinute((here + 12) % 24) ? (here + 12) % 24 : hour12 ? here : n;
      if (!hour12 || n > 0) setHour(h);
      if (buffer.length === 2 || n * 10 > top) {
        typed.current = { digits: "", at: now };
        setMode("minutes");
      }
    } else {
      if (n > 59) return typed.current = { digits: "", at: 0 };
      set(h24, buffer.length === 2 ? n : n * 10);
      if (buffer.length === 2) typed.current = { digits: "", at: 0 };
    }
  };
  const reachable = mode === "hours" ? Array.from({ length: 24 }, (_, h) => h).filter(anyMinute) : Array.from({ length: 60 }, (_, m) => m).filter((m) => ok(h24, m));
  const fromPointer = (event) => {
    const box = face.current.getBoundingClientRect();
    const scale = SIZE / box.width;
    const dx = (event.clientX - box.left) * scale - C;
    const dy = (event.clientY - box.top) * scale - C;
    const deg = (Math.atan2(dx, -dy) * 180 / Math.PI + 360) % 360;
    if (mode === "hours") {
      const slot = Math.round(deg / 30) % 12;
      const dist = Math.hypot(dx, dy);
      let h;
      if (hour12) h = (slot === 0 ? 12 : slot) % 12 + (pm ? 12 : 0);
      else if (dist < (OUTER + INNER) / 2) h = slot === 0 ? 0 : slot + 12;
      else h = slot === 0 ? 12 : slot;
      setHour(h);
    } else {
      set(h24, nearestMinute(h24, Math.round(deg / 6 / snap) * snap % 60));
    }
  };
  const onPointerDown = (event) => {
    dragging.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.focus({ preventScroll: true });
    fromPointer(event);
  };
  const onPointerMove = (event) => {
    if (dragging.current) fromPointer(event);
  };
  const onPointerUp = () => {
    if (!dragging.current) return;
    dragging.current = false;
    if (mode === "hours") setMode("minutes");
    else onCommit?.();
  };
  const onKeyDown = (event) => {
    if (/^\d$/.test(event.key)) {
      event.preventDefault();
      return typeDigit(event.key);
    }
    const hours = mode === "hours";
    const by = (n, dir) => () => hours ? setHour(h24 + dir * n) : onChange(stepTo(total, n, dir));
    const keys = {
      ArrowUp: by(hours ? 1 : snap, 1),
      ArrowRight: by(hours ? 1 : snap, 1),
      ArrowDown: by(hours ? 1 : snap, -1),
      ArrowLeft: by(hours ? 1 : snap, -1),
      PageUp: by(hours ? 3 : 15, 1),
      PageDown: by(hours ? 3 : 15, -1),
      Home: () => hours ? setHour(reachable[0] ?? 0) : set(h24, reachable[0] ?? 0),
      End: () => hours ? setHour(reachable[reachable.length - 1] ?? 23) : set(h24, reachable[reachable.length - 1] ?? 59),
      Enter: () => hours ? setMode("minutes") : onCommit?.()
    };
    if (hour12 && (event.key === "a" || event.key === "p")) {
      event.preventDefault();
      if (pm !== (event.key === "p")) setHour(h24 + 12);
      return;
    }
    const run = keys[event.key];
    if (!run) return;
    event.preventDefault();
    event.stopPropagation();
    run();
  };
  const two = (n) => String(n).padStart(2, "0");
  const labels = mode === "hours" ? [
    ...Array.from({ length: 12 }, (_, i) => {
      const shownHour = i === 0 ? 12 : i;
      const h = hour12 ? shownHour % 12 + (pm ? 12 : 0) : shownHour;
      return { key: `o${i}`, text: hour12 ? String(shownHour) : two(shownHour), deg: i * 30, r: OUTER, on: h === h24, dim: !anyMinute(h), small: false };
    }),
    ...hour12 ? [] : Array.from({ length: 12 }, (_, i) => {
      const h = i === 0 ? 0 : i + 12;
      return { key: `i${i}`, text: two(h), deg: i * 30, r: INNER, on: h === h24, dim: !anyMinute(h), small: true };
    })
  ] : Array.from({ length: 12 }, (_, i) => {
    const m = i * 5;
    return { key: `m${i}`, text: two(m), deg: m * 6, r: OUTER, on: m === minute, dim: !allowed2(fromMinutes(h24 * 60 + m)), small: false };
  });
  const valueText = formatTime(value, locale, hour12);
  const amText = new Intl.DateTimeFormat(locale, { hour: "numeric", hour12: true, timeZone: "UTC" }).formatToParts(new Date(Date.UTC(2e3, 0, 1, 1))).find((p) => p.type === "dayPeriod")?.value ?? "AM";
  const pmText = new Intl.DateTimeFormat(locale, { hour: "numeric", hour12: true, timeZone: "UTC" }).formatToParts(new Date(Date.UTC(2e3, 0, 1, 13))).find((p) => p.type === "dayPeriod")?.value ?? "PM";
  return /* @__PURE__ */ jsxs54("div", { className: "mui-clock", children: [
    /* @__PURE__ */ jsxs54("div", { className: "mui-clock__header", children: [
      /* @__PURE__ */ jsx88(
        "button",
        {
          type: "button",
          className: "mui-clock__part",
          "aria-pressed": mode === "hours",
          "aria-label": `Hours, ${hour12 ? hourOn12 : two(h24)}`,
          onClick: () => setMode("hours"),
          children: hour12 ? hourOn12 : two(h24)
        }
      ),
      /* @__PURE__ */ jsx88("span", { className: "mui-clock__colon", "aria-hidden": "true", children: ":" }),
      /* @__PURE__ */ jsx88(
        "button",
        {
          type: "button",
          className: "mui-clock__part",
          "aria-pressed": mode === "minutes",
          "aria-label": `Minutes, ${two(minute)}`,
          onClick: () => setMode("minutes"),
          children: two(minute)
        }
      ),
      hour12 && /* @__PURE__ */ jsxs54("div", { className: "mui-clock__period", role: "group", "aria-label": "AM or PM", children: [
        /* @__PURE__ */ jsx88("button", { type: "button", "aria-pressed": !pm, onClick: () => pm && setHour(h24 - 12), children: amText }),
        /* @__PURE__ */ jsx88("button", { type: "button", "aria-pressed": pm, onClick: () => !pm && setHour(h24 + 12), children: pmText })
      ] })
    ] }),
    /* @__PURE__ */ jsx88(
      "div",
      {
        ref: face,
        className: "mui-clock__face",
        role: "slider",
        tabIndex: 0,
        "data-autofocus": autoFocus ? "" : void 0,
        "aria-label": mode === "hours" ? "Hour" : "Minute",
        "aria-valuemin": reachable[0] ?? 0,
        "aria-valuemax": reachable[reachable.length - 1] ?? (mode === "hours" ? 23 : 59),
        "aria-valuenow": mode === "hours" ? h24 : minute,
        "aria-valuetext": valueText,
        "aria-describedby": `${id}-hint`,
        onPointerDown,
        onPointerMove,
        onPointerUp,
        onPointerCancel: () => dragging.current = false,
        onKeyDown,
        children: /* @__PURE__ */ jsxs54("svg", { viewBox: `0 0 ${SIZE} ${SIZE}`, "aria-hidden": "true", children: [
          /* @__PURE__ */ jsx88("circle", { className: "mui-clock__dial", cx: C, cy: C, r: C - 4 }),
          /* @__PURE__ */ jsxs54("g", { className: "mui-clock__arm", style: { transform: `rotate(${angle}deg)` }, children: [
            /* @__PURE__ */ jsx88("line", { className: "mui-clock__hand", x1: C, y1: C, x2: C, y2: C - handR }),
            /* @__PURE__ */ jsx88("circle", { className: "mui-clock__knob", cx: C, cy: C - handR, r: mode === "hours" && innerRing ? 15 : 18 }),
            mode === "minutes" && minute % 5 !== 0 && /* @__PURE__ */ jsx88("circle", { className: "mui-clock__tick", cx: C, cy: C - handR, r: 3 })
          ] }),
          /* @__PURE__ */ jsx88("circle", { className: "mui-clock__pivot", cx: C, cy: C, r: 3.5 }),
          /* @__PURE__ */ jsx88("g", { className: "mui-clock__labels", children: labels.map((label) => {
            const at2 = polar(label.deg, label.r);
            return /* @__PURE__ */ jsx88(
              "text",
              {
                x: at2.x,
                y: at2.y,
                dy: "0.35em",
                textAnchor: "middle",
                className: [
                  "mui-clock__label",
                  label.small && "mui-clock__label--inner",
                  label.on && "mui-clock__label--on",
                  label.dim && "mui-clock__label--dim"
                ].filter(Boolean).join(" "),
                children: label.text
              },
              label.key
            );
          }) }, mode)
        ] })
      }
    ),
    /* @__PURE__ */ jsx88("p", { id: `${id}-hint`, className: "mui-clock__hint", children: mode === "hours" ? "Pick the hour." : "Now the minutes." })
  ] });
}

// src/components/TimePicker/ClockPopover.tsx
import { Fragment as Fragment12, jsx as jsx89, jsxs as jsxs55 } from "react/jsx-runtime";
var nearestNow = (allowed2) => {
  const d = /* @__PURE__ */ new Date();
  const base = d.getHours() * 60 + d.getMinutes();
  for (let i = 0; i < 1440; i++) {
    for (const t of [base + i, base - i]) if (t >= 0 && t < 1440 && allowed2(fromMinutes(t))) return fromMinutes(t);
  }
  return fromMinutes(base);
};
function ClockPopover({
  open,
  onOpenChange,
  value,
  end,
  range = false,
  onSet,
  onClear,
  from,
  allowed: allowed2,
  hour12,
  step,
  locale,
  anchor,
  align,
  label,
  children
}) {
  const initial = () => value ?? (from ? fromMinutes(Math.min((toMinutes(from) ?? 0) + 60, 1439)) : nearestNow(allowed2));
  const [start, setStart] = useState28(initial);
  const [finish, setFinish] = useState28(() => end ?? fromMinutes((toMinutes(initial()) ?? 0) + 60));
  const [phase, setPhase] = useState28("start");
  useEffect27(() => {
    if (!open) return;
    const s = initial();
    setStart(s);
    setFinish(end ?? fromMinutes((toMinutes(s) ?? 0) + 60));
    setPhase("start");
  }, [open]);
  const editing = range && phase === "end" ? finish : start;
  const setEditing = range && phase === "end" ? setFinish : setStart;
  const validRange = !range || toMinutes(finish) > toMinutes(start);
  const canSet = allowed2(start) && (!range || allowed2(finish) && validRange);
  const fromMin = toMinutes(from ?? null);
  const length = fromMin !== null ? toMinutes(start) - fromMin : null;
  return /* @__PURE__ */ jsx89(
    Popover,
    {
      open,
      onOpenChange,
      anchor,
      align,
      width: "auto",
      "aria-label": label,
      className: "mui-date-picker__popover mui-time-picker__clock-popover",
      content: ({ close: close2 }) => /* @__PURE__ */ jsxs55(Fragment12, { children: [
        range && /* @__PURE__ */ jsx89("div", { className: "mui-clock__phases", role: "group", "aria-label": "Edit", children: ["start", "end"].map((p) => /* @__PURE__ */ jsxs55("button", { type: "button", "aria-pressed": phase === p, onClick: () => setPhase(p), children: [
          /* @__PURE__ */ jsx89("span", { children: p === "start" ? "Start" : "End" }),
          /* @__PURE__ */ jsx89("strong", { children: formatTime(p === "start" ? start : finish, locale, hour12) })
        ] }, p)) }),
        /* @__PURE__ */ jsx89(
          ClockDial,
          {
            value: editing,
            onChange: setEditing,
            hour12,
            step,
            locale,
            allowed: allowed2,
            autoFocus: true,
            onCommit: () => {
              if (range && phase === "start") return setPhase("end");
              if (canSet) {
                onSet(start, range ? finish : null);
                close2();
              }
            }
          },
          range ? phase : "one"
        ),
        range && !validRange ? /* @__PURE__ */ jsx89("p", { className: "mui-clock__error", children: "End has to be after the start." }) : !allowed2(editing) ? /* @__PURE__ */ jsxs55("p", { className: "mui-clock__error", children: [
          formatTime(editing, locale, hour12),
          " isn't available."
        ] }) : length !== null && length > 0 && /* @__PURE__ */ jsx89("p", { className: "mui-clock__note", children: formatDuration(length, locale) })
      ] }),
      footer: ({ close: close2 }) => /* @__PURE__ */ jsxs55(Fragment12, { children: [
        onClear && /* @__PURE__ */ jsx89(
          "button",
          {
            type: "button",
            className: "mui-date-picker__footer-button",
            onClick: () => {
              onClear();
              close2();
            },
            children: "Clear"
          }
        ),
        /* @__PURE__ */ jsx89("button", { type: "button", className: "mui-date-picker__footer-button mui-clock__now", onClick: () => setEditing(nearestNow(allowed2)), children: "Now" }),
        /* @__PURE__ */ jsx89("button", { type: "button", className: "mui-date-picker__footer-button mui-clock__cancel", onClick: close2, children: "Cancel" }),
        /* @__PURE__ */ jsx89(
          "button",
          {
            type: "button",
            className: "mui-date-picker__footer-button mui-date-picker__footer-button--today",
            disabled: !canSet,
            onClick: () => {
              onSet(start, range ? finish : null);
              close2();
            },
            children: "Set"
          }
        )
      ] }),
      children
    }
  );
}

// src/components/TimePicker/TimeList.tsx
import { useEffect as useEffect28, useRef as useRef25, useState as useState29 } from "react";
import { createPortal as createPortal8 } from "react-dom";
import { jsx as jsx90, jsxs as jsxs56 } from "react/jsx-runtime";
var optionId = (listId, index) => `${listId}-opt-${index}`;
function TimeList({
  id,
  open,
  options,
  active,
  selected,
  anchor,
  align,
  size,
  heading,
  "aria-label": ariaLabel,
  focusable = false,
  onPick,
  onActive,
  onKeyDown,
  onClose,
  listRef
}) {
  const own = useRef25(null);
  const list = listRef ?? own;
  const [position, setPosition] = useState29(null);
  const [mounted, setMounted] = useState29(false);
  useEffect28(() => setMounted(true), []);
  useIsoLayoutEffect2(() => {
    if (!open) {
      setPosition(null);
      return;
    }
    let frame = 0;
    const update = () => {
      if (!anchor.current || !list.current) return;
      setPosition(place(anchor.current.getBoundingClientRect(), list.current.getBoundingClientRect(), "bottom", align, 6));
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
  }, [open, mounted, align, options.length]);
  const first = useRef25(true);
  useEffect28(() => {
    if (!open) {
      first.current = true;
      return;
    }
    if (!position) return;
    const row = document.getElementById(optionId(id, active));
    if (row) row.scrollIntoView({ block: first.current ? "center" : "nearest" });
    first.current = false;
    if (focusable) list.current?.focus({ preventScroll: true });
  }, [open, active, position !== null]);
  useEffect28(() => {
    if (!open) return;
    const onPointer = (event) => {
      const target = event.target;
      if (list.current?.contains(target) || anchor.current?.contains(target)) return;
      onClose();
    };
    document.addEventListener("pointerdown", onPointer, true);
    return () => document.removeEventListener("pointerdown", onPointer, true);
  }, [open]);
  if (!mounted || !open) return null;
  const width = anchor.current?.getBoundingClientRect().width;
  return createPortal8(
    /* @__PURE__ */ jsxs56(
      "ul",
      {
        ref: list,
        id,
        role: "listbox",
        "aria-label": ariaLabel,
        tabIndex: focusable ? 0 : -1,
        "aria-activedescendant": focusable && active >= 0 ? optionId(id, active) : void 0,
        className: `mui-time-picker__list mui-time-picker__list--${size}`,
        "data-side": position?.side,
        style: {
          minWidth: width,
          ...position ? { top: position.top, left: position.left } : { top: 0, left: 0, visibility: "hidden" }
        },
        onKeyDown,
        onMouseDown: (event) => event.preventDefault(),
        children: [
          heading && /* @__PURE__ */ jsx90("li", { role: "presentation", className: "mui-time-picker__heading", children: heading }),
          options.map((option, index) => /* @__PURE__ */ jsxs56(
            "li",
            {
              id: optionId(id, index),
              role: "option",
              "aria-selected": option.value === selected,
              "aria-disabled": option.disabled || void 0,
              className: ["mui-time-picker__option", index === active && "mui-time-picker__option--active"].filter(Boolean).join(" "),
              onPointerEnter: () => !option.disabled && onActive(index),
              onClick: () => !option.disabled && onPick(option),
              children: [
                /* @__PURE__ */ jsx90("span", { className: "mui-time-picker__time", children: option.label }),
                option.hint && /* @__PURE__ */ jsx90("span", { className: "mui-time-picker__hint", children: option.hint })
              ]
            },
            option.value
          )),
          options.length === 0 && /* @__PURE__ */ jsx90("li", { role: "presentation", className: "mui-time-picker__empty", children: "No times" })
        ]
      }
    ),
    document.body
  );
}

// src/components/TimePicker/TimePicker.tsx
import { Fragment as Fragment13, jsx as jsx91, jsxs as jsxs57 } from "react/jsx-runtime";
var allowed = (time, rules) => {
  const m = toMinutes(time);
  return m !== null && m >= rules.min && m <= rules.max && !rules.isTimeDisabled?.(time);
};
var onGrid = (time, rules) => allowed(time, rules) && (toMinutes(time) - rules.min) % rules.step === 0;
function buildOptions(rules, locale, hour12, after, durations = true) {
  const out = [];
  const startAt = after === void 0 ? rules.min : after + rules.step;
  const first = after === void 0 ? rules.min : startAt;
  for (let m = first; m <= rules.max; m += rules.step) {
    const value = fromMinutes(m);
    out.push({
      value,
      label: formatTime(value, locale, hour12),
      hint: after !== void 0 && durations ? formatDuration(m - after, locale) : void 0,
      disabled: Boolean(rules.isTimeDisabled?.(value))
    });
  }
  return out;
}
var nearest = (options, minutes) => {
  let best = -1;
  let gap = Infinity;
  options.forEach((option, index) => {
    if (option.disabled) return;
    const d = Math.abs(toMinutes(option.value) - minutes);
    if (d < gap) [best, gap] = [index, d];
  });
  return best;
};
var nowMinutes = () => {
  const now = /* @__PURE__ */ new Date();
  return now.getHours() * 60 + now.getMinutes();
};
var move = (options, from, delta) => {
  let i = from;
  for (let n = 0; n < options.length; n++) {
    i = Math.min(Math.max(i + delta, 0), options.length - 1);
    if (!options[i]?.disabled) return i;
    if (i === 0 || i === options.length - 1) break;
  }
  return from;
};
function TimeField({
  value,
  onCommit,
  options,
  rules,
  locale,
  hour12,
  size,
  align,
  placeholder,
  clearable,
  invalid,
  disabled,
  id,
  label,
  labelledBy,
  describedBy,
  listLabel,
  picker,
  clockHour12,
  after
}) {
  const listId = `mui-time-list-${useId13().replace(/:/g, "")}`;
  const clock = picker === "clock";
  const [clockOpen, setClockOpen] = useState30(false);
  const field = useRef26(null);
  const shown = value ? formatTime(value, locale, hour12) : "";
  const [text, setText] = useState30(shown);
  const [editing, setEditing] = useState30(false);
  const [open, setOpen] = useState30(false);
  const [active, setActive] = useState30(-1);
  useEffect29(() => {
    if (!editing) setText(shown);
  }, [shown, editing]);
  const openList = () => {
    if (disabled || clock) return;
    const selected = options.findIndex((o) => o.value === value);
    setActive(selected >= 0 ? selected : nearest(options, toMinutes(value) ?? nowMinutes()));
    setOpen(true);
  };
  const commitText = () => {
    setEditing(false);
    if (text === shown) return true;
    if (!text.trim()) {
      onCommit(null);
      return true;
    }
    const parsed = parseTypedTime(text, locale);
    if (parsed && allowed(parsed, rules)) {
      onCommit(parsed);
      return true;
    }
    setText(shown);
    return false;
  };
  const pick = (option) => {
    setEditing(false);
    setOpen(false);
    onCommit(option.value);
    setText(option.label);
  };
  const onKeyDown = (event) => {
    switch (event.key) {
      case "ArrowDown":
      case "ArrowUp": {
        if (clock) {
          if (event.key === "ArrowDown" && event.altKey) {
            event.preventDefault();
            commitText();
            setClockOpen(true);
          }
          return;
        }
        event.preventDefault();
        if (!open) return openList();
        setActive((a) => move(options, a < 0 ? event.key === "ArrowDown" ? -1 : options.length : a, event.key === "ArrowDown" ? 1 : -1));
        return;
      }
      case "Home":
      case "End":
        if (!open) return;
        event.preventDefault();
        setActive(move(options, event.key === "Home" ? -1 : options.length, event.key === "Home" ? 1 : -1));
        return;
      case "Enter": {
        const edited = text !== shown;
        if (open && !edited && active >= 0 && !options[active].disabled) {
          event.preventDefault();
          pick(options[active]);
          return;
        }
        if (edited) {
          event.preventDefault();
          commitText();
          setOpen(false);
        }
        return;
      }
      case "Escape":
        if (open) {
          event.preventDefault();
          event.stopPropagation();
          setOpen(false);
        } else if (text !== shown) {
          setText(shown);
          setEditing(false);
        }
        return;
      case "Tab":
        setOpen(false);
        return;
    }
  };
  const onType = (next) => {
    setEditing(true);
    setText(next);
    if (!open) openList();
    const parsed = parseTypedTime(next, locale);
    if (parsed) setActive(nearest(options, toMinutes(parsed)));
  };
  const hasValue = Boolean(value);
  const activeId = open && active >= 0 ? optionId(listId, active) : void 0;
  return /* @__PURE__ */ jsxs57(
    "div",
    {
      ref: field,
      className: [
        "mui-date-picker",
        `mui-date-picker--${size}`,
        "mui-time-picker__field",
        clearable && hasValue && !disabled && "mui-date-picker--clearable"
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ jsx91(
          Input,
          {
            id,
            size,
            value: text,
            placeholder,
            invalid,
            disabled,
            autoComplete: "off",
            role: clock ? void 0 : "combobox",
            "aria-expanded": clock ? void 0 : open,
            "aria-controls": open ? listId : void 0,
            "aria-autocomplete": clock ? void 0 : "list",
            "aria-activedescendant": activeId,
            "aria-label": label,
            "aria-labelledby": labelledBy,
            "aria-describedby": describedBy,
            onClick: () => open ? setOpen(false) : openList(),
            onChange: (event) => onType(event.target.value),
            onBlur: () => {
              commitText();
              setOpen(false);
            },
            onKeyDown
          }
        ),
        /* @__PURE__ */ jsxs57("div", { className: "mui-date-picker__actions", children: [
          clearable && hasValue && !disabled && /* @__PURE__ */ jsx91(
            "button",
            {
              type: "button",
              tabIndex: -1,
              className: "mui-date-picker__button mui-date-picker__button--clear",
              "aria-label": `Clear ${label ?? "time"}`,
              onMouseDown: (event) => event.preventDefault(),
              onClick: () => {
                onCommit(null);
                setText("");
                field.current?.querySelector(".mui-input")?.focus();
              },
              children: /* @__PURE__ */ jsx91(CloseIcon, { size: "0.875em" })
            }
          ),
          clock ? /* @__PURE__ */ jsx91(
            ClockPopover,
            {
              open: clockOpen,
              onOpenChange: setClockOpen,
              value,
              onSet: (next) => {
                onCommit(next);
                setEditing(false);
              },
              allowed: (t) => onGrid(t, rules) && (!after || toMinutes(t) > toMinutes(after)),
              from: after,
              hour12: clockHour12,
              step: rules.step,
              locale,
              anchor: field,
              align: "end",
              label: `Choose ${label ?? "time"}`,
              children: /* @__PURE__ */ jsx91(
                "button",
                {
                  type: "button",
                  className: "mui-date-picker__button",
                  "aria-label": `Choose ${label ?? "time"}${shown ? `, ${shown}` : ""}`,
                  disabled,
                  children: /* @__PURE__ */ jsx91(ClockIcon, {})
                }
              )
            }
          ) : /* @__PURE__ */ jsx91("span", { className: "mui-date-picker__button mui-time-picker__icon", "aria-hidden": "true", children: /* @__PURE__ */ jsx91(ClockIcon, {}) })
        ] }),
        /* @__PURE__ */ jsx91(
          TimeList,
          {
            id: listId,
            open,
            options,
            active,
            selected: value,
            anchor: field,
            align,
            size,
            "aria-label": listLabel,
            onPick: pick,
            onActive: setActive,
            onClose: () => setOpen(false)
          }
        )
      ]
    }
  );
}
function TimePicker(props) {
  const {
    variant = "field",
    mode = "single",
    min = "00:00",
    max = "23:59",
    step = 30,
    isTimeDisabled,
    hour12,
    locale,
    size = "medium",
    placeholder: placeholderProp,
    clearable = true,
    align = "start",
    invalid = false,
    disabled = false,
    name,
    id,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    "aria-describedby": ariaDescribedBy,
    className = ""
  } = props;
  const range = mode === "range";
  const showDuration = range ? props.showDuration ?? true : false;
  const trigger = variant === "trigger";
  const picker = props.picker ?? "list";
  const clockHour12 = hour12 ?? localeHour12(locale);
  const group = useFormGroupField(invalid, ariaDescribedBy);
  const rules = useMemo4(
    () => ({ min: toMinutes(min) ?? 0, max: toMinutes(max) ?? 1439, step: Math.max(1, step), isTimeDisabled }),
    [min, max, step, isTimeDisabled]
  );
  const [valueState, setValueState] = useState30(props.defaultValue ?? null);
  const value = props.value !== void 0 ? props.value : valueState;
  const setValue = (next) => {
    if (props.value === void 0) setValueState(next);
    props.onChange?.(next);
  };
  const single = !range && typeof value === "string" && toMinutes(value) !== null ? value : null;
  const span = range && value && typeof value === "object" && toMinutes(value.start) !== null ? value : null;
  const start = span?.start ?? null;
  const end = span?.end && toMinutes(span.end) !== null ? span.end : null;
  const startOptions = useMemo4(() => buildOptions(rules, locale, hour12), [rules, locale, hour12]);
  const endOptions = useMemo4(
    () => start ? buildOptions(rules, locale, hour12, toMinutes(start), showDuration) : startOptions,
    [rules, locale, hour12, start, showDuration, startOptions]
  );
  const setStart = (next) => {
    if (!next) return setValue(null);
    const s = toMinutes(next);
    if (start && end) {
      const kept = s + (toMinutes(end) - toMinutes(start));
      const shifted = fromMinutes(kept);
      if (kept <= rules.max && allowed(shifted, rules)) return setValue({ start: next, end: shifted });
    }
    setValue({ start: next, end: end && toMinutes(end) > s ? end : null });
  };
  const setEnd = (next) => {
    if (!start) return next ? setValue({ start: next, end: null }) : void 0;
    if (next && toMinutes(next) <= toMinutes(start)) return setValue({ start, end: null });
    setValue({ start, end: next });
  };
  const formValue = single ?? (start && end ? `${start}/${end}` : "");
  const hidden = name ? /* @__PURE__ */ jsx91("input", { type: "hidden", name, value: formValue }) : null;
  if (trigger) {
    return /* @__PURE__ */ jsx91(
      TimeTrigger,
      {
        ...{ range, single, start, end, setValue, startOptions, locale, hour12, size, align, clearable, disabled, id, className, picker, clockHour12 },
        endsFor: (from) => buildOptions(rules, locale, hour12, toMinutes(from), showDuration),
        isAllowed: (t) => onGrid(t, rules),
        step: rules.step,
        placeholder: placeholderProp ?? (range ? "Pick times" : "Pick a time"),
        label: ariaLabel,
        labelledBy: ariaLabelledBy,
        describedBy: group.describedBy,
        invalid: group.invalid,
        hidden
      }
    );
  }
  const common = { rules, locale, hour12, size, align, clearable, invalid, disabled, picker, clockHour12 };
  return /* @__PURE__ */ jsxs57("div", { className: ["mui-time-picker", range && "mui-time-picker--range", className].filter(Boolean).join(" "), children: [
    range ? /* @__PURE__ */ jsxs57(Fragment13, { children: [
      /* @__PURE__ */ jsx91(
        TimeField,
        {
          ...common,
          value: start,
          onCommit: setStart,
          options: startOptions,
          id,
          placeholder: placeholderProp ?? "Start",
          label: `${ariaLabel ?? "Time"}, start`,
          labelledBy: ariaLabel ? void 0 : ariaLabelledBy,
          describedBy: ariaDescribedBy,
          listLabel: "Start times"
        }
      ),
      /* @__PURE__ */ jsx91("span", { className: "mui-time-picker__dash", "aria-hidden": "true", children: "\u2013" }),
      /* @__PURE__ */ jsx91(
        TimeField,
        {
          ...common,
          value: end,
          onCommit: setEnd,
          options: endOptions,
          after: start,
          placeholder: "End",
          label: `${ariaLabel ?? "Time"}, end`,
          describedBy: ariaDescribedBy,
          listLabel: "End times"
        }
      )
    ] }) : /* @__PURE__ */ jsx91(
      TimeField,
      {
        ...common,
        value: single,
        onCommit: (next) => setValue(next),
        options: startOptions,
        id,
        placeholder: placeholderProp,
        label: ariaLabel,
        labelledBy: ariaLabelledBy,
        describedBy: ariaDescribedBy,
        listLabel: "Times"
      }
    ),
    hidden
  ] });
}
function TimeTrigger({
  range,
  single,
  start,
  end,
  setValue,
  startOptions,
  endsFor,
  locale,
  hour12,
  size,
  align,
  clearable,
  disabled,
  id,
  className,
  placeholder,
  label,
  labelledBy,
  describedBy,
  invalid,
  hidden,
  picker,
  clockHour12,
  isAllowed,
  step
}) {
  const uid = useId13().replace(/:/g, "");
  const [clockOpen, setClockOpen] = useState30(false);
  const listId = `mui-time-list-${uid}`;
  const labelId = `mui-time-trigger-${uid}-label`;
  const button = useRef26(null);
  const [open, setOpen] = useState30(false);
  const [phase, setPhase] = useState30("start");
  const [active, setActive] = useState30(-1);
  const [draft, setDraft] = useState30(null);
  const options = range && phase === "end" && draft ? endsFor(draft) : startOptions;
  const selected = range ? phase === "start" ? start : end : single;
  const shown = range ? start && end ? formatTimeRange(start, end, locale, hour12) : "" : single ? formatTime(single, locale, hour12) : "";
  const hasValue = Boolean(shown);
  const clearRow = { value: "__clear", label: "Clear" };
  const rows = clearable && hasValue && phase === "start" ? [...options, clearRow] : options;
  const openAt = (nextPhase, list, current) => {
    setPhase(nextPhase);
    const i = list.findIndex((o) => o.value === current);
    setActive(i >= 0 ? i : nearest(list, toMinutes(current) ?? nowMinutes()));
    setOpen(true);
  };
  const close2 = (focusButton = true) => {
    setOpen(false);
    setDraft(null);
    setPhase("start");
    if (focusButton) button.current?.focus();
  };
  const pick = (option) => {
    if (option.value === "__clear") {
      setValue(null);
      return close2();
    }
    if (!range) {
      setValue(option.value);
      return close2();
    }
    if (phase === "start") {
      setDraft(option.value);
      const keep = start && end ? toMinutes(option.value) + (toMinutes(end) - toMinutes(start)) : null;
      openAt("end", endsFor(option.value), keep !== null ? fromMinutes(keep) : null);
      return;
    }
    setValue({ start: draft, end: option.value });
    close2();
  };
  const onKeyDown = (event) => {
    const keys = {
      ArrowDown: () => setActive((a) => move(rows, a, 1)),
      ArrowUp: () => setActive((a) => move(rows, a, -1)),
      Home: () => setActive(move(rows, -1, 1)),
      End: () => setActive(move(rows, rows.length, -1)),
      Enter: () => active >= 0 && !rows[active].disabled && pick(rows[active]),
      " ": () => active >= 0 && !rows[active].disabled && pick(rows[active]),
      Escape: () => close2()
    };
    if (event.key === "Tab") return close2(false);
    const run = keys[event.key];
    if (!run) return;
    event.preventDefault();
    event.stopPropagation();
    run();
  };
  const wrapper = useRef26(null);
  const name = label ? `${label}, ${shown || placeholder}` : void 0;
  const classes = [
    "mui-date-picker",
    "mui-date-picker--trigger",
    `mui-date-picker--${size}`,
    "mui-time-picker",
    disabled && "mui-date-picker--disabled",
    invalid && "mui-date-picker--invalid",
    className
  ].filter(Boolean).join(" ");
  const face = /* @__PURE__ */ jsxs57(Fragment13, { children: [
    /* @__PURE__ */ jsx91(ClockIcon, { className: "mui-date-picker__trigger-icon" }),
    /* @__PURE__ */ jsx91("span", { id: labelId, className: shown ? "mui-date-picker__trigger-label" : "mui-date-picker__trigger-label mui-date-picker__trigger-label--empty", children: shown || placeholder }),
    /* @__PURE__ */ jsx91(ChevronIcon, { className: "mui-date-picker__trigger-chevron", size: "0.75em" })
  ] });
  if (picker === "clock") {
    return /* @__PURE__ */ jsxs57("div", { ref: wrapper, className: classes, children: [
      /* @__PURE__ */ jsx91(
        ClockPopover,
        {
          open: clockOpen,
          onOpenChange: setClockOpen,
          value: range ? start : single,
          end,
          range,
          onSet: (s, e) => setValue(range ? { start: s, end: e } : s),
          onClear: clearable && hasValue ? () => setValue(null) : void 0,
          allowed: isAllowed,
          hour12: clockHour12,
          step,
          locale,
          align,
          label: range ? "Choose times" : "Choose time",
          children: /* @__PURE__ */ jsx91(
            "button",
            {
              type: "button",
              id,
              className: "mui-date-picker__trigger",
              disabled,
              "aria-label": name,
              "aria-labelledby": !label && labelledBy ? `${labelledBy} ${labelId}` : void 0,
              "aria-describedby": describedBy,
              children: face
            }
          )
        }
      ),
      hidden
    ] });
  }
  return /* @__PURE__ */ jsxs57("div", { ref: wrapper, className: classes, children: [
    /* @__PURE__ */ jsx91(
      "button",
      {
        ref: button,
        type: "button",
        id,
        className: "mui-date-picker__trigger",
        disabled,
        "aria-haspopup": "listbox",
        "aria-expanded": open,
        "aria-controls": open ? listId : void 0,
        "aria-label": name,
        "aria-labelledby": !label && labelledBy ? `${labelledBy} ${labelId}` : void 0,
        "aria-describedby": describedBy,
        onClick: () => open ? close2(false) : openAt("start", startOptions, range ? start : single),
        onKeyDown: (event) => {
          if ((event.key === "ArrowDown" || event.key === "ArrowUp") && !open) {
            event.preventDefault();
            openAt("start", startOptions, range ? start : single);
          }
        },
        children: face
      }
    ),
    /* @__PURE__ */ jsx91(
      TimeList,
      {
        id: listId,
        open,
        options: rows,
        active,
        selected,
        anchor: wrapper,
        align,
        size,
        heading: range ? phase === "start" ? "Start" : "End" : void 0,
        "aria-label": range ? phase === "start" ? "Start time" : "End time" : "Time",
        focusable: true,
        onPick: pick,
        onActive: setActive,
        onKeyDown,
        onClose: () => close2(false)
      }
    ),
    hidden
  ] });
}

// src/components/Breadcrumbs/Breadcrumbs.tsx
import { jsx as jsx92, jsxs as jsxs58 } from "react/jsx-runtime";
var Separator = () => /* @__PURE__ */ jsx92("span", { className: "mui-breadcrumbs__separator", "aria-hidden": "true", children: /* @__PURE__ */ jsx92(ChevronIcon, { size: 10 }) });
function Breadcrumbs({
  items,
  maxItems = 4,
  linkAs: LinkAs = "a",
  linkProp = "href",
  backOnMobile = true,
  size = "medium",
  "aria-label": ariaLabel = "Breadcrumb",
  className = "",
  ...rest
}) {
  if (items.length === 0) return null;
  const link = (item, className2, onClick) => item.href != null ? /* @__PURE__ */ jsx92(LinkAs, { className: className2, onClick, ...{ [linkProp]: item.href }, children: item.label }) : /* @__PURE__ */ jsx92("span", { className: `${className2} mui-breadcrumbs__text`, children: item.label });
  const last = items.length - 1;
  const collapse = items.length > maxItems && maxItems >= 3;
  const tail = Math.max(1, maxItems - 2);
  const hidden = collapse ? items.slice(1, items.length - tail) : [];
  const shown = collapse ? [{ item: items[0], index: 0 }, ...items.slice(items.length - tail).map((item, i) => ({ item, index: items.length - tail + i }))] : items.map((item, index) => ({ item, index }));
  const parent = [...items.slice(0, last)].reverse().find((item) => item.href != null);
  const crumb = ({ item, index }) => /* @__PURE__ */ jsxs58("li", { className: "mui-breadcrumbs__item", children: [
    index > 0 && /* @__PURE__ */ jsx92(Separator, {}),
    index === last ? /* @__PURE__ */ jsx92("span", { className: "mui-breadcrumbs__current", "aria-current": "page", children: item.label }) : link(item, "mui-breadcrumbs__link")
  ] }, index);
  return /* @__PURE__ */ jsxs58(
    "nav",
    {
      "aria-label": ariaLabel,
      className: [
        "mui-breadcrumbs",
        `mui-breadcrumbs--${size}`,
        backOnMobile && parent && "mui-breadcrumbs--back-on-mobile",
        className
      ].filter(Boolean).join(" "),
      ...rest,
      children: [
        /* @__PURE__ */ jsxs58("ol", { className: "mui-breadcrumbs__list", children: [
          crumb(shown[0]),
          collapse && /* @__PURE__ */ jsxs58("li", { className: "mui-breadcrumbs__item", children: [
            /* @__PURE__ */ jsx92(Separator, {}),
            /* @__PURE__ */ jsx92(
              Popover,
              {
                "aria-label": "Hidden levels",
                width: "auto",
                sheet: false,
                content: ({ close: close2 }) => (
                  // Close on follow: in-app routes and hash links don't unmount the trail.
                  /* @__PURE__ */ jsx92("ul", { className: "mui-breadcrumbs__menu", children: hidden.map((item, i) => /* @__PURE__ */ jsx92("li", { children: link(item, "mui-breadcrumbs__menu-link", close2) }, i)) })
                ),
                children: /* @__PURE__ */ jsx92("button", { type: "button", className: "mui-breadcrumbs__more", "aria-label": `Show ${hidden.length} more levels`, children: "\u2026" })
              }
            )
          ] }),
          shown.slice(1).map(crumb)
        ] }),
        backOnMobile && parent && /* @__PURE__ */ jsxs58(LinkAs, { className: "mui-breadcrumbs__back", ...{ [linkProp]: parent.href }, children: [
          /* @__PURE__ */ jsx92("span", { className: "mui-breadcrumbs__back-chevron", "aria-hidden": "true", children: /* @__PURE__ */ jsx92(ChevronIcon, { size: 10 }) }),
          parent.label
        ] })
      ]
    }
  );
}

// src/components/Avatar/Avatar.tsx
import { Children as Children3, cloneElement as cloneElement3, isValidElement as isValidElement3, useEffect as useEffect30, useState as useState31 } from "react";
import { jsx as jsx93, jsxs as jsxs59 } from "react/jsx-runtime";
var STATUS_LABEL = { online: "online", away: "away", busy: "busy", offline: "offline" };
function avatarInitials(name) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "?";
  const first = Array.from(words[0])[0] ?? "";
  const last = words.length > 1 ? Array.from(words[words.length - 1])[0] ?? "" : "";
  return (first + last).toUpperCase();
}
function hueOf(name) {
  let hash = 0;
  for (const char of name.trim().toLowerCase()) hash = hash * 31 + (char.codePointAt(0) ?? 0) >>> 0;
  return hash % 6 + 1;
}
function Avatar({
  name,
  src,
  size = "md",
  shape = "circle",
  status,
  tooltip = false,
  className = "",
  ...rest
}) {
  const [failed, setFailed] = useState31(false);
  useEffect30(() => setFailed(false), [src]);
  const showImage = src != null && src !== "" && !failed;
  const initials = avatarInitials(name);
  const avatar = /* @__PURE__ */ jsxs59(
    "span",
    {
      role: "img",
      "aria-label": status ? `${name} (${STATUS_LABEL[status]})` : name,
      className: [
        "mui-avatar",
        `mui-avatar--${size}`,
        `mui-avatar--${shape}`,
        !showImage && "mui-avatar--initials",
        className
      ].filter(Boolean).join(" "),
      "data-hue": showImage ? void 0 : hueOf(name),
      ...rest,
      children: [
        showImage ? /* @__PURE__ */ jsx93("img", { className: "mui-avatar__image", src, alt: "", draggable: false, onError: () => setFailed(true) }) : /* @__PURE__ */ jsx93("span", { className: "mui-avatar__initials", "aria-hidden": "true", children: size === "xs" ? initials.slice(0, 1) : initials }),
        status && /* @__PURE__ */ jsx93("span", { className: `mui-avatar__status mui-avatar__status--${status}`, "aria-hidden": "true" })
      ]
    }
  );
  return tooltip ? /* @__PURE__ */ jsx93(Tooltip, { content: name, children: avatar }) : avatar;
}
function AvatarGroup({ max = 4, size = "md", className = "", children, ...rest }) {
  const avatars = Children3.toArray(children).filter(isValidElement3);
  const overflow = avatars.length > max;
  const visible = overflow ? avatars.slice(0, Math.max(1, max - 1)) : avatars;
  const hidden = overflow ? avatars.slice(visible.length) : [];
  return /* @__PURE__ */ jsxs59(
    "div",
    {
      role: "group",
      "aria-label": `${avatars.length} people`,
      className: ["mui-avatar-group", `mui-avatar-group--${size}`, className].filter(Boolean).join(" "),
      ...rest,
      children: [
        visible.map((avatar, i) => cloneElement3(avatar, { key: avatar.key ?? i, size })),
        overflow && /* @__PURE__ */ jsx93(Tooltip, { content: hidden.map((a) => a.props.name).join(", "), children: /* @__PURE__ */ jsx93(
          "span",
          {
            role: "img",
            tabIndex: 0,
            "aria-label": `${hidden.length} more: ${hidden.map((a) => a.props.name).join(", ")}`,
            className: `mui-avatar mui-avatar--${size} mui-avatar--circle mui-avatar--more`,
            children: /* @__PURE__ */ jsxs59("span", { className: "mui-avatar__initials", "aria-hidden": "true", children: [
              "+",
              hidden.length
            ] })
          }
        ) })
      ]
    }
  );
}
export {
  Alert,
  AndurilIcon,
  AppBar,
  ArrowIcon,
  AstroIcon,
  Avatar,
  AvatarGroup,
  Background,
  BlueskyIcon,
  Breadcrumbs,
  Button,
  Calendar,
  CalendarIcon,
  Card,
  CheckIcon,
  Checkbox,
  ChevronIcon,
  ClockIcon,
  CloseIcon,
  CodeBlock,
  Combobox,
  Container,
  ContentLayout,
  CopyButton,
  CopyField,
  CopyIcon,
  DEFAULT_THEME,
  DataTable,
  DatePicker,
  DiscordIcon,
  Drawer,
  Dropdown,
  Figure,
  FormGroup,
  GarminIcon,
  GithubIcon,
  GlobeIcon,
  Grid,
  Input,
  Label,
  Lightbox,
  List,
  ListRow,
  LockIcon,
  MANHART_THEMES,
  MANHART_THEME_ICONS,
  MarlinIcon,
  MaskedIcon,
  Media,
  MenuIcon,
  MetalIcon,
  Modal,
  MonthPicker,
  MoonIcon,
  NodeIcon,
  NvgIcon,
  OrangeIcon,
  Pagination,
  Pill,
  Popover,
  Progress,
  Prose,
  Radio,
  RadioGroup,
  ReactIcon,
  SassIcon,
  SearchBar,
  SearchIcon,
  Section,
  SegmentedControl,
  Select,
  SentryIcon,
  Sidebar,
  SidebarGroup,
  SidebarItem,
  Skeleton,
  Slider,
  Split,
  SuggestionItem,
  SuggestionMenu,
  SunIcon,
  SupabaseIcon,
  SwiftIcon,
  Switch,
  THEME_STORAGE_KEY,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableOfContents,
  TableRow,
  Tabs,
  TextLink,
  Textarea,
  ThemeToggle,
  TimePicker,
  Timeline,
  TimelineItem,
  Toaster,
  Tooltip,
  TypeScriptIcon,
  Typewriter,
  XIcon,
  applyTheme,
  avatarInitials,
  dates,
  getStoredTheme,
  glitch,
  glitchPage,
  motionTokens,
  paginationRange,
  prismCodeTheme,
  revealOnScroll,
  sampleSuggestions,
  toast,
  useRevealOnScroll,
  useSuggestionNav,
  useTypewriter
};
