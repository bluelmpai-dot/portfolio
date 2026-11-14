import Image from "next/image";
import { site } from "@/data/site";
import styles from "./Site.module.css";

const SOCIALS = site.socials.flatMap((group) => group.links);

/** A label in the first column; its words, in grey, across the next two. */
function List({ label, items }: { label: string; items: readonly string[] }) {
  return (
    <div className={styles.list} data-reveal>
      <h3 className={styles.listLabel}>{label}</h3>
      <ul className={`heading ${styles.listItems}`}>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Who Lwin is: "About" on the left and one large line beside it, a short bio, the portrait when
 * asked for, then what he does and uses in quiet grey lists.
 */
export function AboutBlock({ portrait = false, headingLevel = 2 }: { portrait?: boolean; headingLevel?: 1 | 2 }) {
  const Heading = headingLevel === 1 ? "h1" : "h2";
  return (
    <section className={styles.section} id="about" aria-labelledby="about-heading">
      <div className={styles.sectionRow}>
        <Heading id="about-heading" className="heading">
          About
        </Heading>
        <p className="mega">{site.statement}</p>
      </div>

      <div className={styles.sectionRow}>
        <p className={styles.sectionNote}>Bio</p>
        <div className={styles.bio} data-reveal>
          <p>
            {site.name} is {site.bio[0].replace(/^I'm /, "")} {site.intro}
          </p>
          <p>{site.bio[1]}</p>
        </div>
      </div>

      {portrait && (
        <div className={styles.sectionRow}>
          <span aria-hidden="true" />
          <Image
            src="/lwin-portrait.jpg"
            alt={`Portrait of ${site.name}`}
            width={1500}
            height={2000}
            sizes="(max-width: 760px) 100vw, 30vw"
            className={styles.portrait}
            data-reveal
          />
        </div>
      )}

      <List label="Services" items={site.services} />
      <List label="Tools" items={site.tools} />
      <List label="Currently" items={site.now} />
      <div className={styles.list} data-reveal>
        <h3 className={styles.listLabel}>Elsewhere</h3>
        <ul className={`heading ${styles.listItems}`}>
          {SOCIALS.map((link) => (
            <li key={link.href}>
              <a href={link.href} target="_blank" rel="noreferrer" className={styles.listLink}>
                {link.label} ↗
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
