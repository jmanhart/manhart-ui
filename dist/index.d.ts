import * as react from 'react';
import { ButtonHTMLAttributes, ReactNode, SVGProps } from 'react';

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

export { ArrowIcon, Button, type ButtonProps, type ButtonSize, type ButtonVariant, ChevronIcon, CloseIcon, GithubIcon, GlobeIcon, type IconProps, LockIcon, MenuIcon };
