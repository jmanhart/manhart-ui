import * as react from 'react';
import { ButtonHTMLAttributes, ReactNode } from 'react';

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

export { Button, type ButtonProps };
