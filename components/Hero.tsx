"use client";

import Link from "next/link";
import { useReducedMotion } from "motion/react";
import { site } from "@/data/site";
import { LocalTime } from "./LocalTime";
import styles from "./Hero.module.css";

const VIDEO_SRC = "/video.mp4";
const POSTER_SRC = "/video-poster.jpg";

const links = [
  { href: "#work", label: "work" },
  { href: "/playground", label: "playground" },
  { href: "/about", label: "about" },
];

/**
 * Full-screen opening: a looping film behind a single line of navigation.
 * The poster frame shows while it loads, and is all that shows with reduced motion.
 */
export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.media} aria-hidden="true">
        {reduceMotion ? (
          // eslint-disable-next-line @next/next/no-img-element -- full-bleed still, same file as the video poster
          <img src={POSTER_SRC} alt="" className={styles.video} />
        ) : (
          <video
            className={styles.video}
            src={VIDEO_SRC}
            poster={POSTER_SRC}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
          />
        )}
        <span className={styles.scrim} />
      </div>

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
