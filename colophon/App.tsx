import { createElement, useState } from "react";
import {
  // components
  AppBar,
  Badge,
  Button,
  Card,
  Dropdown,
  FormGroup,
  Input,
  Label,
  Modal,
  Progress,
  Select,
  Tabs,
  Textarea,
  TextLink,
  ThemeToggle,
  // icons
  ArrowIcon,
  AstroIcon,
  BlueskyIcon,
  CheckIcon,
  ChevronIcon,
  CloseIcon,
  DiscordIcon,
  GithubIcon,
  GlobeIcon,
  LockIcon,
  MenuIcon,
  NodeIcon,
  ReactIcon,
  SassIcon,
  SupabaseIcon,
  SwiftIcon,
  TypeScriptIcon,
  XIcon,
} from "manhart-ui";

const COLOR_GROUPS: { title: string; tokens: string[] }[] = [
  {
    title: "Surfaces",
    tokens: [
      "--surface000",
      "--surface100",
      "--surface200",
      "--surface300",
      "--surface400",
      "--surface500",
    ],
  },
  { title: "Text", tokens: ["--text-primary", "--text-secondary", "--text-tertiary", "--inverse"] },
  { title: "Lines & links", tokens: ["--divider", "--link", "--link-hover"] },
  { title: "Card", tokens: ["--card-bg", "--card-bg-hover", "--card-border-hover"] },
  { title: "Accent", tokens: ["--red100", "--red200", "--red300"] },
];

const TYPE_TOKENS: { tag: string; sizeVar: string; label: string }[] = [
  { tag: "h1", sizeVar: "--h1-size", label: "Heading 1" },
  { tag: "h2", sizeVar: "--h2-size", label: "Heading 2" },
  { tag: "h3", sizeVar: "--h3-size", label: "Heading 3" },
  { tag: "h4", sizeVar: "--h4-size", label: "Heading 4" },
  { tag: "h5", sizeVar: "--h5-size", label: "Heading 5" },
  { tag: "h6", sizeVar: "--h6-size", label: "Heading 6" },
  { tag: "p", sizeVar: "--p-size", label: "Body" },
];

const SPACERS = [
  "--space-1",
  "--space-2",
  "--space-3",
  "--space-4",
  "--space-5",
  "--space-6",
  "--space-7",
  "--space-8",
  "--space-10",
  "--space-12",
];

const ICONS: [string, typeof ArrowIcon][] = [
  ["ArrowIcon", ArrowIcon],
  ["ChevronIcon", ChevronIcon],
  ["MenuIcon", MenuIcon],
  ["CloseIcon", CloseIcon],
  ["CheckIcon", CheckIcon],
  ["LockIcon", LockIcon],
  ["GithubIcon", GithubIcon],
  ["GlobeIcon", GlobeIcon],
  ["BlueskyIcon", BlueskyIcon],
  ["DiscordIcon", DiscordIcon],
  ["XIcon", XIcon],
  ["ReactIcon", ReactIcon],
  ["TypeScriptIcon", TypeScriptIcon],
  ["SupabaseIcon", SupabaseIcon],
  ["AstroIcon", AstroIcon],
  ["SassIcon", SassIcon],
  ["NodeIcon", NodeIcon],
  ["SwiftIcon", SwiftIcon],
];

export function App() {
  // Bumped on every theme switch so the resolved-value readouts stay truthful.
  const [themeVersion, setThemeVersion] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [tab, setTab] = useState("overview");
  const [fruit, setFruit] = useState("apple");
  const [sort, setSort] = useState("recent");

  // Reads a CSS custom property off <html>. Depends on themeVersion so it
  // re-runs after a theme swap.
  void themeVersion;
  const resolve = (name: string) =>
    getComputedStyle(document.documentElement).getPropertyValue(name).trim();

  return (
    <div className="col">
      <header className="col__top">
        <div>
          <p className="col__eyebrow">Colophon</p>
          <h1 className="col__title">manhart-ui</h1>
        </div>
        <ThemeToggle onThemeChange={() => setThemeVersion((v) => v + 1)} />
      </header>

      <p className="col__lede">
        The live design system — tokens, icons, and components — rendered
        straight from the library source. Switch the theme up top; every value
        below re-reads from CSS, so this sheet always tells the truth.
      </p>

      {/* COLOR */}
      <h2 className="col__heading">Color</h2>
      {COLOR_GROUPS.map((group) => (
        <div key={group.title} className="col__group">
          <p className="col__label">{group.title}</p>
          <div className="swatch-grid">
            {group.tokens.map((name) => (
              <div key={name} className="swatch">
                <div className="swatch__chip" style={{ background: `var(${name})` }} />
                <code className="swatch__name">{name}</code>
                <span className="swatch__value">{resolve(name) || "—"}</span>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* TYPE */}
      <h2 className="col__heading">Type</h2>
      <div className="type-list">
        {TYPE_TOKENS.map(({ tag, sizeVar, label }) => (
          <div key={tag} className="type-row">
            {createElement(tag, { className: "type-row__sample" }, label)}
            <span className="type-row__meta">
              <code>{sizeVar}</code> · {resolve(sizeVar) || "—"}
            </span>
          </div>
        ))}
      </div>

      {/* SPACING */}
      <h2 className="col__heading">Spacing</h2>
      <div className="spacer-list">
        {SPACERS.map((name) => (
          <div key={name} className="spacer-row">
            <span className="spacer-row__bar" style={{ width: `var(${name})` }} />
            <code className="spacer-row__name">{name}</code>
            <span className="spacer-row__value">{resolve(name) || "—"}</span>
          </div>
        ))}
      </div>

      {/* ICONS */}
      <h2 className="col__heading">Icons</h2>
      <p className="col__label">currentColor · theme-driven</p>
      <div className="icon-grid">
        {ICONS.map(([name, Icon]) => (
          <div key={name} className="icon-cell">
            <Icon size={28} />
            <code className="icon-cell__name">{name}</code>
          </div>
        ))}
      </div>

      {/* COMPONENTS */}
      <h2 className="col__heading">Components</h2>

      <p className="col__label">Button</p>
      <div className="demo">
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="tertiary">Tertiary</Button>
        <Button variant="primary" size="small">Small</Button>
        <Button variant="primary" size="large">Large</Button>
        <Button variant="primary" loading>Loading</Button>
        <Button variant="primary" disabled>Disabled</Button>
      </div>

      <p className="col__label">Badge</p>
      <div className="demo">
        <Badge interactive={false}>Default</Badge>
        <Badge variant="primary" interactive={false}>Primary</Badge>
        <Badge variant="secondary" interactive={false}>Secondary</Badge>
        <Badge variant="tertiary" interactive={false}>Tertiary</Badge>
        <Badge selected interactive={false}>Selected</Badge>
        <Badge label="Posts" value={23} interactive={false} />
        <Badge variant="tertiary">Hoverable</Badge>
      </div>

      <p className="col__label">Card</p>
      <div className="demo demo--block">
        <Card>
          <strong>Default surface</strong>
          <p className="demo__muted">A plain token-driven container.</p>
        </Card>
        <Card variant="interactive" href="#card">
          <strong>Interactive card →</strong>
          <p className="demo__muted">Renders as a link with hover elevation.</p>
        </Card>
      </div>

      <p className="col__label">Form</p>
      <div className="demo demo--block demo--narrow">
        <FormGroup>
          <Label htmlFor="col-name">Name</Label>
          <Input id="col-name" placeholder="Ada Lovelace" />
        </FormGroup>
        <FormGroup>
          <Label htmlFor="col-fruit">Fruit</Label>
          <Select
            id="col-fruit"
            value={fruit}
            onChange={(event) => setFruit(event.target.value)}
            options={[
              { value: "apple", label: "Apple" },
              { value: "orange", label: "Orange" },
              { value: "pear", label: "Pear" },
            ]}
          />
        </FormGroup>
        <FormGroup>
          <Label htmlFor="col-msg">Message</Label>
          <Textarea id="col-msg" rows={3} placeholder="Say hello…" />
        </FormGroup>
      </div>

      <p className="col__label">Tabs</p>
      <div className="demo demo--block">
        <Tabs
          value={tab}
          onChange={setTab}
          tabs={[
            { value: "overview", label: "Overview" },
            { value: "activity", label: "Activity" },
            { value: "settings", label: "Settings" },
          ]}
        />
        <p className="demo__muted">Active tab: {tab}</p>
      </div>

      <p className="col__label">Dropdown</p>
      <div className="demo">
        <Dropdown
          label="Sort"
          value={sort}
          onSelect={setSort}
          items={[
            { value: "recent", label: "Most recent" },
            { value: "oldest", label: "Oldest" },
            { value: "az", label: "A–Z" },
          ]}
        />
      </div>

      <p className="col__label">Progress</p>
      <div className="demo demo--block demo--narrow">
        <Progress value={64} label="Coverage" />
      </div>

      <p className="col__label">TextLink</p>
      <div className="demo">
        <TextLink href="https://manhart.io" target="_blank" rel="noreferrer" arrow>
          Visit manhart.io
        </TextLink>
        <TextLink href="#top" arrow arrowDirection="up-right">
          Back to top
        </TextLink>
      </div>

      <p className="col__label">Modal</p>
      <div className="demo">
        <Button variant="secondary" onClick={() => setModalOpen(true)}>
          Open modal
        </Button>
        <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Example modal">
          <p>
            A token-driven dialog, portalled to <code>document.body</code>. Close
            it with Escape, a backdrop click, or the ✕.
          </p>
        </Modal>
      </div>

      <p className="col__label">AppBar</p>
      <div className="appbar-demo">
        <AppBar
          brand={<strong>manhart</strong>}
          links={[
            { label: "Work", href: "#", active: true },
            { label: "Colophon", href: "#" },
            { label: "About", href: "#" },
          ]}
          actions={<Badge interactive={false}>v0.15</Badge>}
        />
      </div>
    </div>
  );
}
