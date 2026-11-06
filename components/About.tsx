import Image from "next/image";
import { site } from "@/data/site";
import { Reveal } from "./Reveal";
import styles from "./About.module.css";

/** About: a short introduction beside the ink avatar. */
export function About() {
  return (
    <section id="about" className={styles.about} aria-labelledby="about-title">
      <div className={`container ${styles.layout}`}>
        <Reveal className={styles.intro}>
          <h1 id="about-title" className="eyebrow">
            About
          </h1>
          {site.about.map((sentence) => (
            <p key={sentence} className={styles.sentence}>
              {sentence}
            </p>
          ))}
        </Reveal>
        <Reveal delay={0.08} className={styles.portrait}>
          <Image src="/avatar.png" alt={`Ink portrait of ${site.name}`} width={600} height={600} priority className={styles.avatar} />
        </Reveal>
      </div>
    </section>
  );
}
