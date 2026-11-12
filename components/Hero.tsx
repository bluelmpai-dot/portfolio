"use client";

import Link from "next/link";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { DitherAvatar } from "./DitherAvatar";
import { LocalTime } from "./LocalTime";
import styles from "./Hero.module.css";

/** Printed on the cover's top strip. Fixed text, so the server and the browser always agree. */
const ISSUE = "Issue 01";
const EDITION = "2026";

/** The cover lines: what's inside, each a way into the site. */
const CONTENTS = [
  { href: "#work", label: "Selected work", note: `${projects.length} projects` },
  { href: "/playground", label: "Playground", note: "Posters and experiments" },
  { href: "/about", label: "About", note: "The designer" },
  { href: "/contact", label: "Contact", note: "Say hello" },
];

/**
 * The opening screen as a magazine cover: a nameplate across the top, the avatar as a 1-bit
 * dithered cover portrait that follows the cursor, and the contents as cover lines.
 */
export function Hero() {
  return (
    <section id="hero" className={styles.hero} data-panel="Start" aria-labelledby="hero-title">
      <header className={styles.masthead}>
        <p className={styles.strip}>
          <span>
            {ISSUE} · {EDITION}
          </span>
          <span className={styles.stripMiddle}>The portfolio of a {site.title.toLowerCase()}</span>
          <span className={styles.stripEnd}>
            {site.location} · <LocalTime timeZone={site.timeZone} />
          </span>
        </p>
        <h1 id="hero-title" className={styles.nameplate}>
          {site.name}
        </h1>
      </header>

      <div className={styles.stage}>
        <DitherAvatar className={styles.art} />

        <nav className={styles.inside} aria-label="In this issue">
          <p className={styles.kicker}>In this issue</p>
          <ol className={styles.contents}>
            {CONTENTS.map((entry, index) => {
              const line = (
                <>
                  <span className={styles.page}>{String(index + 1).padStart(2, "0")}</span>
                  <span className={styles.label}>{entry.label}</span>
                  <span className={styles.note}>{entry.note}</span>
                </>
              );
              return (
                <li key={entry.href}>
                  {/* In-page anchors stay plain <a> so the smooth scroller glides to them; pages use Link. */}
                  {entry.href.startsWith("#") ? <a href={entry.href}>{line}</a> : <Link href={entry.href}>{line}</Link>}
                </li>
              );
            })}
          </ol>
        </nav>

        <p className={styles.coverLine}>
          <span>
            Logos, brands &amp; interfaces, <em>made with care.</em>
          </span>
        </p>

        <a href="#work" className={styles.turn}>
          Turn the page →
        </a>
      </div>
    </section>
  );
}
