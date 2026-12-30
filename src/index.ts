// manhart-ui — React component entry.
// Tokens ship separately as CSS: import "manhart-ui/tokens.css".
// Component styles: import "manhart-ui/components.css".

export { Button } from "./components/Button/Button";
export type {
  ButtonProps,
  ButtonVariant,
  ButtonSize,
} from "./components/Button/Button";

export { Pill } from "./components/Pill/Pill";
export type {
  PillProps,
  PillVariant,
  PillSize,
  PillTone,
} from "./components/Pill/Pill";

export { Card } from "./components/Card/Card";
export type { CardProps, CardVariant } from "./components/Card/Card";

export { Background } from "./components/Background/Background";
export type {
  BackgroundProps,
  BackgroundPattern,
  BackgroundIntensity,
} from "./components/Background/Background";

export { Input } from "./components/Input/Input";
export type { InputProps, InputSize } from "./components/Input/Input";
export { Textarea } from "./components/Textarea/Textarea";
export type { TextareaProps, TextareaSize } from "./components/Textarea/Textarea";
export { Label } from "./components/Label/Label";
export type { LabelProps } from "./components/Label/Label";
export { FormGroup } from "./components/FormGroup/FormGroup";
export type { FormGroupProps } from "./components/FormGroup/FormGroup";

export { ThemeToggle } from "./components/ThemeToggle/ThemeToggle";
export type { ThemeToggleProps } from "./components/ThemeToggle/ThemeToggle";
export {
  MANHART_THEMES,
  DEFAULT_THEME,
  THEME_STORAGE_KEY,
  applyTheme,
  getStoredTheme,
} from "./components/ThemeToggle/theme";
export type { ThemeOption, ApplyThemeOptions } from "./components/ThemeToggle/theme";
export { MANHART_THEME_ICONS } from "./components/ThemeToggle/theme-icons";

export { Modal } from "./components/Modal/Modal";
export type { ModalProps, ModalSize } from "./components/Modal/Modal";

export { Dropdown } from "./components/Dropdown/Dropdown";
export type {
  DropdownProps,
  DropdownItem,
  DropdownAlign,
} from "./components/Dropdown/Dropdown";

export { Select } from "./components/Select/Select";
export type { SelectProps, SelectOption, SelectSize } from "./components/Select/Select";

export { Tabs } from "./components/Tabs/Tabs";
export type { TabsProps, TabItem, TabsOrientation } from "./components/Tabs/Tabs";

export { TextLink } from "./components/TextLink/TextLink";
export type {
  TextLinkProps,
  TextLinkArrowDirection,
  TextLinkSize,
} from "./components/TextLink/TextLink";

export { Progress } from "./components/Progress/Progress";
export type { ProgressProps } from "./components/Progress/Progress";

export { AppBar } from "./components/AppBar/AppBar";
export type { AppBarProps, AppBarLink } from "./components/AppBar/AppBar";

export { TableOfContents } from "./components/TableOfContents/TableOfContents";
export type {
  TableOfContentsProps,
  TocItem,
} from "./components/TableOfContents/TableOfContents";

export { Section } from "./components/Section/Section";
export type { SectionProps, SectionTone, SectionSpacing, SectionElement } from "./components/Section/Section";

export { Container } from "./components/Container/Container";
export type { ContainerProps, ContainerSize, ContainerElement } from "./components/Container/Container";

export { Split } from "./components/Split/Split";
export type { SplitProps, SplitGap, SplitAlign, SplitStackAt } from "./components/Split/Split";

export { Grid } from "./components/Grid/Grid";
export type { GridProps, GridCols, GridGap, GridElement } from "./components/Grid/Grid";

export { ContentLayout } from "./components/ContentLayout/ContentLayout";
export type {
  ContentLayoutProps,
  ProseWidth,
} from "./components/ContentLayout/ContentLayout";

export {
  Sidebar,
  SidebarGroup,
  SidebarItem,
} from "./components/Sidebar/Sidebar";
export type { SidebarItemProps } from "./components/Sidebar/Sidebar";

export { Typewriter, useTypewriter } from "./components/Typewriter/Typewriter";
export type { TypewriterProps } from "./components/Typewriter/Typewriter";
export { CodeBlock, prismCodeTheme } from "./components/CodeBlock/CodeBlock";
export type { CodeBlockProps } from "./components/CodeBlock/CodeBlock";
export { Skeleton } from "./components/Skeleton/Skeleton";
export type { SkeletonProps } from "./components/Skeleton/Skeleton";

export { Media } from "./components/Media/Media";
export type { MediaProps, MediaFit } from "./components/Media/Media";

export { Lightbox } from "./components/Lightbox/Lightbox";
export type { LightboxProps } from "./components/Lightbox/Lightbox";

export { Figure } from "./components/Figure/Figure";
export type { FigureProps, FigureSize, FigureFrame } from "./components/Figure/Figure";

export {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableHeaderCell,
  TableCell,
  DataTable,
} from "./components/Table/Table";
export type {
  TableProps,
  TableSize,
  TableCellAlign,
  TableCellTone,
  TableRowProps,
  TableHeaderCellProps,
  TableCellProps,
  DataTableColumn,
  DataTableProps,
  TableSort,
  TableSortDirection,
} from "./components/Table/Table";

export { Prose } from "./components/Prose/Prose";
export type { ProseProps, ProseMarker } from "./components/Prose/Prose";

export { motionTokens } from "./motion";
export type { MotionDuration, MotionEase } from "./motion";

export { Slider } from "./components/Slider/Slider";
export type { SliderProps, SliderSize } from "./components/Slider/Slider";

export { Alert } from "./components/Alert/Alert";
export type { AlertProps, AlertTone } from "./components/Alert/Alert";

export { Checkbox } from "./components/Checkbox/Checkbox";
export type { CheckboxProps, CheckboxSize } from "./components/Checkbox/Checkbox";

export { Radio, RadioGroup } from "./components/Radio/Radio";
export type { RadioProps, RadioGroupProps, RadioSize } from "./components/Radio/Radio";

export { Switch } from "./components/Switch/Switch";
export type { SwitchProps, SwitchSize } from "./components/Switch/Switch";

export { CopyField, CopyButton } from "./components/CopyField/CopyField";
export type {
  CopyFieldProps,
  CopyButtonProps,
} from "./components/CopyField/CopyField";

export { MaskedIcon } from "./components/MaskedIcon/MaskedIcon";
export type { MaskedIconProps } from "./components/MaskedIcon/MaskedIcon";

export * from "./components/icons";

export { SearchBar } from "./components/SearchBar/SearchBar";
export type { SearchBarProps, SearchBarSize } from "./components/SearchBar/SearchBar";
export { SuggestionMenu, useSuggestionNav } from "./components/SearchBar/SuggestionMenu";
export type { SuggestionMenuProps } from "./components/SearchBar/SuggestionMenu";
export { SuggestionItem } from "./components/SearchBar/SuggestionItem";
export type { SuggestionItemProps } from "./components/SearchBar/SuggestionItem";
export type { Suggestion } from "./components/SearchBar/types";
export { sampleSuggestions } from "./components/SearchBar/sample-data";

export { List, ListRow } from "./components/List/List";
export type { ListProps, ListRowProps, ListRowVariant } from "./components/List/List";

export { SegmentedControl } from "./components/SegmentedControl/SegmentedControl";
export type {
  SegmentedControlProps,
  SegmentedControlSize,
  SegmentedOption,
} from "./components/SegmentedControl/SegmentedControl";

export { Timeline, TimelineItem } from "./components/Timeline/Timeline";
export type {
  TimelineProps,
  TimelineItemProps,
  TimelineVariant,
  TimelineWeight,
} from "./components/Timeline/Timeline";

export { Toaster, toast } from "./components/Toast/Toast";
export type {
  ToasterProps,
  ToastOptions,
  ToastTone,
  ToastPosition,
  ToastAction,
  ToastLink,
  ToastDismissReason,
} from "./components/Toast/Toast";

export { Tooltip } from "./components/Tooltip/Tooltip";
export type { TooltipProps, TooltipPlacement, TooltipAlign } from "./components/Tooltip/Tooltip";

export { Popover } from "./components/Popover/Popover";
export type { PopoverProps, PopoverPlacement, PopoverAlign, PopoverApi } from "./components/Popover/Popover";

export { Drawer } from "./components/Drawer/Drawer";
export type { DrawerProps, DrawerSide, DrawerSize } from "./components/Drawer/Drawer";

export { Pagination, paginationRange } from "./components/Pagination/Pagination";
export type { PaginationProps, PaginationVariant, PaginationSize } from "./components/Pagination/Pagination";

export { Combobox } from "./components/Combobox/Combobox";
export type { ComboboxProps, ComboboxOption, ComboboxSize } from "./components/Combobox/Combobox";

export { Calendar } from "./components/Calendar/Calendar";
export type { CalendarProps, CalendarSize, CalendarMode, DateRange } from "./components/Calendar/Calendar";

export { DatePicker } from "./components/DatePicker/DatePicker";
export type { DatePickerProps, DatePickerSize, DatePickerVariant, DatePreset } from "./components/DatePicker/DatePicker";

export { MonthPicker } from "./components/MonthPicker/MonthPicker";
export type { MonthPickerProps } from "./components/MonthPicker/MonthPicker";

export { dates } from "./lib/date";
export { glitch, glitchPage } from "./glitch";
export type { GlitchLevel, GlitchOptions, GlitchPageOptions, GlitchStrength } from "./glitch";
export { revealOnScroll } from "./reveal";
export type { RevealOptions } from "./reveal";
export { useRevealOnScroll } from "./useRevealOnScroll";

export { TimePicker } from "./components/TimePicker/TimePicker";
export type { TimePickerProps, TimePickerSize, TimePickerVariant, TimePickerPicker, TimeRange } from "./components/TimePicker/TimePicker";

export { Breadcrumbs } from "./components/Breadcrumbs/Breadcrumbs";
export type { BreadcrumbsProps, BreadcrumbItem, BreadcrumbsSize } from "./components/Breadcrumbs/Breadcrumbs";

export { Avatar, AvatarGroup, avatarInitials } from "./components/Avatar/Avatar";
export type { AvatarProps, AvatarGroupProps, AvatarSize, AvatarShape, AvatarStatus } from "./components/Avatar/Avatar";
