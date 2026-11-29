import * as react from 'react';
import { ButtonHTMLAttributes, ReactNode, HTMLAttributes, AnchorHTMLAttributes, InputHTMLAttributes, TextareaHTMLAttributes, LabelHTMLAttributes, SelectHTMLAttributes, SVGProps } from 'react';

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

interface ThemeOption {
    /** Value written to `data-theme` on <html> and persisted to storage. */
    name: string;
    /** Human-readable label shown in the toggle. */
    label: string;
}
/**
 * The canonical manhart.io theme set, mirroring `themes.json`. `light` is the
 * `:root` default; `dark` is the product default (first on cycle).
 */
declare const MANHART_THEMES: ThemeOption[];
/** Product default — not the CSS `:root` default (which is `light`). */
declare const DEFAULT_THEME = "dark";
declare const THEME_STORAGE_KEY = "manhart-theme";
interface ApplyThemeOptions {
    storageKey?: string;
    /** Persist the choice to localStorage. Defaults to true. */
    persist?: boolean;
    /** Suppress CSS transitions during the swap (instant snap). Defaults to true. */
    transition?: boolean;
}
/**
 * Apply a theme by setting `data-theme` on <html>, momentarily adding the
 * `theme-transitioning` class so colours snap instead of animating. No-op on
 * the server. Returns the applied theme name.
 */
declare function applyTheme(name: string, options?: ApplyThemeOptions): string;
/** Read the persisted theme, or null if none/unavailable. */
declare function getStoredTheme(storageKey?: string): string | null;

interface ThemeToggleBaseProps {
    /** Themes to cycle through, in order. Defaults to the manhart.io set. */
    themes?: ThemeOption[];
    /** Theme used when nothing is persisted. Defaults to `"dark"`. */
    defaultTheme?: string;
    /** localStorage key for persistence. Defaults to `"manhart-theme"`. */
    storageKey?: string;
    /** Called with the new theme name after each switch. */
    onThemeChange?: (theme: string) => void;
    /** Custom label renderer; receives the active theme option. */
    renderLabel?: (theme: ThemeOption) => ReactNode;
}
type ThemeToggleProps = ThemeToggleBaseProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ThemeToggleBaseProps | "onClick" | "type">;
/**
 * ThemeToggle — cycles the host document through the manhart.io themes by
 * setting `data-theme` on <html> and persisting the choice. Client-safe
 * (island/RSC boundary friendly): SSR renders the default theme's label, then
 * syncs to the stored preference on mount to avoid a hydration mismatch. The
 * raw apply logic lives in `./theme` so apps can reuse it in a pre-hydration
 * script to prevent a flash of the wrong theme.
 */
declare function ThemeToggle({ themes, defaultTheme, storageKey, onThemeChange, renderLabel, className, ...rest }: ThemeToggleProps): react.JSX.Element;

type ModalSize = "sm" | "md" | "lg";
interface ModalBaseProps {
    open: boolean;
    onClose: () => void;
    title?: ReactNode;
    children?: ReactNode;
    size?: ModalSize;
    closeOnBackdrop?: boolean;
    closeOnEscape?: boolean;
}
type ModalProps = ModalBaseProps & Omit<HTMLAttributes<HTMLDivElement>, keyof ModalBaseProps>;
/**
 * Modal — the shared dialog primitive. Styling is driven entirely by
 * manhart-ui tokens, so it adapts across every theme the host app loads.
 * Headless and dependency-free: renders a scrim-backed panel into a portal
 * on `document.body`, with backdrop-click, Escape, focus and body-scroll
 * handling built in. App-specific content composes inside via `children`.
 */
declare function Modal({ open, onClose, title, size, closeOnBackdrop, closeOnEscape, className, children, ...rest }: ModalProps): react.ReactPortal | null;

interface DropdownItem {
    value: string;
    label: ReactNode;
    disabled?: boolean;
}
type DropdownAlign = "start" | "end";
interface DropdownBaseProps {
    items: DropdownItem[];
    value?: string;
    onSelect: (value: string) => void;
    /** Custom trigger content. Defaults to the active item label (or `label`). */
    trigger?: ReactNode;
    /** Fallback trigger label when no item is active and no `trigger` is given. */
    label?: ReactNode;
    align?: DropdownAlign;
    children?: ReactNode;
}
type DropdownProps = DropdownBaseProps & Omit<HTMLAttributes<HTMLDivElement>, keyof DropdownBaseProps>;
/**
 * Dropdown — the shared menu primitive. A trigger button toggles an
 * absolutely-positioned popover of selectable items. Styling is driven
 * entirely by manhart-ui tokens, so it adapts across every theme the host
 * app loads. Dependency-free: open state, outside-click/Escape dismissal
 * and basic arrow-key navigation are handled internally.
 */
declare function Dropdown({ items, value, onSelect, trigger, label, align, className, ...rest }: DropdownProps): react.JSX.Element;

interface SelectOption {
    value: string;
    label: string;
    disabled?: boolean;
}
interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "children"> {
    /** Choices rendered as native `<option>` elements. */
    options: SelectOption[];
    /** Optional, non-selectable prompt shown first when no value is set. */
    placeholder?: string;
    /** Visual validation state, driving the border accent. */
    invalid?: boolean;
}
/**
 * Select — the shared native-select primitive. Styling is driven entirely by
 * manhart-ui tokens, so it adapts across every theme the host app loads.
 */
declare function Select({ options, placeholder, invalid, className, ...rest }: SelectProps): react.JSX.Element;

interface TabItem {
    value: string;
    label: ReactNode;
    disabled?: boolean;
}
interface TabsBaseProps {
    tabs: TabItem[];
    /** Controlled active value. When set, the component does not manage its own state. */
    value?: string;
    /** Initial active value in uncontrolled mode. Defaults to the first tab. */
    defaultValue?: string;
    onChange?: (value: string) => void;
}
type TabsProps = TabsBaseProps & Omit<HTMLAttributes<HTMLDivElement>, keyof TabsBaseProps | "onChange">;
/**
 * Tabs — the shared tablist primitive. Renders an accessible roving-tabindex
 * tablist; consumers render content based on the active value (surfaced via
 * `onChange`). Styling is driven entirely by manhart-ui tokens, so it adapts
 * across every theme the host app loads.
 */
declare function Tabs({ tabs, value, defaultValue, onChange, className, ...rest }: TabsProps): react.JSX.Element;

type TextLinkArrowDirection = "right" | "up-right";
interface TextLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
    arrow?: boolean;
    arrowDirection?: TextLinkArrowDirection;
    children?: ReactNode;
}
/**
 * TextLink — the shared inline-anchor primitive. Styling is driven entirely by
 * manhart-ui tokens, so it adapts across every theme the host app loads. Set
 * `arrow` for an inline trailing arrow that slides on hover.
 */
declare function TextLink({ arrow, arrowDirection, className, children, ...rest }: TextLinkProps): react.JSX.Element;

interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
    value: number;
    max?: number;
    /** Accessible name announced for the progress bar. */
    label?: string;
}
/**
 * Progress — the shared meter primitive. A slim track with a token-driven
 * fill whose width reflects the clamped percentage. Styling is driven entirely
 * by manhart-ui tokens, so it adapts across every theme the host app loads.
 */
declare function Progress({ value, max, label, className, ...rest }: ProgressProps): react.JSX.Element;

interface AppBarLink {
    label: ReactNode;
    href: string;
    active?: boolean;
}
interface AppBarBaseProps {
    /** Logo or wordmark node, rendered on the left. */
    brand?: ReactNode;
    /** Navigation links, rendered in the desktop row and the mobile overlay. */
    links?: AppBarLink[];
    /** Trailing content (e.g. a ThemeToggle), rendered on the right. */
    actions?: ReactNode;
}
type AppBarProps = AppBarBaseProps & Omit<HTMLAttributes<HTMLElement>, keyof AppBarBaseProps>;
/**
 * AppBar — the shared sticky header/nav primitive. A composable shell with
 * three zones (brand, links, actions) plus a mobile hamburger that toggles a
 * full-screen overlay. App-specific brand, links and actions come in as props,
 * nothing is hardcoded. Styling is driven entirely by manhart-ui tokens, so it
 * adapts across every theme the host app loads.
 */
declare function AppBar({ brand, links, actions, className, ...rest }: AppBarProps): react.JSX.Element;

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

declare function CheckIcon({ size, "aria-hidden": ariaHidden, ...props }: IconProps): react.JSX.Element;

declare function ReactIcon({ size, "aria-hidden": ariaHidden, ...props }: IconProps): react.JSX.Element;

declare function TypeScriptIcon({ size, "aria-hidden": ariaHidden, ...props }: IconProps): react.JSX.Element;

declare function SupabaseIcon({ size, "aria-hidden": ariaHidden, ...props }: IconProps): react.JSX.Element;

declare function AstroIcon({ size, "aria-hidden": ariaHidden, ...props }: IconProps): react.JSX.Element;

declare function SassIcon({ size, "aria-hidden": ariaHidden, ...props }: IconProps): react.JSX.Element;

declare function NodeIcon({ size, "aria-hidden": ariaHidden, ...props }: IconProps): react.JSX.Element;

declare function SwiftIcon({ size, "aria-hidden": ariaHidden, ...props }: IconProps): react.JSX.Element;

declare function BlueskyIcon({ size, "aria-hidden": ariaHidden, ...props }: IconProps): react.JSX.Element;

declare function DiscordIcon({ size, "aria-hidden": ariaHidden, ...props }: IconProps): react.JSX.Element;

declare function XIcon({ size, "aria-hidden": ariaHidden, ...props }: IconProps): react.JSX.Element;

declare function LockIcon({ size, "aria-hidden": ariaHidden, ...props }: IconProps): react.JSX.Element;

declare function SunIcon({ size, "aria-hidden": ariaHidden, ...props }: IconProps): react.JSX.Element;

declare function MoonIcon({ size, "aria-hidden": ariaHidden, ...props }: IconProps): react.JSX.Element;

declare function MetalIcon({ size, "aria-hidden": ariaHidden, ...props }: IconProps): react.JSX.Element;

declare function OrangeIcon({ size, "aria-hidden": ariaHidden, ...props }: IconProps): react.JSX.Element;

declare function SentryIcon({ size, "aria-hidden": ariaHidden, ...props }: IconProps): react.JSX.Element;

declare function AndurilIcon({ size, "aria-hidden": ariaHidden, ...props }: IconProps): react.JSX.Element;

declare function GarminIcon({ size, "aria-hidden": ariaHidden, ...props }: IconProps): react.JSX.Element;

declare function MarlinIcon({ size, "aria-hidden": ariaHidden, ...props }: IconProps): react.JSX.Element;

export { AndurilIcon, AppBar, type AppBarLink, type AppBarProps, type ApplyThemeOptions, ArrowIcon, AstroIcon, Badge, type BadgeProps, type BadgeSize, type BadgeVariant, BlueskyIcon, Button, type ButtonProps, type ButtonSize, type ButtonVariant, Card, type CardProps, type CardVariant, CheckIcon, ChevronIcon, CloseIcon, DEFAULT_THEME, DiscordIcon, Dropdown, type DropdownAlign, type DropdownItem, type DropdownProps, FormGroup, type FormGroupProps, GarminIcon, GithubIcon, GlobeIcon, type IconProps, Input, type InputProps, Label, type LabelProps, LockIcon, MANHART_THEMES, MarlinIcon, MenuIcon, MetalIcon, Modal, type ModalProps, type ModalSize, MoonIcon, NodeIcon, OrangeIcon, Progress, type ProgressProps, ReactIcon, SassIcon, Select, type SelectOption, type SelectProps, SentryIcon, SunIcon, SupabaseIcon, SwiftIcon, THEME_STORAGE_KEY, type TabItem, Tabs, type TabsProps, TextLink, type TextLinkArrowDirection, type TextLinkProps, Textarea, type TextareaProps, type ThemeOption, ThemeToggle, type ThemeToggleProps, TypeScriptIcon, XIcon, applyTheme, getStoredTheme };
