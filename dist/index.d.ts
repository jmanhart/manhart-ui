import * as react from 'react';
import { ButtonHTMLAttributes, ReactNode, HTMLAttributes, SVGProps } from 'react';

type ButtonVariant = "primary" | "secondary" | "tertiary";
type ButtonSize = "small" | "medium" | "large";
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    iconLeft?: ReactNode;
    iconRight?: ReactNode;
    loading?: boolean;
}
/**
 * Button — the shared action primitive. Styling is driven entirely by
 * manhart-ui tokens, so it adapts across every theme the host app loads.
 */
declare function Button({ variant, size, iconLeft, iconRight, loading, disabled, className, children, ...rest }: ButtonProps): react.JSX.Element;

type BadgeVariant = "default" | "primary" | "secondary" | "tertiary";
type BadgeSize = "small" | "medium";
interface BadgeProps extends HTMLAttributes<HTMLElement> {
    /** Plain chip text (alias: children). */
    text?: string;
    /** Stat label, e.g. "Posts" — pair with `value`. */
    label?: string;
    /** Stat value, e.g. 23. */
    value?: string | number;
    /** data-stat-key on the value span (live re-count hook). */
    valueKey?: string;
    /** Leading icon node. */
    icon?: ReactNode;
    variant?: BadgeVariant;
    size?: BadgeSize;
    /** When false, renders a static, non-hoverable badge (stats, status chips). */
    interactive?: boolean;
    /** Filled/active state — selected filter or active status. */
    selected?: boolean;
    /** Renders the badge as a link. */
    href?: string;
    /** Open the link in a new tab. */
    external?: boolean;
    /** Element override; `href` always wins to "a". */
    as?: "span" | "a" | "button";
}
/**
 * Badge — the single chip primitive (consolidates the old Tag + Pill).
 * Covers plain chips, stat label+value pairs, status chips, filter buttons,
 * and links. Fully token-driven, so it adapts to every theme.
 */
declare function Badge({ text, label, value, valueKey, icon, variant, size, interactive, selected, href, external, as, className, children, ...rest }: BadgeProps): react.JSX.Element;

interface IconProps extends SVGProps<SVGSVGElement> {
    /** Width and height of the icon. Defaults to "1em" so it scales with font size. */
    size?: number | string;
}

declare function ArrowIcon({ size, "aria-hidden": ariaHidden, ...props }: IconProps): react.JSX.Element;

declare function ChevronIcon({ size, "aria-hidden": ariaHidden, ...props }: IconProps): react.JSX.Element;

declare function MenuIcon({ size, "aria-hidden": ariaHidden, ...props }: IconProps): react.JSX.Element;

declare function CloseIcon({ size, "aria-hidden": ariaHidden, ...props }: IconProps): react.JSX.Element;

declare function GithubIcon({ size, "aria-hidden": ariaHidden, ...props }: IconProps): react.JSX.Element;

declare function GlobeIcon({ size, "aria-hidden": ariaHidden, ...props }: IconProps): react.JSX.Element;

declare function LockIcon({ size, "aria-hidden": ariaHidden, ...props }: IconProps): react.JSX.Element;

export { ArrowIcon, Badge, type BadgeProps, type BadgeSize, type BadgeVariant, Button, type ButtonProps, type ButtonSize, type ButtonVariant, ChevronIcon, CloseIcon, GithubIcon, GlobeIcon, type IconProps, LockIcon, MenuIcon };
