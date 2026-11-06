import styles from "./NameRule.module.css";

/** A thin printed line of credits, like the slug at the foot of a poster. */
export function NameRule() {
  return (
    <p className={`container ${styles.rule}`}>
      <span className={styles.who}>
        <span>Lwin Min Paing</span>
        <span>Logos. Brands. Screens.</span>
      </span>
      <span className={styles.line} aria-hidden="true" />
      <span>[ From Myanmar, at MMU Cyberjaya ]</span>
      <span className={styles.line} aria-hidden="true" />
      <span>2026</span>
    </p>
  );
}
