import { site } from "@/data/site";
import styles from "./HomeSections.module.css";

/** This page's number in the issue. */
const FOLIO = "04";

/** The skills as a magazine index: each one a ruled line with a dotted leader out to its number. */
export function IssueIndex() {
  return (
    <section className={styles.index} data-panel="Skills" aria-labelledby="index-title">
      <div className={`container ${styles.grid}`}>
        <header className={styles.head}>
          <p className={styles.folio} aria-hidden="true">
            {FOLIO}
          </p>
          <p className={styles.kicker}>Index</p>
          <h2 id="index-title" className={styles.title}>
            What I <em>do</em>
          </h2>
        </header>

        <ol className={styles.list}>
          {site.services.map((skill, index) => (
            <li key={skill} className={styles.entry}>
              <span className={styles.skill}>{skill}</span>
              <span className={styles.leader} aria-hidden="true" />
              <span className={styles.number} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
            </li>
          ))}
        </ol>

        <aside className={styles.tools} aria-labelledby="tools-title">
          <h3 id="tools-title" className={styles.kicker}>
            Made with
          </h3>
          <ul>
            {site.tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
