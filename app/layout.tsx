import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { FooterGate } from "@/components/FooterGate";
import { ScrollPencil } from "@/components/ScrollPencil";
import { SmoothScroll } from "@/components/SmoothScroll";
import { site } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://lwinminpaing.vercel.app"),
  title: site.name,
  description: `${site.name} — ${site.title} based in ${site.location}. ${site.intro}`,
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#e9e6dc",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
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
        <ScrollPencil />
      </body>
    </html>
  );
}
