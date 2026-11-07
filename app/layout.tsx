import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Nav } from "@/components/Nav";
import { CursorTag } from "@/components/CursorTag";
import { Footer } from "@/components/Footer";
import { FooterGate } from "@/components/FooterGate";
import { ScrollHandle } from "@/components/ScrollHandle";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ThemeSync } from "@/components/ThemeToggle";
import { site } from "@/data/site";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import "./globals.css";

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
  themeColor: "#ffffff",
  colorScheme: "light dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The script sets the theme on <html> before React arrives, which React would otherwise flag.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <FooterGate>
          <Footer />
        </FooterGate>
        <SmoothScroll />
        <ScrollHandle />
        <ThemeSync />
        <CursorTag />
      </body>
    </html>
  );
}
