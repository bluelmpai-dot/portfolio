import Link from "next/link";
import { site } from "@/data/site";
import { Reveal } from "./Reveal";
import styles from "./HomeSections.module.css";

const STAGGER_S = 0.06;

const INTRO_LISTS = [
  { title: "What I do", items: site.services },
  { title: "Currently", items: site.now },
];

/** Who's behind the work, right after the hero: one line, with what I do and what I'm up to beside it. */
export function Intro() {
  return (
    <section className={`container ${styles.intro}`} aria-labelledby="intro-title">
      <Reveal>
        <h2 id="intro-title" className="eyebrow">
          Hello
        </h2>
        <p className={styles.introText}>
          I design brand identities and interfaces that carry a little of{" "}
          <span className="serif">Myanmar&rsquo;s warmth</span> — calm, clear and made with care.
        </p>
        <Link href="/about" className={styles.more}>
          More about me <span aria-hidden="true">→</span>
        </Link>
      </Reveal>

      <div className={styles.introLists}>
        {INTRO_LISTS.map((list, i) => (
          <Reveal key={list.title} delay={0.08 + i * STAGGER_S}>
            <h3 className={styles.listTitle}>{list.title}</h3>
            <ul className={styles.list}>
              {list.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/** The closing ask, just above the footer. */
export function BookingCta() {
  return (
    <section className={`section container ${styles.cta}`} aria-labelledby="cta-title">
      <Reveal>
        <p className={styles.status}>
          <span className={styles.dot} aria-hidden="true" />
          {site.availability}
        </p>
        <h2 id="cta-title" className={styles.ctaTitle}>
          Booking freelance &amp; internships. Let&rsquo;s make something <span className="serif">good.</span>
        </h2>
        <a href={`mailto:${site.email}`} className={styles.ctaButton}>
          Say hi at {site.email} <span aria-hidden="true">↗</span>
        </a>
      </Reveal>
    </section>
  );
}
