import Image from "next/image";
import Link from "next/link";
import { shots } from "@/data/shots";
import { site } from "@/data/site";
import { Reveal } from "./Reveal";
import styles from "./HomeSections.module.css";

const TEASER_SHOT_COUNT = 4;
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

/** A few pieces from the playground, with the way in. */
export function PlaygroundTeaser() {
  return (
    <section className="section container" aria-labelledby="teaser-title">
      <Reveal className={styles.header}>
        <div>
          <p className="eyebrow">Playground</p>
          <h2 id="teaser-title" className="h2">
            Small things, made for the <span className="serif">joy</span> of it.
          </h2>
        </div>
        <Link href="/playground" className={styles.more}>
          See the playground <span aria-hidden="true">→</span>
        </Link>
      </Reveal>

      <ul className={styles.shots}>
        {shots.slice(0, TEASER_SHOT_COUNT).map((shot, i) => (
          <Reveal as="li" key={shot.href} delay={i * STAGGER_S}>
            <Link href="/playground" className={styles.shot}>
              <span className={styles.shotFrame}>
                <Image src={shot.image.src} alt={shot.image.alt} fill sizes="(max-width: 760px) 45vw, 22vw" />
              </span>
              <span className={styles.shotLabel}>
                <strong>{shot.title}</strong> · {shot.category}
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>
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
