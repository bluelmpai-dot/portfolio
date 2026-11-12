import { site } from "@/data/site";
import { Display, Thin } from "./Display";
import styles from "./Home.module.css";

/** What runs along the foot of the opening screen: skills and tools, twice over so the loop has no seam. */
const TICKER = [...site.services, ...site.tools];
const BADGE_TEXT = "Scroll down · Scroll down · Scroll down · ";

/** The opening screen: one loud centred headline, a way down to the work, and a ticker of what I do. */
export function HomeHero() {
  return (
    <section data-surface-zone className={`${styles.paper} ${styles.hero}`} aria-labelledby="home-title">
      <div className={styles.heroBody}>
        <Display
          as="h1"
          id="home-title"
          size="hero"
          kicker={
            <>
              Logos, branding
              <br />
              &amp; UI design
            </>
          }
        >
          Brands
          <br />
          &amp;
          <br />
          screens made
          <br />
          <Thin>with care</Thin>
        </Display>
        <a href="#work" className={styles.wavy}>
          <span className={styles.wavyText}>See the work</span> <span className={styles.arrow} aria-hidden="true">↓</span>
        </a>
      </div>

      <svg className={styles.badge} viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <path id="badge-circle" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1 -88 0" />
        </defs>
        <circle cx="60" cy="60" r="59" />
        <text>
          <textPath href="#badge-circle">{BADGE_TEXT}</textPath>
        </text>
        <path className={styles.badgeStar} d="M60 40c1.5 12 8 18.500 20 20c-12 1.500-18.500 8-20 20c-1.500-12-8-18.500-20-20c12-1.500 18.500-8 20-20Z" />
      </svg>

      <div className={styles.ticker} aria-hidden="true">
        <div className={styles.tickerTrack}>
          {[0, 1].map((copy) => (
            <ul key={copy}>
              {TICKER.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
