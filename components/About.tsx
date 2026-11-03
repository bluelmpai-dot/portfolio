import { site } from "@/data/site";
import { Sketchbook } from "./Doodles";
import { Reveal } from "./Reveal";
import styles from "./About.module.css";

const lists = [
  { title: "What I do", items: site.services },
  { title: "Currently", items: site.now },
  { title: "Tools", items: site.tools },
];

export function About() {
  return (
    <section id="about" className={`section ${styles.about}`} aria-labelledby="about-title">
      <div className={`container ${styles.grid}`}>
        <Reveal>
          <Sketchbook className={styles.sketchbook} />
          <p className="eyebrow">About</p>
          <h2 id="about-title" className={`h2 ${styles.heading}`}>
            Rooted in <span className="serif">culture,</span> made for screens.
          </h2>
        </Reveal>

        <div className={styles.body}>
          {site.bio.map((paragraph, i) => (
            <Reveal key={paragraph} delay={i * 0.08}>
              <p className={i === 0 ? styles.lead : "muted"}>{paragraph}</p>
            </Reveal>
          ))}

          <div className={styles.lists}>
            {lists.map((list, i) => (
              <Reveal key={list.title} delay={0.1 + i * 0.06}>
                <h3 className="eyebrow">{list.title}</h3>
                <ul className={styles.items}>
                  {list.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
