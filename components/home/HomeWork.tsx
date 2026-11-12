import Link from "next/link";
import type { CSSProperties } from "react";
import { projects } from "@/data/projects";
import { Cover } from "../Cover";
import { Display, Thin } from "./Display";
import styles from "./Home.module.css";

/** The thick frame around each card, in turn. */
const FRAME_COLOURS = ["#ffe59a", "#2f5bff", "#ff5a4f", "#ff8fd6", "#35c486", "#ff9a3d"];

/** Recent work as a stack: each framed card slides up and sticks a little lower than the last, so they pile up. */
export function HomeWork() {
  return (
    <section id="work" data-surface-zone className={`${styles.ink} ${styles.work}`} aria-labelledby="work-title">
      <Display id="work-title" kicker={<>Not to be missed. A pick of what I&apos;ve been making.</>}>
        Recent <Thin>work</Thin>
      </Display>

      <ol className={styles.stack}>
        {projects.map((project, index) => (
          <li
            key={project.slug}
            className={styles.card}
            style={{ "--i": index, "--frame": FRAME_COLOURS[index % FRAME_COLOURS.length] } as CSSProperties}
          >
            <Link href={`/work/${project.slug}`} className={styles.cardLink}>
              <Cover project={project} image={project.image} className={styles.cardCover} sizes="(max-width: 900px) 92vw, 60rem" />
              <span className={styles.cardMeta}>{project.category}</span>
              <span className={styles.cardTitle}>{project.title}</span>
            </Link>
          </li>
        ))}
      </ol>

      <Link href="/work" className="button">
        See all work
      </Link>
    </section>
  );
}
