import * as react from 'react';
import { ButtonHTMLAttributes, ReactNode, HTMLAttributes, AnchorHTMLAttributes, InputHTMLAttributes, Ref, TextareaHTMLAttributes, LabelHTMLAttributes, ElementType, Key, TdHTMLAttributes, ThHTMLAttributes, SVGProps, KeyboardEvent, LiHTMLAttributes, MouseEvent, ReactElement, RefObject, DependencyList } from 'react';
import { GlitchStrength } from './glitch.js';
export { GlitchLevel, GlitchOptions, GlitchPageOptions, glitch, glitchPage } from './glitch.js';
import { RevealOptions } from './reveal.js';
export { revealOnScroll } from './reveal.js';

type ButtonVariant = "primary" | "secondary" | "tertiary" | "accent";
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

type PillVariant = "default" | "primary" | "secondary" | "tertiary";
type PillSize = "small" | "medium";
/** Status colour, the same tokens Alert uses. `neutral` keeps the variant's colours. */
type PillTone = "neutral" | "success" | "warning" | "error";
interface PillProps extends HTMLAttributes<HTMLElement> {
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
    variant?: PillVariant;
    size?: PillSize;
    /** Status colour (Shipped / Pending / Failed). Overrides the variant's colours. */
    tone?: PillTone;
    /** When false, renders a static, non-hoverable pill (stats, status chips). */
    interactive?: boolean;
    /** Filled/active state — selected filter or active status. */
    selected?: boolean;
    /** Renders the pill as a link. */
    href?: string;
    /** Open the link in a new tab. */
    external?: boolean;
    /** Element override; `href` always wins to "a". */
    as?: "span" | "a" | "button";
}
/**
 * Pill — the single chip primitive (ported from manhart.io's Pill.astro; was `Badge` before 0.47.0).
 * Covers plain chips, stat label+value pairs, status chips, filter buttons,
 * and links. Fully token-driven, so it adapts to every theme.
 */
declare function Pill({ text, label, value, valueKey, icon, variant, size, tone, interactive, selected, href, external, as, className, children, ...rest }: PillProps): react.JSX.Element;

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

type BackgroundPattern = "dots" | "grain" | "cross";
type BackgroundIntensity = "subtle" | "medium" | "strong";
interface BackgroundProps extends HTMLAttributes<HTMLDivElement> {
    /** The texture: an even dot grid, layered offset dots, or a diagonal cross-hatch. */
    pattern?: BackgroundPattern;
    /** How much the texture shows. `subtle` is the faint docs-preview level; `strong` also enlarges the dots. */
    intensity?: BackgroundIntensity;
    /** Pins the texture to the viewport so content scrolls over it. For page-level wrappers only. */
    fixed?: boolean;
    children?: ReactNode;
}
/**
 * Background — a decorative, theme-aware texture painted behind its children.
 * Only the texture is painted: the surface colour stays whatever the element
 * (or its parent) already has, so it layers onto any surface. The ink comes
 * from `--divider`, so every pattern follows the active theme.
 */
declare function Background({ pattern, intensity, fixed, className, children, ...rest }: BackgroundProps): react.JSX.Element;

type InputSize = "small" | "medium" | "large";
interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
    /** The native `<input>`, e.g. to focus it (React 19+). */
    ref?: Ref<HTMLInputElement>;
    /** Visual size: 40 / 52 / 64px tall. */
    size?: InputSize;
    /** Visual validation state, driving border/background accents. */
    invalid?: boolean;
}
/**
 * Input — the shared text-field primitive. Styling is driven entirely by
 * manhart-ui tokens, so it adapts across every theme the host app loads.
 */
declare function Input({ type, size, invalid: invalidProp, className, "aria-describedby": describedByProp, ...rest }: InputProps): react.JSX.Element;

type TextareaSize = "small" | "medium" | "large";
interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    /** The native `<textarea>`, e.g. to focus it (React 19+). */
    ref?: Ref<HTMLTextAreaElement>;
    /** Visual size; padding and type match Input at the same size. */
    size?: TextareaSize;
    /** Visual validation state, driving border/background accents. */
    invalid?: boolean;
}
/**
 * Textarea — the shared multi-line text-field primitive. Styling is driven
 * entirely by manhart-ui tokens, so it adapts across every theme the host
 * app loads.
 */
declare function Textarea({ rows, size, invalid: invalidProp, className, "aria-describedby": describedByProp, ...rest }: TextareaProps): react.JSX.Element;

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
    /** Helper text shown below the field. Replaced by `error` when set. */
    hint?: ReactNode;
    /** Error text shown below the field; also marks the field invalid. */
    error?: ReactNode;
}
/**
 * FormGroup — layout wrapper that vertically stacks a label, field and an
 * optional hint or error message below the field. Styling is driven entirely
 * by manhart-ui tokens, so it adapts across every theme the host app loads.
 */
declare function FormGroup({ hint, error, className, children, ...rest }: FormGroupProps): react.JSX.Element;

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
    /** Break the whole page up into the new theme, in place of any exit. `true` is "full". Defaults to false. */
    glitch?: boolean | GlitchStrength;
}
/**
 * Apply a theme by setting `data-theme` on <html>, momentarily adding the
 * `theme-transitioning` class so colours snap instead of animating. No-op on
 * the server. Returns the applied theme name.
 *
 * A theme that sets `--theme-exit-duration` (NVG) gets `data-theme-exit` on
 * <html> for that long first, so its CSS can play a power-off, then the swap
 * happens. Calling again during an exit finishes it at once.
 *
 * With `glitch`, the page breaks up into the new theme instead (`glitchPage`),
 * and the swap happens in the next frame.
 */
declare function applyTheme(name: string, options?: ApplyThemeOptions): string;
/** Read the persisted theme, or null if none/unavailable. */
declare function getStoredTheme(storageKey?: string): string | null;

type ThemeGlitch = boolean | GlitchStrength;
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
    /** Map of theme name -> glyph. When set, the toggle shows the active theme's
     *  icon instead of its label. Pass `MANHART_THEME_ICONS` for the default set. */
    icons?: Record<string, ReactNode>;
    /** Break the whole page up into the next theme on each switch. `true` is "full"; "lite" is one quick tear. A
     *  function gets the theme names and picks per switch. Defaults to false. */
    glitch?: ThemeGlitch | ((next: string, current: string) => ThemeGlitch);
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
declare function ThemeToggle({ themes, defaultTheme, storageKey, onThemeChange, renderLabel, icons, glitch, className, ...rest }: ThemeToggleProps): react.JSX.Element;

/**
 * Default glyph per manhart theme, for `<ThemeToggle icons={MANHART_THEME_ICONS} />`.
 * Keyed by theme name; sized a touch larger than the toggle's text. Opt-in, so
 * importing ThemeToggle alone never pulls these icons into the bundle.
 */
declare const MANHART_THEME_ICONS: Record<string, ReactNode>;

type ModalSize = "sm" | "md" | "lg";
interface ModalBaseProps {
    open: boolean;
    onClose: () => void;
    title?: ReactNode;
    children?: ReactNode;
    size?: ModalSize;
    closeOnBackdrop?: boolean;
    closeOnEscape?: boolean;
    /** Action row pinned under the body, right-aligned (e.g. Cancel + Confirm). */
    footer?: ReactNode;
}
type ModalProps = ModalBaseProps & Omit<HTMLAttributes<HTMLDivElement>, keyof ModalBaseProps>;
/**
 * Modal — the shared dialog primitive. Styling is driven entirely by
 * manhart-ui tokens, so it adapts across every theme the host app loads.
 * Headless and dependency-free: renders a scrim-backed panel into a portal
 * on `document.body`, with backdrop-click, Escape, body-scroll lock and modal
 * focus (moved in on open, trapped while open, returned to the opener on
 * close). App-specific content composes inside via `children` + `footer`.
 */
declare function Modal({ open, onClose, title, size, closeOnBackdrop, closeOnEscape, footer, className, children, ...rest }: ModalProps): react.ReactPortal | null;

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
interface SelectProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "value" | "defaultValue" | "onChange" | "type"> {
    /** Choices shown in the menu. */
    options: SelectOption[];
    /** Prompt shown in the field while no value is selected. */
    placeholder?: string;
    /** Controlled selected value. */
    value?: string;
    /** Uncontrolled initial value. */
    defaultValue?: string;
    /** Fired with the newly selected value. */
    onChange?: (value: string) => void;
    /** Form field name; submits the value through a hidden input. */
    name?: string;
    /** Marks the field required for assistive tech (aria-required). */
    required?: boolean;
    /** Visual validation state, driving the border accent. */
    invalid?: boolean;
    /** Visual size: 40 / 52 / 64px tall, matching Input. */
    size?: SelectSize;
}
type SelectSize = "small" | "medium" | "large";
declare function Select({ options, placeholder, value: valueProp, defaultValue, onChange, name, required, size, invalid: invalidProp, disabled, id, className, "aria-describedby": describedByProp, onKeyDown, onBlur, ...rest }: SelectProps): react.JSX.Element;

interface TabItem {
    value: string;
    label: ReactNode;
    disabled?: boolean;
}
type TabsOrientation = "horizontal" | "vertical";
interface TabsBaseProps {
    tabs: TabItem[];
    /** Controlled active value. When set, the component does not manage its own state. */
    value?: string;
    /** Initial active value in uncontrolled mode. Defaults to the first tab. */
    defaultValue?: string;
    onChange?: (value: string) => void;
    /** Horizontal (default) or vertical tab bar. */
    orientation?: TabsOrientation;
}
type TabsProps = TabsBaseProps & Omit<HTMLAttributes<HTMLDivElement>, keyof TabsBaseProps | "onChange">;
/**
 * Tabs — the shared tablist primitive. Renders an accessible roving-tabindex
 * tablist, horizontal or vertical; consumers render content based on the active
 * value (surfaced via `onChange`). Styling is driven entirely by manhart-ui
 * tokens, so it adapts across every theme the host app loads.
 */
declare function Tabs({ tabs, value, defaultValue, onChange, orientation, className, ...rest }: TabsProps): react.JSX.Element;

type TextLinkArrowDirection = "right" | "up-right";
type TextLinkSize = "small" | "medium" | "large";
interface TextLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
    /** Current/selected link — matches the hover treatment and sets aria-current. */
    active?: boolean;
    /** Type-scale size. Omit to inherit the surrounding font-size.
     *  `medium` ≈ the manhart.io app-bar nav, `large` ≈ its main-page nav. */
    size?: TextLinkSize;
    /** Add an optional trailing arrow glyph that slides on hover. */
    arrow?: boolean;
    arrowDirection?: TextLinkArrowDirection;
    children?: ReactNode;
}
/**
 * TextLink — the shared inline link primitive, matching manhart.io's
 * `.internal-link`: a tertiary-coloured link with an animated underline that
 * thickens and darkens on hover/active while the text goes tertiary -> primary.
 * Underline thickness scales with font-size (tune via the
 * `--mui-text-link-underline*` custom props). Styling is driven entirely by
 * manhart-ui tokens, so it adapts across every theme the host app loads.
 */
declare function TextLink({ active, size, arrow, arrowDirection, className, children, ...rest }: TextLinkProps): react.JSX.Element;

interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
    /** Current amount in units of `max`. Omit for an indeterminate bar. */
    value?: number;
    max?: number;
    /** Accessible name announced for the progress bar. */
    label?: string;
}
/**
 * Progress — the shared meter primitive. A slim track with a token-driven
 * fill whose width reflects the clamped percentage; without a `value` it is
 * indeterminate and a segment sweeps the track. Styling is driven entirely
 * by manhart-ui tokens, so it adapts across every theme the host app loads.
 */
declare function Progress({ value, max, label, className, ...rest }: ProgressProps): react.JSX.Element;

interface AppBarLink {
    label: ReactNode;
    href: string;
    /** Marks the link as current (sets `aria-current="page"`). */
    active?: boolean;
    /** Opens in a new tab with safe rel. */
    external?: boolean;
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
 * full-screen overlay. The overlay locks body scroll, traps focus, and closes
 * on Escape, backdrop click, or link click. App-specific brand, links and
 * actions come in as props. Styling is token-driven, so it adapts across every
 * theme the host app loads.
 */
declare function AppBar({ brand, links, actions, className, ...rest }: AppBarProps): react.JSX.Element;

interface TocItem {
    /** Target element id (the link points at `#id`). */
    id: string;
    /** Visible label. */
    label: string;
}
interface TocBaseProps {
    /**
     * Explicit items. Omit to auto-collect from elements matching `selector`
     * (each collected element must have an `id`; its label comes from
     * `data-toc-title` or its text content).
     */
    items?: TocItem[];
    /** Selector for headings to collect when `items` is omitted. */
    selector?: string;
    /** IntersectionObserver rootMargin for active-section detection. */
    rootMargin?: string;
    /** Smooth-scroll to the target on click. */
    smooth?: boolean;
    ariaLabel?: string;
}
type TableOfContentsProps = TocBaseProps & Omit<HTMLAttributes<HTMLElement>, keyof TocBaseProps>;
/**
 * TableOfContents — the shared scroll-spy navigation primitive. Auto-discovers
 * headings (or takes explicit `items`), highlights the section in view via an
 * IntersectionObserver, and smooth-scrolls on click. Styling is token-driven,
 * so it adapts across every theme. Renders nothing when there are no items.
 * Positioning (sticky rail, etc.) belongs to the surrounding layout.
 */
declare function TableOfContents({ items, selector, rootMargin, smooth, ariaLabel, className, ...rest }: TableOfContentsProps): react.JSX.Element | null;

type SectionTone = "none" | "page" | "raised";
type SectionSpacing = "none" | "sm" | "md" | "lg";
type SectionElement = "section" | "div" | "header" | "footer" | "main" | "aside";
interface SectionProps extends HTMLAttributes<HTMLElement> {
    /** Band colour: `none` is transparent, `page` the page surface, `raised` one step up. */
    tone?: SectionTone;
    /** Vertical padding: 0 / 32 / 64 / 96px. */
    spacing?: SectionSpacing;
    /** A divider rule above and below the band. */
    ruled?: boolean;
    /** The element to render. */
    as?: SectionElement;
    children?: ReactNode;
}
/**
 * Section — a full-width band of the page: a surface colour, vertical rhythm
 * and an optional rule above and below. Put a `Container` inside for the
 * content width, and wrap the content in `Background` for a texture.
 */
declare function Section({ tone, spacing, ruled, as: Tag, className, children, ...rest }: SectionProps): react.JSX.Element;

type ContainerSize = "sm" | "md" | "lg" | "xl" | "full";
type ContainerElement = "div" | "section" | "header" | "footer" | "main" | "article" | "nav" | "aside";
interface ContainerProps extends HTMLAttributes<HTMLElement> {
    /** Max content width: 640 / 820 / 1024 / 1200px, or `full` for no cap. */
    size?: ContainerSize;
    /** The element to render. */
    as?: ContainerElement;
    children?: ReactNode;
}
/**
 * Container — centres content at a max width with a side gutter. The width
 * comes from the `--container-*` tokens; the gutter is `--container-gutter`
 * (default `--space-5`), so every container on a page lines up.
 */
declare function Container({ size, as: Tag, className, children, ...rest }: ContainerProps): react.JSX.Element;

type SplitGap = "sm" | "md" | "lg";
type SplitAlign = "start" | "center" | "end" | "stretch";
type SplitStackAt = "sm" | "md" | "lg" | "never";
interface SplitProps extends HTMLAttributes<HTMLDivElement> {
    /** Column widths as fr weights, e.g. `[1, 2]` for a one-third / two-thirds split. */
    ratio?: [number, number];
    /** Space between the columns (and between them once stacked): 16 / 32 / 64px. */
    gap?: SplitGap;
    /** Vertical alignment of the two columns against each other. */
    align?: SplitAlign;
    /** Viewport width at or below which the columns stack: 40 / 48 / 64rem, or `never`. */
    stackAt?: SplitStackAt;
    /** When stacked, show the second column first. */
    reverseOnStack?: boolean;
    /** Exactly two children: the first and second column. */
    children?: ReactNode;
}
/**
 * Split — two columns side by side at a ratio, stacking into one column on
 * narrow screens. The base two-column layout: heroes, sidebar pages, media
 * beside text. `ContentLayout` is built on it.
 */
declare function Split({ ratio, gap, align, stackAt, reverseOnStack, className, style, children, ...rest }: SplitProps): react.JSX.Element;

type GridCols = 1 | 2 | 3 | 4 | 5 | 6;
type GridGap = "sm" | "md" | "lg";
type GridElement = "div" | "ul" | "ol" | "section";
interface GridProps extends HTMLAttributes<HTMLElement> {
    /** Columns at full width. Steps down to 2 at ≤64rem and 1 at ≤40rem. Ignored when `minItemWidth` is set. */
    cols?: GridCols;
    /** Fit as many columns as hold items at least this wide, e.g. `"16rem"`. Overrides `cols`. */
    minItemWidth?: string;
    /** Space between items: 16 / 24 / 32px. */
    gap?: GridGap;
    /** The element to render. Use `ul`/`ol` for a list of items. */
    as?: GridElement;
    children?: ReactNode;
}
/**
 * Grid — equal-width responsive columns for a set of like items: cards,
 * tiles, thumbnails. Either a fixed column count that steps down on narrow
 * screens, or as many columns as fit a minimum item width.
 */
declare function Grid({ cols, minItemWidth, gap, as: Tag, className, style, children, ...rest }: GridProps): react.JSX.Element;

type ProseWidth = "narrow" | "standard" | "medium" | "wide";
interface ContentLayoutBaseProps {
    /** `"split"` = sidebar + content; `"prose"` = single centered column. */
    variant?: "split" | "prose";
    /** Left-rail content (split only). */
    sidebar?: ReactNode;
    /** Flex ratio of the sidebar rail (split only). */
    leftRatio?: number;
    /** Flex ratio of the content column (split only). */
    rightRatio?: number;
    /** Stick the sidebar rail while the content scrolls (split only). */
    stickyLeft?: boolean;
    /** Reading-measure cap for the prose column (prose only). */
    maxWidth?: ProseWidth;
    children?: ReactNode;
}
type ContentLayoutProps = ContentLayoutBaseProps & Omit<HTMLAttributes<HTMLDivElement>, keyof ContentLayoutBaseProps>;
/**
 * ContentLayout — the page-body shell. `variant="split"` is a `Split` with a
 * sidebar rail beside the content column (optional sticky rail, adjustable
 * ratios); `variant="prose"` renders a single centered reading column capped
 * to a comfortable measure. Collapses to one column on narrow viewports.
 */
declare function ContentLayout({ variant, sidebar, leftRatio, rightRatio, stickyLeft, maxWidth, className, children, ...rest }: ContentLayoutProps): react.JSX.Element;

interface SidebarProps extends HTMLAttributes<HTMLElement> {
    /** Header region pinned at the top (brand, actions, a ThemeToggle). */
    header?: ReactNode;
    /** Footer region pinned at the bottom (version, links, credits). */
    footer?: ReactNode;
    /** The grouped nav content — SidebarGroup / SidebarItem. */
    children?: ReactNode;
    /** Accessible name for the nav landmark. */
    navLabel?: string;
}
/**
 * Sidebar — the shared vertical navigation shell. A bordered panel with an
 * optional header and footer and a grouped nav body. Routing-agnostic: compose
 * it from SidebarGroup + SidebarItem, where SidebarItem is polymorphic (`as`)
 * so you drop in a router Link or a plain anchor. Give it a bounded height (the
 * layout's job — e.g. `height: 100vh`) and the header + footer pin while the
 * nav scrolls between them; unbounded, it just grows with its content.
 * Token-driven; adapts across every theme.
 */
declare function Sidebar({ header, footer, navLabel, className, children, ...rest }: SidebarProps): react.JSX.Element;
interface SidebarGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
    /** Optional uppercase section label. */
    title?: ReactNode;
    children?: ReactNode;
}
declare function SidebarGroup({ title, className, children, ...rest }: SidebarGroupProps): react.JSX.Element;
type SidebarItemProps = {
    /** Element/component to render — defaults to `a`. Pass a router Link here. */
    as?: ElementType;
    /** Marks the item as current (active highlight + `aria-current="page"`). */
    active?: boolean;
    /** Optional leading glyph. */
    icon?: ReactNode;
    className?: string;
    children?: ReactNode;
} & Record<string, unknown>;
declare function SidebarItem({ as, active, icon, className, children, ...rest }: SidebarItemProps): react.JSX.Element;

/**
 * Types `text` out over `duration` ms, starting on mount (or when `text`
 * changes). Returns the part shown so far and whether it's finished. Under
 * `prefers-reduced-motion: reduce` it's finished straight away.
 */
declare function useTypewriter(text: string, duration?: number, delay?: number): readonly [string, boolean];
interface TypewriterBaseProps {
    /** The text to type out. Plain text: screen readers get all of it at once. */
    text: string;
    /** How long typing the whole text takes, in ms. Default 2500. */
    duration?: number;
    /** Wait before the first character, in ms. Default 0. */
    delay?: number;
    /** Show a block cursor; it blinks once typing is done. Default true. */
    cursor?: boolean;
    /** Draw the text yourself (e.g. keep hyphenated words together). Gets the typed part. */
    renderText?: (typed: string) => ReactNode;
    /** Called once when the last character lands. */
    onDone?: () => void;
}
type TypewriterProps = TypewriterBaseProps & Omit<HTMLAttributes<HTMLSpanElement>, keyof TypewriterBaseProps | "children">;
/**
 * Typewriter — text that types itself out, with a block cursor. The full text
 * sits invisibly underneath, so the box is its final size from the start and
 * nothing moves while it types. Re-mount (a new `key`) to type it again.
 */
declare function Typewriter({ text, duration, delay, cursor, renderText, onDone, className, ...rest }: TypewriterProps): react.JSX.Element;

interface CodeBlockProps extends Omit<HTMLAttributes<HTMLDivElement>, "title" | "children"> {
    /** The source. Copied by the copy button, and shown when there are no `children`. */
    code: string;
    /** Language label in the header (`tsx`, `css`, `bash`); also set as `data-language`. */
    language?: string;
    /** A file name or caption in the header. */
    title?: ReactNode;
    /** Show the copy button. Defaults to true. */
    copy?: boolean;
    /** Wrap long lines instead of scrolling sideways. Defaults to true, like manhart.io. */
    wrap?: boolean;
    /** Highlighted tokens (Prism, Shiki…) to show instead of plain `code`. Colour them with the `--code-*` tokens. */
    children?: ReactNode;
}
/**
 * CodeBlock — a themed block of code with a copy button. The kit does no
 * highlighting itself (zero deps): pass plain `code`, or pass highlighted
 * tokens as `children` and colour them with the `--code-*` tokens
 * (`prismCodeTheme` does that for prism-react-renderer).
 */
declare function CodeBlock({ code, language, title, copy, wrap, children, className, ...rest }: CodeBlockProps): react.JSX.Element;
/**
 * A prism-react-renderer theme whose colours are the `--code-*` tokens, so
 * highlighted code follows the active theme with no JS. Plain object: the kit
 * doesn't depend on Prism.
 */
declare const prismCodeTheme: {
    plain: {
        color: string;
        backgroundColor: string;
    };
    styles: ({
        types: string[];
        style: {
            color: string;
            fontStyle: "italic";
            fontWeight?: undefined;
        };
    } | {
        types: string[];
        style: {
            color: string;
            fontStyle?: undefined;
            fontWeight?: undefined;
        };
    } | {
        types: string[];
        style: {
            fontWeight: "bold";
            color?: undefined;
            fontStyle?: undefined;
        };
    } | {
        types: string[];
        style: {
            fontStyle: "italic";
            color?: undefined;
            fontWeight?: undefined;
        };
    })[];
};

interface SkeletonBaseProps {
    width?: number | string;
    /** Defaults to `1em` — one line of text at the current font size. */
    height?: number | string;
    radius?: number | string;
    /** Render as a circle (for avatars/thumbnails). */
    circle?: boolean;
}
type SkeletonProps = SkeletonBaseProps & Omit<HTMLAttributes<HTMLSpanElement>, keyof SkeletonBaseProps>;
/**
 * Skeleton — the shared loading-placeholder primitive. A token-driven shimmer
 * block sized to stand in for content while it loads. Decorative, so it's
 * `aria-hidden`. Respects prefers-reduced-motion.
 */
declare function Skeleton({ width, height, radius, circle, className, style, ...rest }: SkeletonProps): react.JSX.Element;

type MediaFit = "cover" | "contain";
interface MediaBaseProps {
    src: string;
    alt: string;
    /** Force the element kind; otherwise video is auto-detected by extension/sources. */
    type?: "image" | "video";
    /** Video sources (for extension-less CDN links). */
    sources?: {
        src: string;
        type?: string;
    }[];
    poster?: string;
    /** CSS aspect-ratio for the frame (no layout shift). */
    aspectRatio?: string | number;
    maxWidth?: string;
    fit?: MediaFit;
    /** Rounded frame corners. Defaults to true. */
    rounded?: boolean;
    caption?: ReactNode;
}
type MediaProps = MediaBaseProps & Omit<HTMLAttributes<HTMLElement>, keyof MediaBaseProps>;
/**
 * Media — the shared media primitive. Renders an image or a muted, looping,
 * controls-free video inside a fixed-aspect, skeleton-backed frame (no layout
 * shift), fading in once loaded. Video plays when scrolled into view or
 * hovered, pauses off-screen, and respects prefers-reduced-motion — coordinated
 * by a global cap so dense pages never play many clips at once. Token-driven.
 */
declare function Media({ src, alt, type, sources, poster, aspectRatio, maxWidth, fit, rounded, caption, className, style, ...rest }: MediaProps): react.JSX.Element;

interface LightboxBaseProps {
    /** Thumbnail image source. */
    src: string;
    alt: string;
    /** Larger source for the zoomed view. Defaults to `src`. */
    zoomSrc?: string;
    caption?: ReactNode;
}
type LightboxProps = LightboxBaseProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof LightboxBaseProps | "onClick" | "type">;
/**
 * Lightbox — the shared click-to-zoom image primitive. Renders a zoomable
 * thumbnail that opens the full image in a scrim overlay (portalled to
 * document.body), with Escape, backdrop-click and close-button dismissal and
 * body-scroll lock. Token-driven; the scrim is intentionally a fixed dark.
 */
declare function Lightbox({ src, alt, zoomSrc, caption, className, ...rest }: LightboxProps): react.JSX.Element;

/**
 * How wide the figure sits against the text column it's in.
 * - `column`: fills the column (the default).
 * - `inline`: the image's own width, centred, never wider than the column.
 * - `big`: breaks out of the column to 70ch, centred.
 * - `wide`: breaks out to 90% of the viewport.
 * - `full`: edge to edge up to 1440px, a fixed 550px tall, cropped to fill.
 * At 48rem and under every size fills the column.
 */
type FigureSize = "column" | "inline" | "big" | "wide" | "full";
/** `browser` draws a window bar with three dots above the image. */
type FigureFrame = "none" | "browser";
interface FigureBaseProps {
    src: string;
    alt: string;
    size?: FigureSize;
    frame?: FigureFrame;
    /** Shown under the figure, and under the zoomed image. */
    caption?: ReactNode;
    /** Click to open the image in a Lightbox. Defaults to on for every size but `full`. */
    zoom?: boolean;
    /** Larger source for the zoomed view. Defaults to `src`. */
    zoomSrc?: string;
}
type FigureProps = FigureBaseProps & Omit<HTMLAttributes<HTMLElement>, keyof FigureBaseProps | "children">;
/**
 * Figure — an image sized against a text column, from manhart.io's
 * BrowserImage: column, inline, big, wide or full-bleed, with an optional
 * browser-window frame, caption and click-to-zoom.
 */
declare function Figure({ src, alt, size, frame, caption, zoom, zoomSrc, className, ...rest }: FigureProps): react.JSX.Element;

type TableSize = "small" | "medium" | "large";
type TableCellAlign = "start" | "center" | "end";
/** Text emphasis inside a cell: `strong` = primary text, `muted` = tertiary. */
type TableCellTone = "default" | "strong" | "muted";
interface TableProps extends HTMLAttributes<HTMLTableElement> {
    /** Cell padding + type scale. `medium` matches the docs' props tables. */
    size?: TableSize;
    /** Cap the table's height; it scrolls vertically past this (pair with `stickyHeader`). */
    maxHeight?: string | number;
    /** Keep the header row visible while the table scrolls (needs `maxHeight`). */
    stickyHeader?: boolean;
    /** Visible caption above the table; also names it for assistive tech. */
    caption?: ReactNode;
}
/**
 * Table — the shared data-table primitive. A ruled, token-driven `<table>`
 * inside a horizontal-scroll wrapper, composed from `TableHead`, `TableBody`,
 * `TableRow`, `TableHeaderCell` and `TableCell` (or generated by `DataTable`).
 * Adapts across every theme the host app loads.
 */
declare function Table({ size, maxHeight, stickyHeader, caption, className, children, ...rest }: TableProps): react.JSX.Element;
declare function TableHead({ className, ...rest }: HTMLAttributes<HTMLTableSectionElement>): react.JSX.Element;
declare function TableBody({ className, ...rest }: HTMLAttributes<HTMLTableSectionElement>): react.JSX.Element;
interface TableRowProps extends HTMLAttributes<HTMLTableRowElement> {
    /** Highlighted row (current / chosen); sets `aria-selected`. */
    selected?: boolean;
    /** Hover treatment + pointer cursor. Set when the row responds to clicks. */
    interactive?: boolean;
}
declare function TableRow({ selected, interactive, className, ...rest }: TableRowProps): react.JSX.Element;
interface CellOptions {
    /** Horizontal alignment; use `end` for numbers. */
    align?: TableCellAlign;
    /** Text emphasis. */
    tone?: TableCellTone;
    /** Monospace (`--font-mono`) — for code, ids, figures. */
    mono?: boolean;
}
interface TableHeaderCellProps extends Omit<ThHTMLAttributes<HTMLTableCellElement>, "align">, Pick<CellOptions, "align"> {
}
declare function TableHeaderCell({ align, scope, className, ...rest }: TableHeaderCellProps): react.JSX.Element;
interface TableCellProps extends Omit<TdHTMLAttributes<HTMLTableCellElement>, "align">, CellOptions {
}
declare function TableCell({ align, tone, mono, className, ...rest }: TableCellProps): react.JSX.Element;
type TableSortDirection = "asc" | "desc";
/** The active sort: which column (`key`) and which way. */
interface TableSort {
    key: string;
    direction: TableSortDirection;
}
interface DataTableColumn<T> extends CellOptions {
    /** Stable column id: the React key, the field read when there's no `cell`, and the sort key. */
    key: string;
    /** Header content. */
    header: ReactNode;
    /**
     * Cell content. Defaults to `row[key]` rendered as-is, so plain data
     * columns need no renderer.
     */
    cell?: (row: T, index: number) => ReactNode;
    /** Column width (any CSS length), applied to the header cell. */
    width?: string | number;
    /** Header becomes a sort button that reports `{ key, direction }` to `onSortChange`. */
    sortable?: boolean;
}
interface DataTableProps<T> extends Omit<TableProps, "children"> {
    columns: DataTableColumn<T>[];
    rows: T[];
    /** Row identity: a field name, or a function. Defaults to the row index. */
    rowKey?: keyof T | ((row: T, index: number) => Key);
    /** Shown in a full-width row when `rows` is empty. */
    empty?: ReactNode;
    /** Makes rows interactive (hover, Enter/Space, click) and reports the row. */
    onRowClick?: (row: T, index: number) => void;
    /** Marks rows as selected. */
    isRowSelected?: (row: T, index: number) => boolean;
    /** Current sort (controlled). `rows` are shown as given — sort them yourself. */
    sort?: TableSort | null;
    /** A sortable header was activated: asc → desc → `null` (unsorted). */
    onSortChange?: (sort: TableSort | null) => void;
    /** Selected row keys (controlled). Passing it adds a checkbox column. */
    selection?: readonly Key[];
    /** Called with the next selection when a row or the select-all checkbox toggles. */
    onSelectionChange?: (selection: Key[]) => void;
    /** Accessible name for a row's checkbox. Default "Select row N". */
    rowLabel?: (row: T, index: number) => string;
    /** Shows `Skeleton` placeholder rows instead of `rows`; marks the table `aria-busy`. */
    loading?: boolean;
    /** How many placeholder rows `loading` shows. */
    loadingRows?: number;
}
/**
 * DataTable — a `Table` generated from typed `columns` + `rows`, with
 * controlled sorting, checkbox row selection and skeleton loading rows.
 * The primitives stay unchanged.
 */
declare function DataTable<T>({ columns, rows, rowKey, empty, onRowClick, isRowSelected, sort, onSortChange, selection, onSelectionChange, rowLabel, loading, loadingRows, size, ...tableProps }: DataTableProps<T>): react.JSX.Element;

/** Bullet style for unordered lists. Any CSS list-style-type works via `style`
 *  (`--list-marker`); these are the named, supported ones. */
type ProseMarker = "disc" | "circle" | "square" | "dash" | "none";
interface ProseProps extends HTMLAttributes<HTMLElement> {
    /** Element to render. */
    as?: ElementType;
    /** Bullet style for top-level `ul`s. Defaults to the `--list-marker` token (disc). */
    marker?: ProseMarker;
}
/**
 * Prose — typographic styles for long-form content you don't control the
 * markup of (Markdown, CMS, case studies). Styles plain `ul`, `ol`, `li`,
 * nested lists, `blockquote` and `hr` inside it. Only elements **without a
 * class** are touched, so kit components that render lists (Select,
 * Dropdown, Sidebar…) keep their own styles. Token-driven; also usable as
 * the `mui-prose` class in non-React apps.
 */
declare function Prose({ as: Tag, marker, className, style, ...rest }: ProseProps): react.JSX.Element;

declare const duration: {
    /** 180ms — state changes: hover, focus, toggles, colour. */
    readonly fast: 0.18;
    /** 300ms — enter / exit: overlays, menus, progress. */
    readonly medium: 0.3;
    /** 400ms — large surfaces, image fade-ins. */
    readonly slow: 0.4;
    /** 800ms — one turn of a loading spinner (loop). */
    readonly spin: 0.8;
    /** 1.5s — one sweep of a skeleton shimmer (loop). */
    readonly shimmer: 1.5;
    /** 40ms — gap between items entering one after another (`staggerChildren`). */
    readonly stagger: 0.04;
};
declare const ease: {
    /** CSS `ease` — state changes (default). */
    readonly standard: readonly [0.25, 0.1, 0.25, 1];
    /** Entering: fast start, soft landing. */
    readonly out: readonly [0.16, 1, 0.3, 1];
    /** Leaving: gentle start, quick exit. */
    readonly in: readonly [0.7, 0, 0.84, 0];
    /** Moving between two places. */
    readonly inOut: readonly [0.65, 0, 0.35, 1];
    /** Light spring as a curve: overshoots ~5% and settles (CSS `--ease-spring`). */
    readonly spring: readonly [0.34, 1.4, 0.64, 1];
};
type MotionDuration = keyof typeof duration;
type MotionEase = keyof typeof ease;
/**
 * The kit's motion values for JS-driven animation, e.g. with Framer Motion:
 * `<motion.div transition={motionTokens.enter} />`. Named `motionTokens` so it
 * never clashes with Framer's own `motion` export.
 * Pair with Framer's `useReducedMotion()` (or `MotionConfig reducedMotion="user"`)
 * so they respect the OS setting like the CSS tokens do.
 */
declare const motionTokens: {
    readonly duration: {
        /** 180ms — state changes: hover, focus, toggles, colour. */
        readonly fast: 0.18;
        /** 300ms — enter / exit: overlays, menus, progress. */
        readonly medium: 0.3;
        /** 400ms — large surfaces, image fade-ins. */
        readonly slow: 0.4;
        /** 800ms — one turn of a loading spinner (loop). */
        readonly spin: 0.8;
        /** 1.5s — one sweep of a skeleton shimmer (loop). */
        readonly shimmer: 1.5;
        /** 40ms — gap between items entering one after another (`staggerChildren`). */
        readonly stagger: 0.04;
    };
    readonly ease: {
        /** CSS `ease` — state changes (default). */
        readonly standard: readonly [0.25, 0.1, 0.25, 1];
        /** Entering: fast start, soft landing. */
        readonly out: readonly [0.16, 1, 0.3, 1];
        /** Leaving: gentle start, quick exit. */
        readonly in: readonly [0.7, 0, 0.84, 0];
        /** Moving between two places. */
        readonly inOut: readonly [0.65, 0, 0.35, 1];
        /** Light spring as a curve: overshoots ~5% and settles (CSS `--ease-spring`). */
        readonly spring: readonly [0.34, 1.4, 0.64, 1];
    };
    /** Hover / focus / toggle state changes. */
    readonly state: {
        readonly duration: 0.18;
        readonly ease: readonly [0.25, 0.1, 0.25, 1];
    };
    /** Something appearing: menus, toasts, overlays. */
    readonly enter: {
        readonly duration: 0.3;
        readonly ease: readonly [0.16, 1, 0.3, 1];
    };
    /** Something leaving. Slightly quicker than entering. */
    readonly exit: {
        readonly duration: 0.18;
        readonly ease: readonly [0.7, 0, 0.84, 0];
    };
    /** Moving or resizing between two positions. */
    readonly move: {
        readonly duration: 0.3;
        readonly ease: readonly [0.65, 0, 0.35, 1];
    };
    /** A real physics spring with a little give — for drags, toggles, playful
     *  arrivals. Settles in about `duration.slow`. */
    readonly spring: {
        readonly type: "spring";
        readonly bounce: 0.25;
        readonly duration: 0.4;
    };
};

type SliderSize = "small" | "medium" | "large";
interface SliderProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "value" | "defaultValue" | "onChange" | "type" | "role"> {
    /** Controlled value. Pair with `onChange`. */
    value?: number;
    /** Uncontrolled starting value. Defaults to `min`. */
    defaultValue?: number;
    /** Called with the new **number** (not an event) on drag, click and keys. */
    onChange?: (value: number) => void;
    /** Lowest value. */
    min?: number;
    /** Highest value. */
    max?: number;
    /** Increment the value snaps to. */
    step?: number;
    /** Submits the value under this name in a native form. */
    name?: string;
    /** Error styling + aria-invalid (also inherited from a FormGroup error). */
    invalid?: boolean;
    /** Knob and track size; matches Switch / Checkbox at the same size. */
    size?: SliderSize;
}
/**
 * Slider — pick a number in a range by dragging a knob, clicking the track or
 * using the keyboard. The knob matches the Switch knob (with a grip icon); the
 * track and fill use the Switch's off / on colours. Each knob is a
 * `<button role="slider">`, so `<Label htmlFor>` and FormGroup hints / errors
 * work as on every other field. Styling is driven entirely by manhart-ui tokens.
 *
 * Values are held as a list internally so multiple knobs, stops and an axis can
 * be added without changing this single-value API.
 */
declare function Slider({ value: valueProp, defaultValue, onChange, min, max, step, name, invalid: invalidProp, size, disabled, className, style, "aria-describedby": describedByProp, onKeyDown, ...rest }: SliderProps): react.JSX.Element;

type AlertTone = "info" | "success" | "warning" | "error";
interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
    /** Colour + icon + ARIA role. Defaults to "info". */
    tone?: AlertTone;
    /** Optional bold first line. */
    title?: ReactNode;
    children?: ReactNode;
}
/**
 * Alert — an inline status message (saved, failed, heads-up). Tinted surface,
 * toned border and icon; body text stays --text-primary for contrast. `error`
 * is announced immediately (role="alert"); `info` / `success` politely
 * (role="status"). Styling is driven entirely by manhart-ui tokens.
 */
declare function Alert({ tone, title, className, children, ...rest }: AlertProps): react.JSX.Element;

type CheckboxSize = "small" | "medium" | "large";
interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
    /** Visual size. */
    size?: CheckboxSize;
    /** Optional text shown beside the control. */
    label?: ReactNode;
    /** Renders the native mixed/indeterminate state. */
    indeterminate?: boolean;
    /** Red box + aria-invalid. Automatic inside a FormGroup with `error`. */
    invalid?: boolean;
}
/**
 * Checkbox — the shared boolean-input primitive. Styling is driven entirely by
 * manhart-ui tokens, so it adapts across every theme the host app loads.
 */
declare function Checkbox({ label, indeterminate, size, invalid: invalidProp, "aria-describedby": describedByProp, disabled, className, ...rest }: CheckboxProps): react.JSX.Element;

type RadioSize = "small" | "medium" | "large";
interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
    /** Optional text/content rendered beside the control. */
    label?: ReactNode;
    /** Visual size. Defaults to the RadioGroup's size, else "medium". */
    size?: RadioSize;
}
/**
 * Radio — the shared single-choice primitive. Styling is driven entirely by
 * manhart-ui tokens, so it adapts across every theme the host app loads.
 *
 * Drop a `<Radio>` inside a `<RadioGroup>` and it wires its `name`, `checked`
 * and `onChange` to the group automatically; used standalone it behaves as a
 * plain native radio controllable through its own props.
 */
declare function Radio({ label, size, className, checked, onChange, ...rest }: RadioProps): react.JSX.Element;
interface RadioGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
    /** Shared form name applied to every child Radio. */
    name: string;
    /** Controlled selected value. */
    value?: string;
    /** Uncontrolled initial selected value. */
    defaultValue?: string;
    /** Fired with the newly selected value. */
    onChange?: (value: string) => void;
    /** Size applied to every child Radio (a Radio's own `size` wins). */
    size?: RadioSize;
    /** aria-invalid on the group. Automatic inside a FormGroup with `error`. */
    invalid?: boolean;
}
/**
 * RadioGroup — coordinates a set of Radios, handing each child the shared
 * `name` plus checked/onChange wiring through context. Works controlled (pass
 * `value`) or uncontrolled (pass `defaultValue`). Styling is driven entirely by
 * manhart-ui tokens, so it adapts across every theme the host app loads.
 */
declare function RadioGroup({ name, value, defaultValue, onChange, size, invalid: invalidProp, "aria-describedby": describedByProp, children, className, ...rest }: RadioGroupProps): react.JSX.Element;

type SwitchSize = "small" | "medium" | "large";
interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
    /** Optional text rendered beside the toggle. */
    label?: ReactNode;
    /** Visual size. */
    size?: SwitchSize;
}
/**
 * Switch — the shared toggle primitive. Styling is driven entirely by
 * manhart-ui tokens, so it adapts across every theme the host app loads.
 */
declare function Switch({ label, size, className, ...rest }: SwitchProps): react.JSX.Element;

interface CopyButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    /** Text copied to the clipboard when the button is pressed. */
    value: string;
    /** Resting label; swapped for "Copied" feedback for ~1.5s after a copy. */
    children?: ReactNode;
}
/**
 * CopyButton — the shared copy-to-clipboard button primitive. Styling is driven
 * entirely by manhart-ui tokens, so it adapts across every theme the host app
 * loads. Copies its `value`, then shows transient "Copied" feedback.
 */
declare function CopyButton({ value, children, className, onClick, type, "aria-label": ariaLabel, ...rest }: CopyButtonProps): react.JSX.Element;
interface CopyFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "type" | "className"> {
    /** Value shown in the field and copied to the clipboard. */
    value: string;
    /** Accessible label for the field (skip it when a `<Label htmlFor>` names the `id`). */
    label?: string;
    /** Whether the field is read-only. Defaults to true; pass `onChange` with `false`. */
    readOnly?: boolean;
    /** Render the value in a monospace font. Defaults to false. */
    mono?: boolean;
    /** Extra class names merged onto the field wrapper. */
    className?: string;
}
/**
 * CopyField — the shared copy-to-clipboard field primitive: a read-only input
 * paired with a trailing CopyButton. Styling is driven entirely by manhart-ui
 * tokens, so it adapts across every theme the host app loads.
 */
declare function CopyField({ value, label, readOnly, mono, className, onFocus, ...inputProps }: CopyFieldProps): react.JSX.Element;

interface MaskedIconProps extends HTMLAttributes<HTMLSpanElement> {
    /** URL of the SVG (or any image) to render as a mask. */
    src: string;
    /** Rendered size; a number is treated as pixels. Defaults to 24. */
    size?: number | string;
    /** Wrap the icon in a bordered circle badge. */
    badge?: boolean;
    /** Accessible name. When given the icon is role="img"; otherwise it is aria-hidden. */
    label?: string;
}
/**
 * MaskedIcon — the shared icon primitive. It renders any SVG URL as a CSS
 * mask painted with currentColor, so the icon tints to the surrounding text
 * colour. Styling is driven entirely by manhart-ui tokens, so it adapts
 * across every theme the host app loads.
 */
declare function MaskedIcon({ src, size, badge, label, className, style, ...rest }: MaskedIconProps): react.JSX.Element;

interface IconProps extends SVGProps<SVGSVGElement> {
    /** Width and height of the icon. Defaults to "1em" so it scales with font size. */
    size?: number | string;
}

declare function ArrowIcon({ size, ...props }: IconProps): react.JSX.Element;

declare function ChevronIcon({ size, ...props }: IconProps): react.JSX.Element;

declare function MenuIcon({ size, ...props }: IconProps): react.JSX.Element;

declare function CloseIcon({ size, ...props }: IconProps): react.JSX.Element;

declare function GithubIcon({ size, ...props }: IconProps): react.JSX.Element;

declare function GlobeIcon({ size, ...props }: IconProps): react.JSX.Element;

declare function SearchIcon({ size, ...props }: IconProps): react.JSX.Element;

declare function CheckIcon({ size, ...props }: IconProps): react.JSX.Element;

declare function CopyIcon({ size, ...props }: IconProps): react.JSX.Element;

declare function CalendarIcon({ size, ...props }: IconProps): react.JSX.Element;

declare function ClockIcon({ size, ...props }: IconProps): react.JSX.Element;

declare function ReactIcon({ size, ...props }: IconProps): react.JSX.Element;

declare function TypeScriptIcon({ size, ...props }: IconProps): react.JSX.Element;

declare function SupabaseIcon({ size, ...props }: IconProps): react.JSX.Element;

declare function AstroIcon({ size, ...props }: IconProps): react.JSX.Element;

declare function SassIcon({ size, ...props }: IconProps): react.JSX.Element;

declare function NodeIcon({ size, ...props }: IconProps): react.JSX.Element;

declare function SwiftIcon({ size, ...props }: IconProps): react.JSX.Element;

declare function BlueskyIcon({ size, ...props }: IconProps): react.JSX.Element;

declare function DiscordIcon({ size, ...props }: IconProps): react.JSX.Element;

declare function XIcon({ size, ...props }: IconProps): react.JSX.Element;

declare function LockIcon({ size, ...props }: IconProps): react.JSX.Element;

declare function SunIcon({ size, ...props }: IconProps): react.JSX.Element;

declare function MoonIcon({ size, ...props }: IconProps): react.JSX.Element;

declare function MetalIcon({ size, ...props }: IconProps): react.JSX.Element;

declare function OrangeIcon({ size, ...props }: IconProps): react.JSX.Element;

/** Night-vision goggles: two tubes on a bridge. */
declare function NvgIcon({ size, ...props }: IconProps): react.JSX.Element;

declare function SentryIcon({ size, ...props }: IconProps): react.JSX.Element;

declare function AndurilIcon({ size, ...props }: IconProps): react.JSX.Element;

declare function GarminIcon({ size, ...props }: IconProps): react.JSX.Element;

declare function MarlinIcon({ size, ...props }: IconProps): react.JSX.Element;

/**
 * A single search suggestion. Ported 1:1 from the manhart.io / trad-directory
 * search: grouped by `type` (artists -> shops -> locations). Builders that turn
 * domain data into `Suggestion[]` stay in the consuming app; SearchBar only
 * renders the list.
 */
interface Suggestion {
    label: string;
    type: "artist" | "shop" | "location";
    detail?: string;
    id?: number;
    /** Artist count shown on location rows. */
    artistCount?: number;
}

type SearchBarSize = "small" | "medium" | "large" | "compact";
/** Input attributes the SearchBar owns; everything else (`id`, `name`,
 *  `aria-label`, `aria-labelledby`, `autoFocus`, …) passes to the `<input>`. */
type OwnedInputProps = "value" | "defaultValue" | "onChange" | "onKeyDown" | "onFocus" | "size" | "type" | "className" | "placeholder";
interface SearchBarProps extends Omit<InputHTMLAttributes<HTMLInputElement>, OwnedInputProps> {
    onSearch?: (query: string) => void;
    suggestions?: Suggestion[];
    /** Controlled value — when set, SearchBar is a controlled filter input. */
    value?: string;
    /** Fired on every keystroke (and on clear/select) — use for live filtering. */
    onValueChange?: (query: string) => void;
    onSelectSuggestion?: (suggestion: Suggestion) => void;
    size?: SearchBarSize;
    /** Enable debug mode (shows per-row type badges). */
    debug?: boolean;
    /** Placeholder text. */
    placeholder?: string;
    /** Keep the suggestions dropdown open for styling/testing — prevents auto-close. */
    keepOpen?: boolean;
    /** Additional CSS class for parent override. */
    className?: string;
}
/**
 * Centralized search bar for artists, shops, and locations — ported 1:1 from
 * manhart.io / trad-directory. Features:
 * - Four sizes (small / medium / large / compact)
 * - Controlled (`value` + `onValueChange`) or uncontrolled use
 * - Grouped, keyboard-navigable suggestions (artists -> shops -> locations)
 * - Keyboard nav (arrow keys, Enter, Escape), click-outside + touch close
 * Fully token-driven, so it adapts across every theme the host app loads.
 */
declare function SearchBar({ onSearch, suggestions, onSelectSuggestion, value, onValueChange, size, debug, placeholder, keepOpen, className, ...inputProps }: SearchBarProps): react.JSX.Element;

interface SuggestionMenuProps {
    /** Suggestions to render as options. */
    items: Suggestion[];
    /** Index of the keyboard-active row (-1 = none). */
    activeIndex?: number;
    /** Called when a row is chosen (click / tap / Enter). */
    onSelect: (suggestion: Suggestion, index: number) => void;
    /** id for the <ul role="listbox"> (pair with the input's aria-controls). */
    id?: string;
    /** Prefix for per-option ids (pair with aria-activedescendant). */
    itemIdPrefix?: string;
    /** Message shown when there are no items; omit to render nothing. */
    emptyLabel?: string;
    /** Show the per-row type badge (debug). */
    showTypeBadge?: boolean;
    /** Extra class on the <ul> — e.g. positioning when used as a dropdown. */
    className?: string;
    /** Accessible name of the listbox. Defaults to "Suggestions". */
    "aria-label"?: string;
}
/**
 * The accessible suggestions dropdown: a `role="listbox"` of `SuggestionItem`s.
 * Presentational — the parent owns `activeIndex` and key handling (see
 * `useSuggestionNav`), so the same menu works under SearchBar and any
 * autocomplete.
 */
declare function SuggestionMenu({ items, activeIndex, onSelect, id, itemIdPrefix, emptyLabel, showTypeBadge, className, "aria-label": ariaLabel, }: SuggestionMenuProps): react.JSX.Element | null;
interface UseSuggestionNavArgs {
    /** Number of items currently in the menu. */
    count: number;
    /** Invoked with the active index when Enter is pressed on a highlighted row. */
    onSelect: (index: number) => void;
    /** Invoked on Escape. */
    onClose?: () => void;
}
/**
 * Keyboard navigation for a combobox input driving a `SuggestionMenu`.
 * Returns the active index and an `onKeyDown` to attach to the input:
 * ArrowDown/ArrowUp wrap through rows, Enter selects, Escape closes.
 */
declare function useSuggestionNav({ count, onSelect, onClose }: UseSuggestionNavArgs): {
    activeIndex: number;
    setActiveIndex: react.Dispatch<react.SetStateAction<number>>;
    onKeyDown: (e: KeyboardEvent) => void;
};

interface SuggestionItemProps {
    /** The suggestion to render. */
    suggestion: Suggestion;
    /**
     * Keyboard-highlighted row (sets aria-selected + the active style). Pointer
     * hover is handled purely in CSS; the parent menu owns which row is active.
     */
    active?: boolean;
    /** Called when the row is chosen (click / tap). */
    onSelect?: (suggestion: Suggestion) => void;
    /** DOM id so the parent listbox can point aria-activedescendant at it. */
    id?: string;
    /** Show the small type badge (Artist / Shop / Location). */
    showTypeBadge?: boolean;
}
/**
 * One row in the search suggestions menu: a typed icon, the label, an optional
 * detail, and (for locations) an artist count. States — rest, hover (pointer),
 * active (keyboard up/down), pressed — are all driven from suggestion-item.css.
 */
declare function SuggestionItem({ suggestion, active, onSelect, id, showTypeBadge, }: SuggestionItemProps): react.JSX.Element;

/**
 * Dummy suggestions for demos, stories and empty-state previews. Not wired to
 * any real data — build your own `Suggestion[]` in the app. Shape mirrors the
 * manhart.io / trad-directory search (artists -> shops -> locations).
 */
declare const sampleSuggestions: Suggestion[];

interface ListProps extends HTMLAttributes<HTMLDivElement> {
    children?: ReactNode;
}
/**
 * List — the shared ruled-row container. A vertical, divider-separated stack of
 * `ListRow`s with list semantics (`role="list"`; each row is a `listitem`).
 * Token-driven, so it adapts across every theme the host app loads.
 * (Ported from the manhart.io Coding + Words lists.)
 */
declare function List({ className, children, ...rest }: ListProps): react.JSX.Element;
type ListRowVariant = "compact" | "detailed" | "dense";
interface ListRowBaseProps {
    /**
     * `compact` — a single-line row (title + trailing meta), like the Words list.
     * `detailed` — title + description + trailing meta, like the Coding list.
     * `dense` — a tight, tabular row with a leading `start` slot, for data lists.
     */
    variant?: ListRowVariant;
    /** Render the row as a link. */
    href?: string;
    /** Leading content before the title — a rating, an index, a pill. */
    start?: ReactNode;
    title: ReactNode;
    /** Secondary line under the title (shown when provided; pairs with `detailed`). */
    description?: ReactNode;
    /** Trailing content — pills, a date, stack icons, etc. */
    end?: ReactNode;
    /** Marks the row as current: applies the hover treatment + `aria-current`. */
    active?: boolean;
    children?: ReactNode;
}
type ListRowProps = ListRowBaseProps & Omit<HTMLAttributes<HTMLElement>, keyof ListRowBaseProps> & Pick<AnchorHTMLAttributes<HTMLAnchorElement>, "target" | "rel" | "download">;
/**
 * ListRow — one row in a `List`. Two variants: `compact` (Words-style, single
 * line) and `detailed` (Coding-style, with a description). Renders as an `<a>`
 * when `href` is set (wrapped in a `listitem` div, since a link can't also be
 * a list item), otherwise a `<div role="listitem">`. Trailing content (pills,
 * a date, icons) composes into `end`.
 */
declare function ListRow({ variant, href, start, title, description, end, active, className, children, ...rest }: ListRowProps): react.JSX.Element;

type SegmentedControlSize = "small" | "medium" | "large";
interface SegmentedOption<T extends string = string> {
    /** The value reported to `onChange` when this segment is picked. */
    value: T;
    /** Visible label. */
    label: ReactNode;
    /** Optional leading glyph. */
    icon?: ReactNode;
}
interface SegmentedControlProps<T extends string = string> {
    /** The segments, in order. */
    options: SegmentedOption<T>[];
    /** The currently-selected value. */
    value: T;
    /** Called with the picked value. */
    onChange: (value: T) => void;
    /** Visual size. */
    size?: SegmentedControlSize;
    /** Stretch to fill the container; options share the width equally. */
    fullWidth?: boolean;
    /** Accessible name for the group. */
    "aria-label"?: string;
    className?: string;
}
/**
 * SegmentedControl — a single-select control styled as a row of chips (shares
 * the Pill vocabulary: surfaces, radius, small type). The selected segment
 * lifts onto `--surface000` with a soft shadow; the rest sit flat on the track.
 * A `radiogroup` with roving focus + arrow-key nav. Token-driven, so it adapts
 * across every theme the host app loads.
 */
declare function SegmentedControl<T extends string = string>({ options, value, onChange, size, "aria-label": ariaLabel, fullWidth, className, }: SegmentedControlProps<T>): react.JSX.Element;

type TimelineVariant = "rail" | "alternating";
type TimelineWeight = "micro" | "minor" | "major";
interface TimelineProps extends HTMLAttributes<HTMLOListElement> {
    /**
     * `rail` — one line down the left edge, content to the right (manhart.io's
     * resume). `alternating` — a centred line with items alternating left and
     * right (manhart.io's main page); collapses to `rail` on narrow screens.
     */
    variant?: TimelineVariant;
    /** Put each item's content on a Card surface; dots still align to the titles. */
    card?: boolean;
    /** Close the line with a small dot below the last item. */
    endCap?: boolean;
    /** Fill the line and the dots as the page scrolls past them (scroll-linked). */
    progress?: boolean;
    /** Fade each item up as it scrolls into view. Off under reduced motion. */
    reveal?: boolean;
    children?: ReactNode;
}
/**
 * Timeline — a vertical line of dated events. Ported from manhart.io: the
 * resume (`rail`) and the main page (`alternating`). Compose `TimelineItem`s
 * inside. SSR-safe: the line and dots are pure CSS; `progress` and `reveal`
 * enhance after hydration and never hide content without JavaScript.
 */
declare function Timeline({ variant, card, endCap, progress, reveal, className, children, ...rest }: TimelineProps): react.JSX.Element;
interface TimelineItemProps extends Omit<LiHTMLAttributes<HTMLLIElement>, "title"> {
    /** The event: a company, a version, a milestone. */
    title: ReactNode;
    /** Heading element for the title. Default `h3`. */
    titleAs?: ElementType;
    /** Link the title. */
    href?: string;
    /** Secondary line under the title — a date range, a location. */
    meta?: ReactNode;
    /** Dot size: `micro` 8px, `minor` 12px (default), `major` 32px with `icon`. */
    weight?: TimelineWeight;
    /** Icon or logo inside a `major` dot (an icon component, inherits colour). */
    icon?: ReactNode;
    /** Body: roles, bullets, notes, media. */
    children?: ReactNode;
}
/** TimelineItem — one event in a `Timeline`: a dot on the line, title, meta and body. */
declare function TimelineItem({ title, titleAs: Title, href, meta, weight, icon, className, children, ...rest }: TimelineItemProps): react.JSX.Element;

type ToastTone = "neutral" | "info" | "success" | "warning" | "error" | "loading";
type ToastPosition = "bottom-left" | "bottom-center" | "bottom-right";
/** Why a toast closed: its timer ran out, the ✕ was pressed, its action ran, or `toast.dismiss()`. */
type ToastDismissReason = "timeout" | "close" | "action" | "dismiss";
interface ToastAction {
    label: ReactNode;
    onClick: (event: MouseEvent<HTMLButtonElement>) => void;
    /** Close the toast after the action runs. Defaults to true. */
    dismiss?: boolean;
}
interface ToastLink {
    label: ReactNode;
    href: string;
    target?: string;
    rel?: string;
}
interface ToastOptions {
    /** Reuse an id to replace that toast instead of adding one. */
    id?: string;
    tone?: ToastTone;
    /** Second, quieter line under the message. */
    description?: ReactNode;
    /** Leading icon. Defaults to the tone's glyph (none for neutral); `false` hides it. */
    icon?: ReactNode | false;
    /** A small button — Undo, Retry, View. */
    action?: ToastAction;
    /** A text link — "View file", "Open in GitHub". */
    link?: ToastLink;
    /** ms before it closes. Default 5000, 8000 with an action, never for loading. `Infinity` = until closed. */
    duration?: number;
    /** Thin bar counting down the time left. Defaults to on when there's an action. */
    countdown?: boolean;
    /** Show the ✕. Defaults to true. */
    dismissible?: boolean;
    /** Overrides the Toaster's position for this toast. */
    position?: ToastPosition;
    /** Called once, when the toast starts to close. */
    onDismiss?: (reason: ToastDismissReason) => void;
}
declare function show(message: ReactNode, options?: ToastOptions): string;
type ToastShortcut = (message: ReactNode, options?: Omit<ToastOptions, "tone">) => string;
/**
 * toast — show a notification from anywhere. Returns its id.
 * Needs one `<Toaster />` mounted in the app.
 */
declare const toast: typeof show & {
    info: ToastShortcut;
    success: ToastShortcut;
    warning: ToastShortcut;
    error: ToastShortcut;
    /** Spinner, never times out. Turn it into a result with `toast.update(id, …)`. */
    loading: ToastShortcut;
    /** Change a live toast (message, tone, action…); its timer restarts. */
    update(id: string, patch: ToastOptions & {
        message?: ReactNode;
    }): void;
    /** Close one toast, or every toast when called without an id. */
    dismiss(id?: string): void;
};
interface ToasterProps {
    /** Where toasts stack, from the bottom of the screen. Defaults to "bottom-right". */
    position?: ToastPosition;
    /** Most toasts visible per position; the rest wait their turn. Defaults to 3. */
    max?: number;
    /** Accessible name of the notification region. Defaults to "Notifications". */
    label?: string;
    className?: string;
}
/**
 * Toaster — mount once, near the root. Renders every `toast()` in a fixed,
 * bottom-anchored region (portalled to document.body after hydration).
 * Hover, keyboard focus or a hidden tab pause the timers; Alt+T moves focus
 * to the newest toast.
 */
declare function Toaster({ position, max, label, className }: ToasterProps): react.ReactPortal | null;

type AnchorSide = "top" | "bottom" | "left" | "right";
type AnchorAlign = "start" | "center" | "end";

type TooltipPlacement = AnchorSide;
type TooltipAlign = AnchorAlign;
interface TooltipProps {
    /** The label. Short, plain text; interactive content belongs in a Popover. */
    content: ReactNode;
    /** Optional key hint shown after the label, e.g. "⌘K". */
    shortcut?: ReactNode;
    /** Preferred side; flips when there's no room. Defaults to "top". */
    placement?: TooltipPlacement;
    /** Alignment along that side. Defaults to "center". */
    align?: TooltipAlign;
    /** ms of hover before opening. Defaults to 300. Neighbours open instantly right after one closes. */
    delay?: number;
    /** Controlled open state. */
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** Never show. */
    disabled?: boolean;
    className?: string;
    /** Exactly one element that accepts pointer / focus handlers (Button, a, button, span…). */
    children: ReactElement;
}
/**
 * Tooltip — a short label for the element it wraps, on hover (after `delay`)
 * and keyboard focus. Portalled, flips and shifts to stay on screen, follows
 * the trigger on scroll. role="tooltip" + aria-describedby; Escape closes;
 * the pointer can move onto it. Never shown for touch.
 */
declare function Tooltip({ content, shortcut, placement, align, delay, open: openProp, onOpenChange, disabled, className, children, }: TooltipProps): react.JSX.Element;

type PopoverPlacement = AnchorSide;
type PopoverAlign = AnchorAlign;
/** Passed to `content` / `footer` when they're functions. */
interface PopoverApi {
    /** Close the popover and return focus to the trigger. */
    close: () => void;
}
type Slot = ReactNode | ((api: PopoverApi) => ReactNode);
interface PopoverProps {
    /** The panel body: filters, a small form, settings. A function gets `{ close }`. */
    content: Slot;
    /** Adds a header row with this heading and a ✕, and labels the dialog. */
    title?: ReactNode;
    /** Action row pinned under the body (e.g. Reset + Apply). A function gets `{ close }`. */
    footer?: Slot;
    /** Accessible name when there's no `title`. */
    "aria-label"?: string;
    /** Preferred side; flips when there's no room. Defaults to "bottom". */
    placement?: PopoverPlacement;
    /** Alignment along that side. Defaults to "start". */
    align?: PopoverAlign;
    /** Position against this element instead of the trigger, e.g. a whole field when the trigger is a button inside it. */
    anchor?: RefObject<HTMLElement | null>;
    /** Panel width (px number or any CSS length). Defaults to 20rem. */
    width?: number | string;
    /** Controlled open state. Leave undefined to let the Popover manage it. */
    open?: boolean;
    /** Initial state when uncontrolled. */
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** On phones (≤640px) open as a bottom sheet instead of anchored. Defaults to true. */
    sheet?: boolean;
    className?: string;
    /** The trigger: one element that forwards props (Button, a native button…). */
    children: ReactElement;
}
/**
 * Popover — a click-opened panel anchored to its trigger, for filters, small
 * forms and settings. Portalled, flips and shifts to stay on screen, follows
 * the trigger on scroll. Non-modal: focus moves in on open, Escape / ✕ / an
 * outside click close it, and Tab past either end leaves it (closing it) and
 * carries on through the page. On phones it opens as a bottom sheet.
 */
declare function Popover({ content, title, footer, "aria-label": ariaLabel, placement, align, anchor, width, open: openProp, defaultOpen, onOpenChange, sheet: sheetProp, className, children, }: PopoverProps): react.JSX.Element;

type DrawerSide = "left" | "right" | "top" | "bottom";
type DrawerSize = "sm" | "md" | "lg";
interface DrawerBaseProps {
    open: boolean;
    /** Called by ✕, Escape, a backdrop press or a swipe. Set `open` to false in it. */
    onClose: () => void;
    /** The edge it slides in from. Defaults to "right". */
    side?: DrawerSide;
    /** Width (left / right) or height (top / bottom): sm / md / lg. Defaults to "md". */
    size?: DrawerSize;
    /** Adds a header row with this heading and a ✕, and labels the dialog. */
    title?: ReactNode;
    /** Action row pinned under the body (e.g. Cancel + Save). */
    footer?: ReactNode;
    /**
     * Modal (default): backdrop, focus kept inside, page scroll locked.
     * `false`: slides over the page with no backdrop; the page stays usable.
     */
    modal?: boolean;
    /** Close on a backdrop press (modal only). Defaults to true. */
    closeOnBackdrop?: boolean;
    /** Close on Escape. Defaults to true. */
    closeOnEscape?: boolean;
    /** Swipe toward the edge to close, on touch. Defaults to true. */
    swipe?: boolean;
    children?: ReactNode;
}
type DrawerProps = DrawerBaseProps & Omit<HTMLAttributes<HTMLDivElement>, keyof DrawerBaseProps>;
/**
 * Drawer — a full-height (or full-width) panel that slides in from an edge,
 * for navigation, details, settings and carts. Portalled. Modal by default:
 * backdrop, focus moved in and kept inside, page scroll locked, focus returned
 * to the opener on close. `modal={false}` slides over the page instead.
 * Escape, ✕, a backdrop press and (on touch) a swipe toward the edge close it.
 */
declare function Drawer({ open, onClose, side, size, title, footer, modal, closeOnBackdrop, closeOnEscape, swipe, className, children, ...rest }: DrawerProps): react.ReactPortal | null;

type PaginationVariant = "numbered" | "compact" | "simple";
type PaginationSize = "small" | "medium";
interface PaginationBaseProps {
    /** The current page, 1-based. */
    page: number;
    /** Total pages. Required for "numbered" and "compact"; optional for "simple" (use `hasNext`). */
    pageCount?: number;
    /** Button mode: called with the page to go to. */
    onPageChange?: (page: number) => void;
    /** Link mode: the URL for a page. Every control becomes a link. */
    href?: (page: number) => string;
    /** Link component for link mode, e.g. a router's `Link`. Defaults to `a`. */
    linkAs?: ElementType;
    /** The prop `linkAs` takes the URL in: "href" (default) or "to" for React Router. */
    linkProp?: string;
    /**
     * "numbered" (default): ‹ 1 … 4 5 6 … 20 ›, collapsing to "compact" on narrow screens.
     * "compact": ‹ Page 5 of 20 ›. "simple": just previous / next.
     */
    variant?: PaginationVariant;
    /** Pages shown either side of the current one in "numbered". Defaults to 1. */
    siblings?: number;
    /** Add First / Last controls (« »). */
    showFirstLast?: boolean;
    /** "simple" without `pageCount`: whether there's a next page. */
    hasNext?: boolean;
    /** Previous / next labels. Default "Previous" / "Next". */
    prevLabel?: ReactNode;
    nextLabel?: ReactNode;
    /** Total items: with `pageSize`, shows "Showing 41–50 of 312". */
    total?: number;
    /** Items per page, for the summary and the page-size Select. */
    pageSize?: number;
    /** Offer a "Rows per page" Select with these sizes (needs `onPageSizeChange`). */
    pageSizeOptions?: number[];
    onPageSizeChange?: (size: number) => void;
    size?: PaginationSize;
    /** Names the nav landmark. Defaults to "Pagination". */
    "aria-label"?: string;
}
type PaginationProps = PaginationBaseProps & Omit<HTMLAttributes<HTMLElement>, keyof PaginationBaseProps>;
type Item = number | "start-ellipsis" | "end-ellipsis";
/**
 * Page numbers to show: always the first and last page and `siblings` either
 * side of `page`, with an ellipsis for each gap. The count stays constant
 * (2 × siblings + 5 when it collapses) so the control doesn't change width as
 * you move through pages.
 */
declare function paginationRange(page: number, pageCount: number, siblings?: number): Item[];
/**
 * Pagination — moves through pages of a list or table. Buttons with
 * `onPageChange`, or real links with `href(page)` (and `linkAs` for a router).
 * Numbered, compact or simple; optional First / Last, a "Showing x–y of n"
 * summary and a rows-per-page Select. A `nav` landmark with `aria-current`.
 */
declare function Pagination({ page, pageCount, onPageChange, href, linkAs: LinkAs, linkProp, variant, siblings, showFirstLast, hasNext, prevLabel, nextLabel, total, pageSize, pageSizeOptions, onPageSizeChange, size, "aria-label": ariaLabel, className, ...rest }: PaginationProps): react.JSX.Element;

interface ComboboxOption {
    value: string;
    label: string;
    /** Muted second line, e.g. an email under a name. Also searched. */
    description?: string;
    /** Group heading; options sharing one are listed together under it. */
    group?: string;
    disabled?: boolean;
}
type ComboboxSize = "small" | "medium" | "large";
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
type ComboboxProps = ComboboxBaseProps & (SingleProps | MultipleProps);
/**
 * Combobox — type to filter a long list, pick with arrows + Enter or a click
 * (WAI-ARIA combobox with a listbox popup). Single or `multiple` (tags), local
 * "contains" filtering with the match highlighted or `onSearch` for server
 * results, optional groups, descriptions and "Create". The list is portalled
 * and flips above the field when there's no room; on phones it opens a
 * full-screen picker.
 */
declare function Combobox(props: ComboboxProps): react.JSX.Element;

type CalendarSize = "small" | "medium";
type CalendarMode = "single" | "range";
/** A picked range. `end` is null while only the start has been picked. */
interface DateRange {
    start: string;
    end: string | null;
}
interface CalendarBaseProps {
    /** Earliest pickable date, "YYYY-MM-DD". Also stops paging before its month. */
    min?: string;
    /** Latest pickable date, "YYYY-MM-DD". Also stops paging past its month. */
    max?: string;
    /** Return true to block a date (weekends, booked days…). It stays focusable but can't be picked. */
    isDateDisabled?: (date: string) => boolean;
    /** Controlled visible month, "YYYY-MM" (the first one when `months` is 2). */
    month?: string;
    /** Initial visible month when uncontrolled. Defaults to the selection's month, else today's. */
    defaultMonth?: string;
    onMonthChange?: (month: string) => void;
    /** Months shown side by side. 2 suits ranges. Defaults to 1. */
    months?: 1 | 2;
    /** First column, 0 = Sunday … 6 = Saturday. Defaults to the locale's. */
    weekStartsOn?: number;
    /** BCP 47 locale for month and weekday names. Defaults to the browser's. */
    locale?: string;
    /** Cell size: 32px (small) or 40px (medium). Defaults to "medium". */
    size?: CalendarSize;
    /** Fill the first and last weeks with the neighbouring months' days. Defaults to true with one month, false with two. */
    showOutsideDays?: boolean;
    /** Form field name: posts "YYYY-MM-DD", or "start/end" for a range. */
    name?: string;
    /** Move focus to the active day on mount (set by DatePicker). */
    autoFocus?: boolean;
    /** Add an ISO week-number column (weeks start Monday in ISO, whatever the first column). */
    showWeekNumbers?: boolean;
    /** Extra content under a day's number: a dot, a count, a price. Keep it tiny. */
    renderDay?: (date: string) => ReactNode;
    /** Words added to a day's accessible name ("3 events"), to match what renderDay shows. */
    dayLabel?: (date: string) => string | undefined;
    /** Range: shortest pick, in days counting both ends (2 = at least one night). */
    minDays?: number;
    /** Range: longest pick, in days counting both ends. */
    maxDays?: number;
    /** Range: let a span run across blocked days. Defaults to false: the far end stops at the first blocked day. */
    allowBlockedInRange?: boolean;
    /** Accessible name for the whole calendar. */
    "aria-label"?: string;
    className?: string;
}
interface CalendarSingleProps {
    /** Pick one day (the default). */
    mode?: "single";
    /** Controlled value, "YYYY-MM-DD" or null. */
    value?: string | null;
    defaultValue?: string | null;
    onChange?: (value: string | null) => void;
}
interface CalendarRangeProps {
    /** Pick a start and an end day. */
    mode: "range";
    /** Controlled value: { start, end } (end null mid-pick) or null. */
    value?: DateRange | null;
    defaultValue?: DateRange | null;
    onChange?: (value: DateRange | null) => void;
}
type CalendarProps = CalendarBaseProps & (CalendarSingleProps | CalendarRangeProps);
/**
 * Calendar — a month grid for picking a day or a range, inline on the page
 * or inside DatePicker's popover. Dates are "YYYY-MM-DD" strings (no time,
 * no zone shifts); names and the week start come from Intl. WAI-ARIA grid:
 * one day is tabbable; arrows, Home / End and Page Up / Down move it.
 */
declare function Calendar(props: CalendarProps): react.JSX.Element;

type DatePickerSize = "small" | "medium" | "large";
/** "field": a text input you can type into. "trigger": a compact button that only opens the calendar. */
type DatePickerVariant = "field" | "trigger";
/** A one-click choice beside the calendar: "Today", "Last 7 days"… A function runs at click time. */
interface DatePreset<V = string | DateRange> {
    label: string;
    value: V | (() => V);
}
interface DatePickerBaseProps {
    /** "field" (default): type or pick. "trigger": a compact button showing the date, for filter bars and toolbars. */
    variant?: DatePickerVariant;
    /** Earliest pickable date, "YYYY-MM-DD". */
    min?: string;
    /** Latest pickable date, "YYYY-MM-DD". */
    max?: string;
    /** Return true to block a date. Blocked dates can't be clicked or typed. */
    isDateDisabled?: (date: string) => boolean;
    /** Months in the popover. Defaults to 1; 2 suits ranges. Phones always show 1. */
    months?: 1 | 2;
    /** First weekday column, 0 = Sunday … 6 = Saturday. Defaults to the locale's. */
    weekStartsOn?: number;
    /** BCP 47 locale for display, typing and names. Defaults to the browser's. */
    locale?: string;
    /** How the date is shown (Intl options). Field: { dateStyle: "medium" } ("Dec 21, 2026"). Trigger: "Dec 21", with the year only when it isn't this year. */
    format?: Intl.DateTimeFormatOptions;
    /** Trigger, single day: say "Today" / "Tomorrow" / "Yesterday" instead of the date. Defaults to true. */
    relative?: boolean;
    /** Height 40 / 52 / 64px, matching Input. Defaults to "medium". */
    size?: DatePickerSize;
    /** Empty text. The trigger defaults to "Pick a date" / "Pick dates". */
    placeholder?: string;
    /** Show ✕ in the field and Clear in the calendar's footer. Defaults to true. */
    clearable?: boolean;
    /** Single day: a Today button in the calendar's footer. Defaults to true. */
    showToday?: boolean;
    /** Which end of the field / trigger the calendar lines up with. Field defaults to "end", trigger to "start". */
    align?: "start" | "end";
    /** A typed date with no year: this year ("current", default) or the next time it comes round ("upcoming"). */
    typedYear?: "current" | "upcoming";
    /** Passed to the Calendar: ISO week numbers. */
    showWeekNumbers?: boolean;
    /** Passed to the Calendar: tiny content under each day number. */
    renderDay?: (date: string) => ReactNode;
    /** Passed to the Calendar: words added to a day's accessible name. */
    dayLabel?: (date: string) => string | undefined;
    invalid?: boolean;
    disabled?: boolean;
    /** Form field name: posts "YYYY-MM-DD", or "start/end" for a range. */
    name?: string;
    id?: string;
    "aria-label"?: string;
    "aria-labelledby"?: string;
    "aria-describedby"?: string;
    className?: string;
}
interface DatePickerSingleProps {
    /** Pick one day (the default). */
    mode?: "single";
    value?: string | null;
    defaultValue?: string | null;
    onChange?: (value: string | null) => void;
    /** One-click choices beside the calendar. */
    presets?: DatePreset<string>[];
}
interface DatePickerRangeProps {
    /** Pick a start and an end day. onChange fires once both are picked. */
    mode: "range";
    value?: DateRange | null;
    defaultValue?: DateRange | null;
    onChange?: (value: DateRange | null) => void;
    /** One-click ranges beside the calendar ("Last 7 days"). */
    presets?: DatePreset<DateRange>[];
    /** Shortest range in days, counting both ends. */
    minDays?: number;
    /** Longest range in days, counting both ends. */
    maxDays?: number;
    /** Let a range run across blocked days. Defaults to false. */
    allowBlockedInRange?: boolean;
}
type DatePickerProps = DatePickerBaseProps & (DatePickerSingleProps | DatePickerRangeProps);
/**
 * DatePicker — a date field: type a date or open a Calendar in a Popover.
 * One day or a range. Values are "YYYY-MM-DD" strings; the field shows them
 * with Intl in the user's locale and reads typed dates the same way. The
 * "trigger" variant is a compact button that only opens the calendar.
 */
declare function DatePicker(props: DatePickerProps): react.JSX.Element;

interface MonthPickerProps {
    /** Controlled value, "YYYY-MM" or null. */
    value?: string | null;
    defaultValue?: string | null;
    onChange?: (value: string | null) => void;
    /** Earliest / latest pickable month, "YYYY-MM". */
    min?: string;
    max?: string;
    /** BCP 47 locale for month names. Defaults to the browser's. */
    locale?: string;
    /** How the month is shown. Defaults to { month: "short", year: "numeric" }: "Dec 2026". */
    format?: Intl.DateTimeFormatOptions;
    /** Height 40 / 52 / 64px, matching Input and DatePicker. Defaults to "medium". */
    size?: "small" | "medium" | "large";
    /** Empty text. Defaults to "Pick a month". */
    placeholder?: string;
    /** Clear and This month in the panel's footer. Defaults to true. */
    clearable?: boolean;
    /** Which end of the button the panel lines up with. Defaults to "start". */
    align?: "start" | "end";
    invalid?: boolean;
    disabled?: boolean;
    /** Form field name: posts "YYYY-MM". */
    name?: string;
    id?: string;
    "aria-label"?: string;
    "aria-labelledby"?: string;
    "aria-describedby"?: string;
    className?: string;
}
/**
 * MonthPicker — a compact button that opens a 3 × 4 grid of months (and,
 * from the title, of years): billing periods, reports, card expiry. Values
 * are "YYYY-MM" strings. It looks and behaves like DatePicker's trigger.
 */
declare function MonthPicker({ value: valueProp, defaultValue, onChange, min, max, locale, format, size, placeholder, clearable, align, invalid, disabled, name, id, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, "aria-describedby": ariaDescribedBy, className, }: MonthPickerProps): react.JSX.Element;

declare function addDays(iso: string, days: number): string;
/** Same day `months` later, clamped to the end of a shorter month (Jan 31 + 1 → Feb 28). */
declare function addMonths(iso: string, months: number): string;
/** Today in the user's own time zone. */
declare function today(): string;
/**
 * The date helpers the kit uses, for building presets and limits with the
 * same "YYYY-MM-DD" strings: `dates.addDays(dates.today(), -6)`.
 */
declare const dates: {
    today: typeof today;
    addDays: typeof addDays;
    addMonths: typeof addMonths;
    startOfMonth: (iso: string) => string;
    endOfMonth: (iso: string) => string;
    daysBetween: (a: string, b: string) => number;
    isValid: (value: string | null | undefined) => boolean;
};

/**
 * React wrapper for `revealOnScroll`: watches `data-enter="view"` elements
 * under `ref` (or the whole document) after mount. Pass `deps` that change
 * when new items render (e.g. a list's length) to watch those too.
 */
declare function useRevealOnScroll(ref?: RefObject<HTMLElement | null>, options?: RevealOptions, deps?: DependencyList): void;

type TimePickerSize = "small" | "medium" | "large";
type TimePickerVariant = "field" | "trigger";
/** "list": rows every `step` minutes. "clock": an analog clock face in a popover. */
type TimePickerPicker = "list" | "clock";
/** A picked span of time. `end` is null until it's set. */
interface TimeRange {
    start: string;
    end: string | null;
}
interface TimePickerBaseProps {
    /** "field" (default): type or pick from a list. "trigger": a compact button that opens the list. */
    variant?: TimePickerVariant;
    /** What opens to pick: a list of times ("list", default) or a clock face ("clock"). */
    picker?: TimePickerPicker;
    /** Earliest time in the list and allowed when typed, "HH:mm". Defaults to "00:00". */
    min?: string;
    /** Latest time, "HH:mm". Defaults to "23:59". */
    max?: string;
    /** Minutes between rows in the list. Typing can still land between them. Defaults to 30. */
    step?: number;
    /** Return true to block a time (lunch, booked slots). Blocked rows show but can't be picked or typed. */
    isTimeDisabled?: (time: string) => boolean;
    /** 12-hour (2:30 PM) or 24-hour (14:30). Defaults to the locale's. */
    hour12?: boolean;
    /** BCP 47 locale for display and AM / PM words. Defaults to the browser's. */
    locale?: string;
    /** Height 40 / 52 / 64px, matching Input. Defaults to "medium". */
    size?: TimePickerSize;
    /** Empty text. The trigger defaults to "Pick a time" / "Pick times". */
    placeholder?: string;
    /** Show ✕ (field) or a Clear row (trigger) when there's a value. Defaults to true. */
    clearable?: boolean;
    /** Which end of the field the list lines up with. Defaults to "start". */
    align?: "start" | "end";
    invalid?: boolean;
    disabled?: boolean;
    /** Form field name: posts "HH:mm", or "start/end" for a range. */
    name?: string;
    id?: string;
    "aria-label"?: string;
    "aria-labelledby"?: string;
    "aria-describedby"?: string;
    className?: string;
}
interface TimePickerSingleProps {
    mode?: "single";
    value?: string | null;
    defaultValue?: string | null;
    onChange?: (value: string | null) => void;
}
interface TimePickerRangeProps {
    /** A start and an end on the same day. The end list shows durations. */
    mode: "range";
    value?: TimeRange | null;
    defaultValue?: TimeRange | null;
    onChange?: (value: TimeRange | null) => void;
    /** End rows show "(30 min)" after the time. Defaults to true. */
    showDuration?: boolean;
}
type TimePickerProps = TimePickerBaseProps & (TimePickerSingleProps | TimePickerRangeProps);
/**
 * TimePicker — a time field: type a time ("2:30 pm", "1430") or pick from a
 * list every `step` minutes. One time or a start–end range on the same day,
 * where the end list shows durations and moving the start keeps the length.
 * Values are "HH:mm" (24-hour); the field shows them in the user's locale.
 */
declare function TimePicker(props: TimePickerProps): react.JSX.Element;

interface BreadcrumbItem {
    label: ReactNode;
    /** Link target. Leave it off for a level with no page of its own. */
    href?: string;
}
type BreadcrumbsSize = "small" | "medium";
interface BreadcrumbsBaseProps {
    /** The trail, root first; the last item is the current page. */
    items: BreadcrumbItem[];
    /** Past this many items the middle collapses into a "…" menu. Defaults to 4. */
    maxItems?: number;
    /** Link component, e.g. a router's `Link`. Defaults to `a`. */
    linkAs?: ElementType;
    /** The prop `linkAs` takes the URL in: "href" (default) or "to" for React Router. */
    linkProp?: string;
    /** On phones (≤640px) show only a "‹ Parent" back link. Defaults to true. */
    backOnMobile?: boolean;
    size?: BreadcrumbsSize;
    /** Names the nav landmark. Defaults to "Breadcrumb". */
    "aria-label"?: string;
}
type BreadcrumbsProps = BreadcrumbsBaseProps & Omit<HTMLAttributes<HTMLElement>, keyof BreadcrumbsBaseProps>;
/**
 * Breadcrumbs — where the current page sits: Home › Components › Combobox.
 * A `nav` with an ordered list; the last item is the current page
 * (`aria-current="page"`). Long trails collapse the middle into a "…" menu of
 * links; on phones only a "‹ Parent" back link shows. Works with router links
 * via `linkAs` + `linkProp`.
 */
declare function Breadcrumbs({ items, maxItems, linkAs: LinkAs, linkProp, backOnMobile, size, "aria-label": ariaLabel, className, ...rest }: BreadcrumbsProps): react.JSX.Element | null;

type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";
type AvatarShape = "circle" | "square";
type AvatarStatus = "online" | "away" | "busy" | "offline";
interface AvatarBaseProps {
    /** Person or org name: the accessible name, the initials and the fallback colour. */
    name: string;
    /** Image URL. Falls back to initials when missing or when it fails to load. */
    src?: string;
    /** xs / sm / md / lg / xl = 20 / 24 / 32 / 40 / 56px. Defaults to "md". */
    size?: AvatarSize;
    /** "circle" (people, default) or "square" (orgs, apps). */
    shape?: AvatarShape;
    /** Presence dot in the corner. */
    status?: AvatarStatus;
    /** Show the name in a Tooltip on hover. */
    tooltip?: boolean;
}
type AvatarProps = AvatarBaseProps & Omit<HTMLAttributes<HTMLSpanElement>, keyof AvatarBaseProps>;
/** First letter of the first and last word ("Ada Lovelace" → "AL"); one word → one letter. */
declare function avatarInitials(name: string): string;
/**
 * Avatar — a person's or org's picture. Falls back to initials on a colour
 * picked from the name (stable per name, theme-safe) when there's no image or
 * it fails to load. Circle or square, five sizes, optional presence dot and
 * name tooltip. `role="img"` named by `name` (plus the status).
 */
declare function Avatar({ name, src, size, shape, status, tooltip, className, ...rest }: AvatarProps): react.JSX.Element;
interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
    /** Show at most this many avatars; the rest become "+N". Defaults to 4. */
    max?: number;
    /** Size for every avatar in the group (overrides theirs). */
    size?: AvatarSize;
    /** Avatars. */
    children: ReactNode;
}
/**
 * AvatarGroup — an overlapping stack of Avatars with a "+N" for the rest.
 * The "+N" lists the hidden names in a Tooltip.
 */
declare function AvatarGroup({ max, size, className, children, ...rest }: AvatarGroupProps): react.JSX.Element;

export { Alert, type AlertProps, type AlertTone, AndurilIcon, AppBar, type AppBarLink, type AppBarProps, type ApplyThemeOptions, ArrowIcon, AstroIcon, Avatar, AvatarGroup, type AvatarGroupProps, type AvatarProps, type AvatarShape, type AvatarSize, type AvatarStatus, Background, type BackgroundIntensity, type BackgroundPattern, type BackgroundProps, BlueskyIcon, type BreadcrumbItem, Breadcrumbs, type BreadcrumbsProps, type BreadcrumbsSize, Button, type ButtonProps, type ButtonSize, type ButtonVariant, Calendar, CalendarIcon, type CalendarMode, type CalendarProps, type CalendarSize, Card, type CardProps, type CardVariant, CheckIcon, Checkbox, type CheckboxProps, type CheckboxSize, ChevronIcon, ClockIcon, CloseIcon, CodeBlock, type CodeBlockProps, Combobox, type ComboboxOption, type ComboboxProps, type ComboboxSize, Container, type ContainerElement, type ContainerProps, type ContainerSize, ContentLayout, type ContentLayoutProps, CopyButton, type CopyButtonProps, CopyField, type CopyFieldProps, CopyIcon, DEFAULT_THEME, DataTable, type DataTableColumn, type DataTableProps, DatePicker, type DatePickerProps, type DatePickerSize, type DatePickerVariant, type DatePreset, type DateRange, DiscordIcon, Drawer, type DrawerProps, type DrawerSide, type DrawerSize, Dropdown, type DropdownAlign, type DropdownItem, type DropdownProps, Figure, type FigureFrame, type FigureProps, type FigureSize, FormGroup, type FormGroupProps, GarminIcon, GithubIcon, GlitchStrength, GlobeIcon, Grid, type GridCols, type GridElement, type GridGap, type GridProps, type IconProps, Input, type InputProps, type InputSize, Label, type LabelProps, Lightbox, type LightboxProps, List, type ListProps, ListRow, type ListRowProps, type ListRowVariant, LockIcon, MANHART_THEMES, MANHART_THEME_ICONS, MarlinIcon, MaskedIcon, type MaskedIconProps, Media, type MediaFit, type MediaProps, MenuIcon, MetalIcon, Modal, type ModalProps, type ModalSize, MonthPicker, type MonthPickerProps, MoonIcon, type MotionDuration, type MotionEase, NodeIcon, NvgIcon, OrangeIcon, Pagination, type PaginationProps, type PaginationSize, type PaginationVariant, Pill, type PillProps, type PillSize, type PillTone, type PillVariant, Popover, type PopoverAlign, type PopoverApi, type PopoverPlacement, type PopoverProps, Progress, type ProgressProps, Prose, type ProseMarker, type ProseProps, type ProseWidth, Radio, RadioGroup, type RadioGroupProps, type RadioProps, type RadioSize, ReactIcon, RevealOptions, SassIcon, SearchBar, type SearchBarProps, type SearchBarSize, SearchIcon, Section, type SectionElement, type SectionProps, type SectionSpacing, type SectionTone, SegmentedControl, type SegmentedControlProps, type SegmentedControlSize, type SegmentedOption, Select, type SelectOption, type SelectProps, type SelectSize, SentryIcon, Sidebar, SidebarGroup, SidebarItem, type SidebarItemProps, Skeleton, type SkeletonProps, Slider, type SliderProps, type SliderSize, Split, type SplitAlign, type SplitGap, type SplitProps, type SplitStackAt, type Suggestion, SuggestionItem, type SuggestionItemProps, SuggestionMenu, type SuggestionMenuProps, SunIcon, SupabaseIcon, SwiftIcon, Switch, type SwitchProps, type SwitchSize, THEME_STORAGE_KEY, type TabItem, Table, TableBody, TableCell, type TableCellAlign, type TableCellProps, type TableCellTone, TableHead, TableHeaderCell, type TableHeaderCellProps, TableOfContents, type TableOfContentsProps, type TableProps, TableRow, type TableRowProps, type TableSize, type TableSort, type TableSortDirection, Tabs, type TabsOrientation, type TabsProps, TextLink, type TextLinkArrowDirection, type TextLinkProps, type TextLinkSize, Textarea, type TextareaProps, type TextareaSize, type ThemeOption, ThemeToggle, type ThemeToggleProps, TimePicker, type TimePickerPicker, type TimePickerProps, type TimePickerSize, type TimePickerVariant, type TimeRange, Timeline, TimelineItem, type TimelineItemProps, type TimelineProps, type TimelineVariant, type TimelineWeight, type ToastAction, type ToastDismissReason, type ToastLink, type ToastOptions, type ToastPosition, type ToastTone, Toaster, type ToasterProps, type TocItem, Tooltip, type TooltipAlign, type TooltipPlacement, type TooltipProps, TypeScriptIcon, Typewriter, type TypewriterProps, XIcon, applyTheme, avatarInitials, dates, getStoredTheme, motionTokens, paginationRange, prismCodeTheme, sampleSuggestions, toast, useRevealOnScroll, useSuggestionNav, useTypewriter };
