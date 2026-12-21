"use client";

import { usePathname } from "next/navigation";
import { AppBar, MANHART_THEME_ICONS, ThemeToggle } from "manhart-ui";
import styles from "./SiteHeader.module.css";

const NAV = [
  { label: "Work", href: "/work" },
  { label: "Writing", href: "/writing" },
  { label: "About", href: "/about" },
];

const GITHUB_URL = "https://github.com/jmanhart";

export function SiteHeader() {
  const pathname = usePathname();
  const isCurrent = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <AppBar
      brand={
        <a href="/" className={styles.brand}>
          Bench app
        </a>
      }
      links={[
        ...NAV.map((link) => {
          const active = isCurrent(link.href);
          return {
            ...link,
            active,
            // The kit only recolours the current link, and some themes (orange)
            // use one colour for every link, so underline it as well.
            label: active ? <span className={styles.current}>{link.label}</span> : link.label,
          };
        }),
        { label: "GitHub", href: GITHUB_URL, external: true },
      ]}
      actions={<ThemeToggle icons={MANHART_THEME_ICONS} />}
    />
  );
}
