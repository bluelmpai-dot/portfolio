import type { Metadata, Viewport } from "next";
import { Noto_Sans_Myanmar } from "next/font/google";
import type { ReactNode } from "react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ScrollPencil } from "@/components/ScrollPencil";
import { SmoothScroll } from "@/components/SmoothScroll";
import { site } from "@/data/site";
import "./globals.css";

// Burmese text uses Noto Sans Myanmar on every device; Latin stays on the system font.
const myanmarFont = Noto_Sans_Myanmar({
  subsets: ["myanmar"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-my",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: `${site.name} — ${site.title.en}`, template: `%s — ${site.name}` },
  description: `${site.name} — ${site.title.en} based in ${site.location.en}. ${site.intro.en}`,
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e9e6dc" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0b" },
  ],
};

// Applies the saved theme and language before first paint, so neither flashes. Without a saved
// language, a browser set to Burmese starts in Burmese.
const preferencesScript = `try{var d=document.documentElement,t=localStorage.getItem("theme");if(t==="light"||t==="dark")d.dataset.theme=t;var l=localStorage.getItem("lang");if(l!=="en"&&l!=="my")l=/^my\\b/i.test(navigator.language)?"my":"en";d.dataset.lang=l;d.lang=l}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-lang="en" className={myanmarFont.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preferencesScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <SmoothScroll />
        <ScrollPencil />
      </body>
    </html>
  );
}
