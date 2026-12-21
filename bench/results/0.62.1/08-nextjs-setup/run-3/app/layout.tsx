import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Pirata_One, Space_Grotesk, Work_Sans } from "next/font/google";
import { Toaster } from "manhart-ui";
import "manhart-ui/tokens.css";
import "manhart-ui/components.css";
import "manhart-ui/base.css";
import "./globals.css";

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-work-sans",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-space-grotesk",
});

const pirataOne = Pirata_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pirata-one",
});

// Runs before first paint: restore the visitor's saved theme (key
// "manhart-theme", written by the kit's applyTheme/ThemeToggle), else dark.
const themeScript = `try{document.documentElement.dataset.theme=localStorage.getItem("manhart-theme")||"dark"}catch(e){document.documentElement.dataset.theme="dark"}`;

export const metadata: Metadata = {
  title: "Bench app",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${workSans.variable} ${spaceGrotesk.variable} ${pirataOne.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
