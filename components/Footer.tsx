import type { CSSProperties } from "react";
import { site } from "@/data/site";
import { FooterTotem } from "./FooterTotem";
import { LocalTime } from "./LocalTime";
import { NameRule } from "./NameRule";
import styles from "./Footer.module.css";

const WORDMARK = "lwinminpaing";

const contact = [
  { href: `mailto:${site.email}`, label: "Email" },
  ...site.socials.flatMap((group) => group.links).filter((link) => link.label !== "Tinto"),
];

/**
 * Closing scene: on the home page, the Inception totem spinning in text characters; then the
 * contact links, local time with a way back up, and the name set huge and cropped, with a wave running through its letters.
 */
export function Footer() {
  return (
    <footer className={styles.footer}>
      {/* The totem (home page only) on the left, the contact links on the right. */}
      <div className={`container ${styles.row}`}>
        <FooterTotem />

        <div className={styles.columns}>
          <nav className={styles.group} aria-labelledby="footer-contact">
            <h2 id="footer-contact" className={styles.caption}>
              Contact
            </h2>
            <ul>
              {contact.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={styles.link}
                    {...(item.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <NameRule />

      <p className={`container ${styles.credit}`}>
        <span>
          {site.location} <LocalTime timeZone={site.timeZone} />
        </span>
        <span aria-hidden="true">·</span>
        <a href="#main" className={styles.top}>
          Back to top ↑
        </a>
      </p>

      <p className={styles.wordmark} aria-hidden="true">
        {Array.from(WORDMARK).map((letter, i) => (
          <span key={i} className={styles.wordmarkLetter} style={{ "--i": i } as CSSProperties}>
            {letter}
          </span>
        ))}
      </p>
    </footer>
  );
}
