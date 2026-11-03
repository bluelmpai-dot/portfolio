"use client";

import Link from "next/link";
import { site } from "@/data/site";
import { T, type Localized } from "@/lib/i18n";
import { DitherAvatar } from "./DitherAvatar";
import { LanguageToggle } from "./LanguageToggle";
import { LocalTime } from "./LocalTime";
import styles from "./Hero.module.css";

const links: { href: string; label: Localized }[] = [
  { href: "#work", label: { en: "work", my: "လက်ရာများ" } },
  { href: "/playground", label: { en: "playground", my: "ကစားကွင်း" } },
  { href: "/about", label: { en: "about", my: "အကြောင်း" } },
];

/**
 * Full-screen opening on paper: the avatar as a 1-bit dithered illustration that turns to
 * follow the cursor, above a single line of navigation.
 */
export function Hero() {
  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-title">
      <DitherAvatar className={styles.art} />

      <nav className={styles.line} aria-label="Introduction">
        <h1 id="hero-title" className={styles.name}>
          {site.name}
        </h1>
        <ul className={styles.links}>
          {links.map((link) => (
            <li key={link.href}>
              {/* In-page anchors stay plain <a> so the smooth scroller glides to them; pages use Link. */}
              {link.href.startsWith("#") ? (
                <a href={link.href}>
                  <T {...link.label} />
                </a>
              ) : (
                <Link href={link.href}>
                  <T {...link.label} />
                </Link>
              )}
            </li>
          ))}
          {/* The nav (with its own switch) stays hidden over the hero, so the line carries one too. */}
          <li>
            <LanguageToggle className={styles.langLink} />
          </li>
        </ul>
        <p className={styles.tagline}>
          <T
            en={`${site.title.en.toLowerCase()}, ${site.location.en.toLowerCase()}`}
            my={`${site.title.my}၊ ${site.location.my}`}
          />
        </p>
        <a href="#contact" className={styles.contact}>
          <T en="contact" my="ဆက်သွယ်ရန်" />
        </a>
      </nav>

      <div className={styles.footer}>
        <span className={styles.status}>
          <span className={styles.dot} aria-hidden="true" />
          <T {...site.availability} />
        </span>
        <a href="#work" className={styles.scroll}>
          <T en="Scroll" my="အောက်သို့" /> ↓
        </a>
        <span className={styles.time}>
          <T {...site.location} /> · <LocalTime timeZone={site.timeZone} />
        </span>
      </div>
    </section>
  );
}
