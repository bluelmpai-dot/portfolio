import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter_Tight } from "next/font/google";
import type { ReactNode } from "react";
import { CornerNav } from "@/components/shell/CornerNav";
import { FooterBar } from "@/components/shell/FooterBar";
import { Mark } from "@/components/shell/Mark";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ThemeSync } from "@/components/ThemeToggle";
import { site } from "@/data/site";
import { INTRO_INIT_SCRIPT, THEME_INIT_SCRIPT } from "@/lib/theme";
import "./globals.css";

/** The display serif for headlines and italics. Downloaded at build time and served from this site. */
const displaySerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

/** The heavy grotesque for the big capital headlines. Also served from this site. */
const heavySans = Inter_Tight({
  weight: ["700", "800"],
  subsets: ["latin"],
  variable: "--font-heavy",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lwinminpaing.vercel.app"),
  title: site.name,
  description: `${site.name} — ${site.title} based in ${site.location}. ${site.intro}`,
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  // Without this, phones zoom out to fit a sideways page, which caps how far it can scroll.
  width: "device-width",
  initialScale: 1,
  minimumScale: 1,
  themeColor: "#ecece4",
  colorScheme: "light dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The script sets the theme on <html> before React arrives, which React would otherwise flag.
    <html lang="en" className={`${displaySerif.variable} ${heavySans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `${THEME_INIT_SCRIPT};${INTRO_INIT_SCRIPT}` }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Mark />
        <main id="main">{children}</main>
        <FooterBar />
        <CornerNav />
        <SmoothScroll />
        <ThemeSync />
      </body>
    </html>
  );
}
