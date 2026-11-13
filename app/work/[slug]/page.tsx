import { PageTransition } from "@/components/shell/PageTransition";
import type { Metadata } from "next";
import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cover } from "@/components/Cover";
import { Reveal } from "@/components/Reveal";
import { Scramble } from "@/components/shell/Scramble";
import { findProject, nextProject, projects, type Project, type ProjectImage } from "@/data/projects";
import styles from "./page.module.css";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = findProject((await params).slug);
  return project ? { title: `${project.title} · Lwin Min Paing`, description: project.summary } : {};
}

/** A title on two lines, broken before its last word. */
function titleLines(title: string): string[] {
  const words = title.split(" ");
  return words.length === 1 ? [title] : [words.slice(0, -1).join(" "), words[words.length - 1]];
}

/** Every still of the project after its cover, each once: the showcase's images, or the gallery. */
function stills(project: Project): ProjectImage[] {
  const fromShowcase = project.showcase?.flatMap((slide) => (slide.kind === "image" ? [slide.image] : []));
  const all = fromShowcase ?? project.gallery ?? [];
  const seen = new Set([project.image?.src]);
  return all.filter((image) => !seen.has(image.src) && seen.add(image.src));
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) notFound();
  const next = nextProject(slug);
  const gallery = stills(project);
  const number = String(projects.indexOf(project) + 1).padStart(3, "0");

  return (
    <PageTransition>
      <article className={styles.project}>
        <header className={styles.head}>
          <h1 className={`mega ${styles.title}`}>
            {titleLines(project.title).map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h1>
          <div className={`label ${styles.meta}`}>
            <Scramble text={project.category} />
            <span>({number})</span>
            <span>©{project.year}</span>
          </div>
        </header>

        <ViewTransition name={`cover-${project.slug}`} share="cover-morph" default="none">
          <Cover project={project} image={project.image} className={styles.cover} sizes="100vw" priority />
        </ViewTransition>

        <section className={styles.spec}>
          <div>
            <h2 className="label">
              <Scramble text="Features" />
            </h2>
            <ul className={styles.features}>
              <li>{project.role}</li>
              <li>{project.client}</li>
              <li>{project.team}</li>
              {project.tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="label">
              <Scramble text="Description" />
            </h2>
            <p className={styles.big}>{project.summary}</p>
            {project.link && (
              <a href={project.link.href} target="_blank" rel="noreferrer" className={`label ${styles.out}`}>
                {project.link.label} ↗
              </a>
            )}
          </div>
        </section>

        {gallery.length > 0 && (
          <ul className={styles.gallery}>
            {gallery.map((image) => (
              <Reveal as="li" key={image.src} className={image.width > image.height * 1.2 ? styles.wide : undefined}>
                <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(max-width: 760px) 100vw, 50vw" />
              </Reveal>
            ))}
          </ul>
        )}

        {project.screens && project.screens.length > 0 && (
          <section className={styles.screens} aria-label="App screens">
            <h2 className="label">
              <Scramble text="App screens" />
            </h2>
            <ul>
              {project.screens.map((screen) => (
                <li key={screen.src}>
                  <Image src={screen.src} alt={screen.alt} width={1170} height={2532} sizes="(max-width: 760px) 60vw, 18rem" />
                  <span className="label">{screen.label}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className={styles.story}>
          <Reveal className={styles.block}>
            <h2 className="label">
              <Scramble text="Challenge" />
            </h2>
            <p className={styles.big}>{project.challenge}</p>
          </Reveal>
          <Reveal className={styles.block}>
            <h2 className="label">
              <Scramble text="Solution" />
            </h2>
            <ol className={styles.steps}>
              {project.approach.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </Reveal>
          <Reveal className={styles.block}>
            <h2 className="label">
              <Scramble text="Outcome" />
            </h2>
            <p className={styles.big}>{project.outcome}</p>
            {project.metrics.length > 0 && (
              <ul className={styles.metrics}>
                {project.metrics.map((metric) => (
                  <li key={metric.label}>
                    <span className="mega">{metric.value}</span>
                    <span className="label">{metric.label}</span>
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        </section>

        <Link href={`/work/${next.slug}`} className={styles.next}>
          <span className="label">
            <Scramble text="Next project" />
          </span>
          <span className={`mega ${styles.nextTitle}`}>
            {titleLines(next.title).map((line) => (
              <span key={line}>{line}</span>
            ))}
          </span>
          <span className="label">{next.category}</span>
        </Link>
      </article>
    </PageTransition>
  );
}
