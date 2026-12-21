import type { Metadata } from "next";
import type { ReactNode } from "react";
import "manhart-ui/tokens.css";
import "manhart-ui/base.css";
import "manhart-ui/components.css";
import { SiteHeader } from "./SiteHeader";

const SITE_NAME = "Bench app";

export const metadata: Metadata = {
  title: SITE_NAME,
};

// Restores the persisted theme before first paint (same key ThemeToggle writes).
const THEME_RESTORE_SCRIPT = `document.documentElement.dataset.theme = localStorage.getItem("manhart-theme") || "dark";`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_RESTORE_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Work+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;700&family=Pirata+One&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SiteHeader siteName={SITE_NAME} />
        {children}
      </body>
    </html>
  );
}
