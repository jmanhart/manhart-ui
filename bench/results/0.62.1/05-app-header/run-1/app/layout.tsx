import type { Metadata } from "next";
import type { ReactNode } from "react";
import "manhart-ui/tokens.css";
import "manhart-ui/base.css";
import "manhart-ui/components.css";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Bench app",
};

// Applies the stored theme before first paint so reloads don't flash the default.
const themeScript = `document.documentElement.dataset.theme = localStorage.getItem("manhart-theme") || "dark";`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Work+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;700&family=Pirata+One&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
