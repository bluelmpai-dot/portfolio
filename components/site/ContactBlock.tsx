import { LocalTime } from "@/components/LocalTime";
import { site } from "@/data/site";
import styles from "./Site.module.css";

const SOCIALS = site.socials.flatMap((group) => group.links);

/** The dark block that closes a page: an invitation, the email large, and where else to find Lwin. */
export function ContactBlock({ headingLevel = 2, tall = false }: { headingLevel?: 1 | 2; tall?: boolean }) {
  const Heading = headingLevel === 1 ? "h1" : "h2";
  return (
    <section className={styles.contact} data-tall={tall} id="contact" aria-labelledby="contact-heading">
      <div className={styles.sectionRow}>
        <Heading id="contact-heading" className="heading">
          Contact
        </Heading>
        <div className={styles.contactBody}>
          <p className="mega">
            <span className={styles.contactQuiet}>Got a logo, a brand or a screen in mind?</span> Let&apos;s make it
            together.
          </p>
          <a href={`mailto:${site.email}`} className={`mega ${styles.email}`}>
            {site.email}
          </a>
        </div>
      </div>

      <dl className={`label ${styles.contactFacts}`} data-reveal>
        <div>
          <dt>Based in</dt>
          <dd>
            {site.location} · <LocalTime timeZone={site.timeZone} />
          </dd>
        </div>
        <div>
          <dt>Status</dt>
          <dd>{site.availability}</dd>
        </div>
        <div>
          <dt>Elsewhere</dt>
          <dd className={styles.contactLinks}>
            {SOCIALS.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                {link.label} ↗
              </a>
            ))}
          </dd>
        </div>
      </dl>
    </section>
  );
}
