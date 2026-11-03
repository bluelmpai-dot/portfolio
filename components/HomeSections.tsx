import Image from "next/image";
import Link from "next/link";
import { shots } from "@/data/shots";
import { site } from "@/data/site";
import { Reveal } from "./Reveal";
import styles from "./HomeSections.module.css";

const TEASER_SHOT_COUNT = 4;
const STAGGER_S = 0.06;

/** Who's behind the work, in one line, right after the hero. */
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
    </section>
  );
}

const PROCESS_STEPS = [
  {
    step: "Sketch",
    caption: "A page of pencil ideas. The wave and the heart got the tick.",
    image: { src: "/process/red-tsunami-sketch.jpg", width: 900, height: 1200, alt: "Sketchbook page of pencil logo ideas for Red Tsunami, marked with ticks and crosses" },
    fit: "cover",
  },
  {
    step: "Construction",
    caption: "Rebuilt from circles on a grid, so every curve is deliberate.",
    image: { src: "/process/red-tsunami-construction.jpg", width: 900, height: 900, alt: "The Red Tsunami mark constructed from circles and guide lines on a grid" },
    fit: "contain",
  },
  {
    step: "Final",
    caption: "A grey lettermark that still feels warm, ready for uniforms.",
    image: { src: "/process/red-tsunami-final.jpg", width: 900, height: 900, alt: "Final Red Tsunami Film Production logo: a red wave and heart in a square, with grey lettering" },
    fit: "contain",
  },
] as const;

/** One logo from pencil to final, to show the sketchbook really comes first. */
export function Process() {
  return (
    <section className="section container" aria-labelledby="process-title">
      <Reveal className={styles.header}>
        <div>
          <p className="eyebrow">Process</p>
          <h2 id="process-title" className="h2">
            No AI in the <span className="serif">sketchbook.</span>
          </h2>
        </div>
        <p className={`muted ${styles.note}`}>
          Red Tsunami, a practice brief: a lettermark for a studio that makes romantic films. Every logo starts as
          pencil on paper.
        </p>
      </Reveal>

      <ol className={styles.steps}>
        {PROCESS_STEPS.map((item, i) => (
          <Reveal as="li" key={item.step} delay={i * STAGGER_S} className={styles.step}>
            <figure className={styles.figure}>
              <span className={styles.frame} data-fit={item.fit}>
                <Image src={item.image.src} alt={item.image.alt} fill sizes="(max-width: 760px) 90vw, 30vw" />
              </span>
              <figcaption className={styles.caption}>
                <span className={styles.stepNumber}>{String(i + 1).padStart(2, "0")}</span>
                <strong>{item.step}</strong>
                <span className="muted">{item.caption}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </ol>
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
