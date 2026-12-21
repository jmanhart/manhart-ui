"use client";

import { usePathname } from "next/navigation";
import { AppBar, MANHART_THEME_ICONS, ThemeToggle } from "manhart-ui";

const SECTIONS = [
  { label: "Work", href: "/work" },
  { label: "Writing", href: "/writing" },
  { label: "About", href: "/about" },
];

const GITHUB_URL = "https://github.com/jmanhart";

export function SiteHeader({ siteName }: { siteName: string }) {
  const pathname = usePathname();

  const links = [
    ...SECTIONS.map((section) => ({
      ...section,
      active: pathname === section.href || pathname.startsWith(`${section.href}/`),
    })),
    { label: "GitHub", href: GITHUB_URL, external: true },
  ];

  return (
    <AppBar
      brand={
        <a
          href="/"
          style={{
            color: "var(--text-primary)",
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            textDecoration: "none",
            whiteSpace: "nowrap",
          }}
        >
          {siteName}
        </a>
      }
      links={links}
      actions={<ThemeToggle icons={MANHART_THEME_ICONS} />}
    />
  );
}
