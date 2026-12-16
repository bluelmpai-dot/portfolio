import Link from "next/link";
import type { CSSProperties } from "react";
import { type Project, projects } from "@/data/projects";
import { Cover } from "../Cover";
import styles from "./WorkGrid.module.css";

/** The disciplines each role covers, listed on a project page. */
const ROLE_TAGS: Record<string, string[]> = {
  "UI designer": ["UI Design"],
  "Designer & builder": ["UI Design", "Development"],
  "Brand designer": ["Visual Identity"],
  "Logo designer": ["Logo"],
  Illustrator: ["Illustration"],
};

export const projectTags = (project: Project) => ROLE_TAGS[project.role] ?? [project.role];

/** A rounded, upright card: the tall version of the artwork where there is one, the name beneath. */
function Card({ project, index }: { project: Project; index: number }) {
  const tall = project.portrait;
  return (
    <li className={styles.card} data-reveal style={{ "--reveal-delay": `${(index % 3) * 90}ms` } as CSSProperties}>
      <Link href={`/work/${project.slug}`} className={styles.cardLink}>
        <span className={styles.media} data-reveal="picture" style={{ "--reveal-delay": `${(index % 3) * 90}ms` } as CSSProperties}>
          <Cover
            project={tall ? { title: project.title, palette: tall.palette } : project}
            image={tall ? tall.image : project.image}
            className={styles.cover}
            sizes="(max-width: 760px) 100vw, 33vw"
            priority={index < 3}
          />
        </span>
        <span className={styles.name}>{project.title}</span>
        <span className={styles.what}>{project.category}</span>
      </Link>
    </li>
  );
}

/** "Selected Projects" with a note beside it, then every project as a card, three across. */
export function WorkGrid({
  headingLevel = 2,
  limit,
  showHead = true,
}: {
  headingLevel?: 1 | 2;
  limit?: number;
  /** Off on the Work page, whose opening line already names it. */
  showHead?: boolean;
}) {
  const shown = limit ? projects.slice(0, limit) : projects;
  const Heading = headingLevel === 1 ? "h1" : "h2";
  return (
    <section className={styles.work} id="work" aria-labelledby={showHead ? "work-heading" : undefined} aria-label={showHead ? undefined : "Projects"}>
      {showHead && (
        <header className={styles.head} data-reveal>
          <Heading id="work-heading" className="heading">
            Selected Projects
          </Heading>
          <p className={`heading ${styles.note}`}>Logos, brands and interfaces, {new Date().getFullYear()}</p>
        </header>
      )}
      <ul className={styles.grid}>
        {shown.map((project, index) => (
          <Card key={project.slug} project={project} index={index} />
        ))}
      </ul>
      {limit && limit < projects.length && (
        <p className={styles.all} data-reveal>
          <Link href="/work" className={`label ${styles.allLink}`}>
            See all {projects.length} projects <span aria-hidden="true">→</span>
          </Link>
        </p>
      )}
    </section>
  );
}
