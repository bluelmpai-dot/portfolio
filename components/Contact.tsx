import { site } from "@/data/site";
import { CopyEmail } from "./CopyEmail";
import { PaperPlane } from "./Doodles";
import { Reveal } from "./Reveal";
import styles from "./Contact.module.css";

export function Contact() {
  return (
    <section id="contact" className="section container" aria-labelledby="contact-title">
      <Reveal>
        <p className="eyebrow">Contact</p>
        <div className={styles.headingRow}>
          <h2 id="contact-title" className={styles.heading}>
            Come say <span className="serif">hi.</span>
          </h2>
          <PaperPlane className={styles.plane} />
        </div>
      </Reveal>

      <Reveal delay={0.08} className={styles.emailRow}>
        <a href={`mailto:${site.email}`} className={styles.email}>
          {site.email}
        </a>
        <CopyEmail email={site.email} />
      </Reveal>

      <div className={styles.socials}>
        {site.socials.map((group, i) => (
          <Reveal key={group.caption} delay={0.12 + i * 0.05}>
            <h3 className={styles.caption}>{group.caption}</h3>
            <ul className={styles.links}>
              {group.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noreferrer" className={styles.link}>
                    {link.label}
                    <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
