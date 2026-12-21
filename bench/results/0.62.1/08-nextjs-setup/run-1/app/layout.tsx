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
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const pirataOne = Pirata_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pirata-one",
  display: "swap",
});

// Runs before first paint: restore the visitor's stored theme, falling back to
// the kit default when nothing (or an unknown name) is stored or storage is blocked.
const themeScript = `(function(){var t=${JSON.stringify(themes.default)};try{var s=localStorage.getItem("manhart-theme");if(${JSON.stringify(
  themes.themes.map((theme) => theme.name),
)}.indexOf(s)!==-1)t=s}catch(e){}document.documentElement.dataset.theme=t})();`;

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
