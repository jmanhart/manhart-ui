"use client";

import { usePathname } from "next/navigation";
import { AppBar, MANHART_THEME_ICONS, ThemeToggle } from "manhart-ui";

const NAV = [
  { label: "Work", href: "/work" },
  { label: "Writing", href: "/writing" },
  { label: "About", href: "/about" },
];

const GITHUB_URL = "https://github.com/jmanhart";

export function SiteHeader() {
  const pathname = usePathname();

  const links = [
    ...NAV.map(({ label, href }) => {
      const active = pathname === href || pathname.startsWith(`${href}/`);
      return {
        // The kit marks `active` by colour only, which some themes (orange) can't
        // show; the underline keeps the current page visible in every theme.
        label: <span className={active ? "site-nav-current" : undefined}>{label}</span>,
        href,
        active,
      };
    }),
    { label: "GitHub", href: GITHUB_URL, external: true },
  ];

  return (
    <AppBar
      brand={
        <a href="/" className="site-brand">
          manhart
        </a>
      }
      links={links}
      actions={<ThemeToggle icons={MANHART_THEME_ICONS} />}
    />
  );
}
