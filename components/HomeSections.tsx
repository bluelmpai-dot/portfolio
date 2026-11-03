import { site } from "@/data/site";
import { LocalTime } from "./LocalTime";
import { Reveal } from "./Reveal";
import styles from "./HomeSections.module.css";

/** Socials to list under the email, in the order they appear. */
const SOCIALS = site.socials.flatMap((group) => group.links).filter((link) => link.label !== "Tinto");

/**
 * The closing ask, just above the footer: a huge greeting with a rust full stop, an
 * invitation on the left, and the email set large on the right with the socials under it.
 */
export function SayHello() {
  return (
    <section className={`container ${styles.hello}`} aria-labelledby="hello-title">
      <Reveal>
        <h2 id="hello-title" className={styles.title}>
          Say Hello<span className={styles.stop} aria-hidden="true" />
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
