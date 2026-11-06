import type { CSSProperties } from "react";
import { site } from "@/data/site";
import { FooterTotem } from "./FooterTotem";
import { LocalTime } from "./LocalTime";
import { NameRule } from "./NameRule";
import styles from "./Footer.module.css";

const WORDMARK = "lwinminpaing";

/**
 * Closing scene: on the home page, the Inception totem spinning in text characters; then the
 * services, local time with a way back up, and the name set huge and cropped, with a wave running through its letters.
 */
export function Footer() {
  return (
    <footer className={styles.footer}>
      {/* The totem (home page only) on the left, the services on the right. */}
      <div className={`container ${styles.row}`}>
        <FooterTotem />

        <div className={styles.columns}>
          <section className={styles.group} aria-labelledby="footer-services">
            <h2 id="footer-services" className={styles.caption}>
              Services
            </h2>
            <ul>
              {site.services.map((service) => (
                <li key={service} className={styles.service}>
                  {service}
                </li>
              ))}
            </ul>
          </section>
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
