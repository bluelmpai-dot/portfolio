import { site } from "@/data/site";
import { Sparkle } from "./Doodles";
import { LocalTime } from "./LocalTime";
import { Reveal } from "./Reveal";
import styles from "./HomeSections.module.css";

/** Copies of the skills in the moving track. It slides by half its width, so the two halves
    (two copies each) must match, and each half must be wider than the widest screen. */
const MARQUEE_COPIES = 4;

/** My skills in big type, drifting left to right in an endless loop, a rust sparkle between each. */
export function SkillsMarquee() {
  return (
    <section className={styles.marquee} aria-label="Skills">
      <ul className="visually-hidden">
        {site.services.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
      <div className={styles.track} aria-hidden="true">
        {Array.from({ length: MARQUEE_COPIES }, (_, copy) => (
          <div key={copy} className={styles.set}>
            {site.services.map((skill) => (
              <span key={skill} className={styles.skill}>
                {skill}
                <Sparkle className={styles.sparkle} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

/** Socials to list under the email, in the order they appear. */
const SOCIALS = site.socials.flatMap((group) => group.links).filter((link) => link.label !== "Tinto");

/**
 * The closing ask, just above the footer: a greeting with a rust full stop, an
 * invitation on the left, and the email set large on the right with the socials under it.
 */
export function SayHello() {
  return (
    <section className={`container ${styles.hello}`} aria-labelledby="hello-title">
      <Reveal>
        <h2 id="hello-title" className={styles.title}>
          <span className={styles.word}>
            <span className={styles.wordInner}>Say</span>
          </span>{" "}
          <span className={styles.word}>
            <span className={styles.wordInner}>
              Hello<span className={styles.stop} aria-hidden="true" />
            </span>
          </span>
        </h2>
      </Reveal>

      <div className={styles.bottom}>
        <Reveal delay={0.08}>
          <p className={styles.invite}>
            Have a project in mind? Feel free to reach out — I&rsquo;d be glad to help bring your idea to life.
          </p>
        </Reveal>

        <Reveal delay={0.14} className={styles.contact}>
          <a href={`mailto:${site.email}`} className={styles.email}>
            {site.email}
          </a>
          <ul className={styles.socials}>
            {SOCIALS.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <p className={styles.place}>
        {site.location} · <LocalTime timeZone={site.timeZone} />
      </p>
    </section>
  );
}
