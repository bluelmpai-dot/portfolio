import { site } from "@/data/site";
import { Reveal } from "./Reveal";
import styles from "./Recognition.module.css";

export function Recognition() {
  if (site.recognition.length === 0) return null;

  return (
    <section className="container" aria-labelledby="recognition-title">
      <Reveal className={styles.strip}>
        <h2 id="recognition-title" className="eyebrow">
          Recognition
        </h2>
        <ul className={styles.list}>
          {site.recognition.map((item) => (
            <li key={item.label} className={styles.item}>
              <span className={styles.label}>{item.label}</span>
              <span className="muted">{item.detail}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
