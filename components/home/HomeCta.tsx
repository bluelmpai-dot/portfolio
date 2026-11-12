import Link from "next/link";
import { Display, Thin } from "./Display";
import styles from "./Home.module.css";

/** The closing ask, loud on black. */
export function HomeCta() {
  return (
    <section data-surface-zone className={`${styles.ink} ${styles.cta}`} aria-labelledby="cta-title">
      <Display id="cta-title">
        Got something
        <br />
        <Thin>to make?</Thin>
      </Display>
      <p className={styles.ctaLine}>A logo, a brand or a screen: tell me what you have in mind.</p>
      <Link href="/contact" className="button">
        Start a project
      </Link>
    </section>
  );
}
