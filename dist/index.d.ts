import * as react from 'react';
import { ButtonHTMLAttributes, ReactNode, HTMLAttributes, AnchorHTMLAttributes, InputHTMLAttributes, TextareaHTMLAttributes, LabelHTMLAttributes, SVGProps } from 'react';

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

type CardVariant = "default" | "interactive";
interface CardBaseProps {
    variant?: CardVariant;
    /** When set, the card renders as an anchor. */
    href?: string;
    children?: ReactNode;
}
type CardProps = CardBaseProps & Omit<HTMLAttributes<HTMLElement>, keyof CardBaseProps> & Pick<AnchorHTMLAttributes<HTMLAnchorElement>, "target" | "rel" | "download">;
/**
 * Card — the shared surface primitive. A plain container with a token-driven
 * background, border, radius and padding. Renders as an `<a>` when `href` is
 * provided, otherwise a `<div>`. Pass `variant="interactive"` (implied when a
 * link) for hover elevation. Intentionally generic: app-specific content
 * (titles, tags, imagery, stats) composes inside via `children`.
 */
declare function Card({ variant, href, className, children, ...rest }: CardProps): react.JSX.Element;

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    /** Visual validation state, driving border/background accents. */
    invalid?: boolean;
}
/**
 * Input — the shared text-field primitive. Styling is driven entirely by
 * manhart-ui tokens, so it adapts across every theme the host app loads.
 */
declare function Input({ type, invalid, className, ...rest }: InputProps): react.JSX.Element;

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    /** Visual validation state, driving border/background accents. */
    invalid?: boolean;
}
/**
 * Textarea — the shared multi-line text-field primitive. Styling is driven
 * entirely by manhart-ui tokens, so it adapts across every theme the host
 * app loads.
 */
declare function Textarea({ rows, invalid, className, ...rest }: TextareaProps): react.JSX.Element;

interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
    /** Append a required-field indicator after the label text. */
    required?: boolean;
}
/**
 * Label — the shared form-label primitive. Styling is driven entirely by
 * manhart-ui tokens, so it adapts across every theme the host app loads.
 */
declare function Label({ required, className, children, ...rest }: LabelProps): react.JSX.Element;

interface FormGroupProps extends HTMLAttributes<HTMLDivElement> {
}
/**
 * FormGroup — layout wrapper that vertically stacks a label, field and any
 * optional help or error text. Styling is driven entirely by manhart-ui
 * tokens, so it adapts across every theme the host app loads.
 */
declare function FormGroup({ className, children, ...rest }: FormGroupProps): react.JSX.Element;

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

export { ArrowIcon, Badge, type BadgeProps, type BadgeSize, type BadgeVariant, Button, type ButtonProps, type ButtonSize, type ButtonVariant, Card, type CardProps, type CardVariant, ChevronIcon, CloseIcon, FormGroup, type FormGroupProps, GithubIcon, GlobeIcon, type IconProps, Input, type InputProps, Label, type LabelProps, LockIcon, MenuIcon, Textarea, type TextareaProps };
