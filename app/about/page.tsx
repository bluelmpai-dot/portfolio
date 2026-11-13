import { PageTransition } from "@/components/shell/PageTransition";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { Scramble } from "@/components/shell/Scramble";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About · Lwin Min Paing",
  description: "About Lwin Min Paing, a design student from Myanmar at Multimedia University, Cyberjaya.",
};

const SOCIALS = site.socials.flatMap((group) => group.links);
/** The four lists under the introduction. */
const COLUMNS = [
  { title: "What I do", items: site.services },
  { title: "Tools", items: site.tools },
  { title: "Currently", items: site.now },
];

export default function AboutPage() {
  return (
    <PageTransition>
      <article>
        {/* Ink: hello, and one loud sentence broken up with printer's marks. */}
        <section className={styles.hello}>
          <p className="label">
            <Scramble text="Hello" />
          </p>
          <h1 className={`mega ${styles.statement}`}>
            <span>
              (Whe<i>*</i>)re <i>⤷</i>
            </span>
            <span>
              &ldquo;ideas&rdquo; <i>✽</i>
            </span>
            <span>
              become <i>./</i>
            </span>
            <span>
              bra<i>✦</i>nds <i>➵</i>
            </span>
            <span>&amp; screen(s).</span>
          </h1>
          <p className={`label ${styles.helloFoot}`}>
            <span>©{site.born}</span>
            <span>{site.location}</span>
            <span>(Scroll)</span>
          </p>
        </section>

        {/* Paper: who I am, beside a portrait. */}
        <section className={styles.about}>
          <div>
            <h2 className="label">
              <Scramble text="About me" />
            </h2>
            <p className={styles.big}>
              {site.name}© is {site.bio[0].replace(/^I'm /, "")} {site.intro}
            </p>
          </div>
          <Reveal className={styles.portrait}>
            <Image src="/lwin-portrait.jpg" alt={`Portrait of ${site.name}`} width={1500} height={2000} sizes="(max-width: 760px) 100vw, 34vw" />
          </Reveal>
        </section>

        <section className={styles.columns}>
          {COLUMNS.map((column) => (
            <Reveal key={column.title} className={styles.column}>
              <h2 className="label">
                <Scramble text={column.title} />
              </h2>
              <ul>
                {column.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
          <Reveal className={styles.column}>
            <h2 className="label">
              <Scramble text="Elsewhere" />
            </h2>
            <ul>
              {SOCIALS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noreferrer">
                    {link.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* The works as a ledger, the way a studio lists its awards. */}
        <section className={styles.ledger}>
          <header>
            <h2 className={`mega ${styles.ledgerTitle}`}>Works</h2>
            <span className={`mega ${styles.ledgerCount}`}>{String(projects.length).padStart(2, "0")}</span>
          </header>
          <ol>
            {projects.map((project) => (
              <li key={project.slug}>
                <Link href={`/work/${project.slug}`}>
                  <span className="label">{project.year}</span>
                  <span className={styles.ledgerName}>{project.title}</span>
                  <span className="label">{project.category}</span>
                  <span className="label">{project.role}</span>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        {/* Ink: the ways onward. */}
        <section className={styles.onward}>
          <p className="label">©{site.name}</p>
          <Link href="/contact" className={`mega ${styles.onwardLink}`}>
            Get in touch <i>⬏</i>
          </Link>
          <Link href="/work" className={`label ${styles.onwardSmall}`}>
            View all projects
          </Link>
        </section>
      </article>
    </PageTransition>
  );
}
