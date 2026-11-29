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
export {
  Button
};
