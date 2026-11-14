import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cover } from "@/components/Cover";
import { PageTransition } from "@/components/shell/PageTransition";
import { ScreenGrid } from "@/components/works/ScreenGrid";
import { projectTags } from "@/components/works/WorkGrid";
import { site } from "@/data/site";
import { findProject, nextProject, previousProject, projects, type Project, type ProjectImage } from "@/data/projects";
import styles from "./page.module.css";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = findProject((await params).slug);
  return project ? { title: `${project.title} · ${site.name}`, description: project.summary } : {};
}

/** The page's hero: the photo used on the project's card where there is one, else its cover. */
function heroOf(project: Project): { image?: ProjectImage; palette: readonly [string, string] } {
  return project.portrait ?? { image: project.image, palette: project.palette };
}

/**
 * Every picture of the project except the hero, each once: the showcase's images, or the cover
 * then the gallery. When the card photo is the hero, the cover becomes the first of these.
 */
function stills(project: Project, heroSrc: string | undefined): ProjectImage[] {
  const fromShowcase = project.showcase?.flatMap((slide) => (slide.kind === "image" ? [slide.image] : []));
  const fromGallery = [...(project.image ? [project.image] : []), ...(project.gallery ?? [])];
  const seen = new Set([heroSrc]);
  return (fromShowcase ?? fromGallery).filter((image) => !seen.has(image.src) && seen.add(image.src));
}

const isTall = (image: ProjectImage) => image.height > image.width * 1.05;

/** Groups the stills into rows: two tall pictures in a row side by side, anything else alone. */
function toRows(images: ProjectImage[]): ProjectImage[][] {
  return images.reduce<ProjectImage[][]>((rows, image) => {
    const last = rows.at(-1);
    return last?.length === 1 && isTall(last[0]) && isTall(image)
      ? [...rows.slice(0, -1), [last[0], image]]
      : [...rows, [image]];
  }, []);
}

/** One row of stills: a pair side by side, a wide picture across the column, a lone tall one narrower. */
function Stills({ row }: { row: ProjectImage[] }) {
  const single = row.length === 1;
  const className = single ? (isTall(row[0]) ? styles.tall : styles.still) : styles.pair;
  return (
    <div className={className} data-reveal>
      {row.map((image) => (
        <Image
          key={image.src}
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={single ? "(max-width: 760px) 100vw, 65vw" : "(max-width: 760px) 50vw, 33vw"}
        />
      ))}
    </div>
  );
}

/** A short passage in the narrow reading column, with a quiet label above it. */
function Passage({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className={styles.text} data-reveal>
      <h2 className={styles.label}>{label}</h2>
      {children}
    </section>
  );
}

/** One way on from a project: the neighbour's name and picture, as one link. */
function Neighbour({ project, direction }: { project: Project; direction: "previous" | "next" }) {
  const hero = heroOf(project);
  const previous = direction === "previous";
  return (
    <Link href={`/work/${project.slug}`} className={styles.nextLink} data-direction={direction}>
      <Cover
        project={{ title: project.title, palette: hero.palette }}
        image={hero.image}
        className={styles.nextCover}
        sizes="(max-width: 760px) 50vw, 22rem"
      />
      <span className={styles.nextText}>
        <span className={styles.label}>{previous ? "Previous project" : "Next project"}</span>
        <span className={styles.nextTitle}>
          {previous && <span aria-hidden="true">← </span>}
          {project.title}
          {!previous && <span aria-hidden="true"> →</span>}
        </span>
      </span>
    </Link>
  );
}

/** The end of a project: the one before on the left, the one after on the right. */
function MoreProjects({ slug }: { slug: string }) {
  return (
    <nav className={styles.next} aria-label="More projects" data-reveal>
      <Neighbour project={previousProject(slug)} direction="previous" />
      <Neighbour project={nextProject(slug)} direction="next" />
    </nav>
  );
}

/**
 * A project, shown like a quiet case study: the hero in one rounded frame, a short introduction
 * with the facts, then the pictures one at a time with the story between them in a narrow column.
 */
export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) notFound();
  const hero = heroOf(project);
  const [firstRow, ...otherRows] = toRows(stills(project, hero.image?.src));
  const facts = [
    { label: "Year", value: String(project.year) },
    { label: "Services", value: projectTags(project).join(", ") },
    { label: "Role", value: project.role },
    { label: "Tools", value: project.tools.join(", ") },
    { label: "Context", value: `${project.client}, ${project.team.toLowerCase()}` },
  ];

  return (
    <PageTransition>
      <article className={styles.page}>
        <Cover
          project={{ title: project.title, palette: hero.palette }}
          image={hero.image}
          className={styles.hero}
          sizes="(max-width: 760px) 100vw, 65vw"
          priority
        />

        <header className={styles.text} data-reveal>
          <h1 className={styles.label}>{project.title}</h1>
          <p>{project.summary}</p>
          <dl className={styles.facts}>
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
            {project.link && (
              <div>
                <dt>Live</dt>
                <dd>
                  <a href={project.link.href} target="_blank" rel="noreferrer" className={styles.out}>
                    {project.link.label} ↗
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </header>

        {firstRow && <Stills row={firstRow} />}

        <Passage label="Challenge">
          <p>{project.challenge}</p>
        </Passage>

        {project.screens && project.screens.length > 0 && (
          <ScreenGrid screens={project.screens} caption={project.screensCaption} />
        )}

        {otherRows.map((row) => (
          <Stills key={row[0].src} row={row} />
        ))}

        <Passage label="Solution">
          {project.approach.map((step) => (
            <p key={step}>{step}</p>
          ))}
        </Passage>

        <Passage label="Outcome">
          <p>{project.outcome}</p>
          {project.metrics.length > 0 && (
            <dl className={`${styles.facts} ${styles.metrics}`}>
              {project.metrics.map((metric) => (
                <div key={metric.label}>
                  <dt>{metric.value}</dt>
                  <dd>{metric.label}</dd>
                </div>
              ))}
            </dl>
          )}
        </Passage>

        <MoreProjects slug={project.slug} />
      </article>
    </PageTransition>
  );
}
