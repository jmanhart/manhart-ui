import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Pirata_One, Space_Grotesk, Work_Sans } from "next/font/google";
import { Toaster } from "manhart-ui";
import themes from "manhart-ui/themes.json";
import "manhart-ui/tokens.css";
import "manhart-ui/base.css";
import "manhart-ui/components.css";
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

// Runs before first paint: apply the visitor's stored theme (falling back to
// the kit default) so the page never flashes the wrong theme.
const themeScript = `(function(){var t;try{t=localStorage.getItem("manhart-theme")}catch(e){}document.documentElement.dataset.theme=${JSON.stringify(
  themes.themes.map((theme) => theme.name),
)}.indexOf(t)>-1?t:${JSON.stringify(themes.default)}})()`;

export const metadata: Metadata = {
  title: "Bench app",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-theme={themes.default}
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
