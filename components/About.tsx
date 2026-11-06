import Image from "next/image";
import { site } from "@/data/site";
import { Reveal } from "./Reveal";
import { ToolsMarquee } from "./ToolsMarquee";
import styles from "./About.module.css";

const lists = [{ title: "I like", items: site.likes }];

/** Split the birth year around the avatar: "20" · face · "02". */
const [yearStart, yearEnd] = [String(site.born).slice(0, 2), String(site.born).slice(2)];

/**
 * About: a column of facts in the accent colour, the birth year set huge and faint around
 * the ink avatar and its speech box, then a photo beside a statement, bio, likes, tools and what's next.
 */
export function About() {
  return (
    <section id="about" className={styles.about} aria-labelledby="about-title">
      <div className={`container ${styles.top}`}>
        <Reveal>
          <p className="eyebrow">About</p>
          <h2 id="about-title" className={styles.heading}>
            Design student, <span className="serif">building</span> ideas.
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <ul className={styles.facts}>
            {site.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </Reveal>
      </div>

      <Reveal className={styles.year}>
        <span className={`${styles.digits} ${styles.digitsStart}`} aria-hidden="true">
          {yearStart}
        </span>
        <div className={styles.face}>
          <p className={styles.bubble} lang="my">
            အားလုံးဘဲမင်္ဂလာရှိသောနေ့လေးတစ်နေ့ကိုပိုင်ဆိုင်နိုင်ကြပါစေခင်ဗျာ။
          </p>
          <Image src="/avatar.png" alt={`Ink portrait of ${site.name}`} width={600} height={600} className={styles.avatar} />
        </div>
        <span className={`${styles.digits} ${styles.digitsEnd}`} aria-hidden="true">
          {yearEnd}
        </span>
        <span className="visually-hidden">{site.born}</span>
      </Reveal>

      <div className={`container ${styles.bottom}`}>
        <Reveal className={styles.portrait}>
          <Image
            src="/lwin-portrait.jpg"
            alt={`${site.name} in a black cowboy hat and glasses, arms resting on one knee, looking to the side`}
            width={1500}
            height={2000}
            sizes="(max-width: 760px) 100vw, 42vw"
            className={styles.photo}
          />
        </Reveal>

        <div className={styles.details}>
          <Reveal delay={0.06} className={styles.wide}>
            <p className={styles.statement}>{site.statement}</p>
          </Reveal>

          <Reveal delay={0.1} className={`${styles.bio} ${styles.wide}`}>
            <h3 className={styles.label}>Hello</h3>
            {site.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>

          {lists.map((list, i) => (
            <Reveal key={list.title} delay={0.14 + i * 0.05}>
              <h3 className={styles.label}>{list.title}</h3>
              <ul className={styles.items}>
                {list.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}

          <Reveal delay={0.18} className={styles.tools}>
            <h3 className={styles.label}>Tools</h3>
            <ToolsMarquee tools={site.tools} />
          </Reveal>

          <Reveal delay={0.22}>
            <h3 className={styles.label}>Currently</h3>
            <ul className={styles.items}>
              {site.now.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
