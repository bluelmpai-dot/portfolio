import Image from "next/image";
import { site } from "@/data/site";
import { T } from "@/lib/i18n";
import { Reveal } from "./Reveal";
import { ToolsMarquee } from "./ToolsMarquee";
import styles from "./About.module.css";

const lists = [{ title: { en: "Capabilities", my: "လုပ်ဆောင်နိုင်မှုများ" }, items: site.services }];

/** Split the birth year around the avatar: "20" · face · "02". */
const [yearStart, yearEnd] = [String(site.born).slice(0, 2), String(site.born).slice(2)];

/**
 * About: a column of facts in the accent colour, the birth year set huge and faint around
 * the ink avatar and its speech box, then bio, capabilities, tools, a statement and what's next.
 */
export function About() {
  return (
    <section id="about" className={styles.about} aria-labelledby="about-title">
      <div className={`container ${styles.top}`}>
        <Reveal>
          <p className="eyebrow">
            <T en="About" my="အကြောင်း" />
          </p>
          <h2 id="about-title" className={styles.heading}>
            <span data-l="en">
              Rooted in <span className="serif">culture,</span> made for screens.
            </span>
            <span data-l="my" lang="my">
              ယဉ်ကျေးမှုမှ အမြစ်တွယ်၍ screen များအတွက် ဖန်တီးသည်။
            </span>
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <ul className={styles.facts}>
            {site.facts.map((fact) => (
              <li key={fact.en}>
                <T {...fact} />
              </li>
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
        <Reveal className={styles.bio}>
          <h3 className={styles.label}>
            <T en="Hello" my="မင်္ဂလာပါ" />
          </h3>
          {site.bio.map((paragraph) => (
            <p key={paragraph.en}>
              <T {...paragraph} />
            </p>
          ))}
        </Reveal>

        {lists.map((list, i) => (
          <Reveal key={list.title.en} delay={0.06 + i * 0.05}>
            <h3 className={styles.label}>
              <T {...list.title} />
            </h3>
            <ul className={styles.items}>
              {list.items.map((item) => (
                <li key={item.en}>
                  <T {...item} />
                </li>
              ))}
            </ul>
          </Reveal>
        ))}

        <Reveal delay={0.11} className={styles.tools}>
          <h3 className={styles.label}>
            <T en="Tools" my="အသုံးပြုသော Tool များ" />
          </h3>
          <ToolsMarquee tools={site.tools} />
        </Reveal>

        <Reveal delay={0.16} className={styles.statementWrap}>
          <p className={styles.statement}>
            <T {...site.statement} />
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <h3 className={styles.label}>
            <T en="Currently" my="လက်ရှိ" />
          </h3>
          <ul className={styles.items}>
            {site.now.map((item) => (
              <li key={item.en}>
                <T {...item} />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
