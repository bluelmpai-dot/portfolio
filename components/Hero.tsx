"use client";

import Link from "next/link";
import { site } from "@/data/site";
import { DitherAvatar } from "./DitherAvatar";
import { LocalTime } from "./LocalTime";
import styles from "./Hero.module.css";

const links = [
  { href: "#work", label: "work" },
  { href: "/playground", label: "playground" },
  { href: "/about", label: "about" },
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
                <a href={link.href}>{link.label}</a>
              ) : (
                <Link href={link.href}>{link.label}</Link>
              )}
            </li>
          ))}
        </ul>
        <p className={styles.tagline}>
          {site.title.toLowerCase()}, {site.location.toLowerCase()}
        </p>
        <a href="#contact" className={styles.contact}>
          contact
        </a>
      </nav>

      <div className={styles.footer}>
        <span className={styles.status}>
          <span className={styles.dot} aria-hidden="true" />
          {site.availability}
        </span>
        <a href="#work" className={styles.scroll}>
          Scroll ↓
        </a>
        <span className={styles.time}>
          {site.location} · <LocalTime timeZone={site.timeZone} />
        </span>
      </div>
    </section>
  );
}
