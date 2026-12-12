import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import type { ReactNode } from "react";
import { FooterBar } from "@/components/shell/FooterBar";
import { SiteNav } from "@/components/shell/SiteNav";
import { SoundEffects } from "@/components/shell/SoundEffects";
import { TextReveal } from "@/components/shell/TextReveal";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ThemeSync } from "@/components/ThemeToggle";
import { site } from "@/data/site";
import { TEXT_MOTION_INIT_SCRIPT } from "@/lib/motion";
import { INTRO_INIT_SCRIPT, THEME_INIT_SCRIPT } from "@/lib/theme";
import "./globals.css";

/** Geist: one plain, even sans for the whole site, at regular and medium. Served from this site. */
const grotesk = Geist({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

const SITE_DESCRIPTION = `${site.name} — ${site.title} based in ${site.location}. ${site.intro}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
  description: SITE_DESCRIPTION,
  // How the site looks when its link is shared; the picture is app/opengraph-image.jpg.
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.name,
    description: SITE_DESCRIPTION,
    // No url here: every page inherits this block, and each would claim to be the home page.
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
  ...(site.googleVerification ? { verification: { google: site.googleVerification } } : {}),
};

export const viewport: Viewport = {
  // Without this, phones zoom out to fit a sideways page, which caps how far it can scroll.
  width: "device-width",
  initialScale: 1,
  minimumScale: 1,
  themeColor: "#f8f8f8",
  colorScheme: "light dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The script sets the theme on <html> before React arrives, which React would otherwise flag.
    <html lang="en" className={grotesk.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `${THEME_INIT_SCRIPT};${INTRO_INIT_SCRIPT};${TEXT_MOTION_INIT_SCRIPT}` }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteNav />
        <main id="main">{children}</main>
        <FooterBar />
        <SmoothScroll />
        <ThemeSync />
        <SoundEffects />
        <TextReveal />
      </body>
    </html>
  );
}
