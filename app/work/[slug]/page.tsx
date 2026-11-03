import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppScreens } from "@/components/AppScreens";
import { Cover } from "@/components/Cover";
import { Reveal } from "@/components/Reveal";
import { findProject, nextProject, projects } from "@/data/projects";
import styles from "./page.module.css";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = findProject((await params).slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) notFound();
  const next = nextProject(slug);

  const meta = [
    { label: "Client", value: project.client },
    { label: "Role", value: project.role },
    { label: "Year", value: String(project.year) },
    { label: "Team", value: project.team },
    { label: "Tools", value: project.tools.join(", ") },
  ];

  return (
    <article>
      <header className={`container ${styles.header}`}>
        <Link href="/#work" className={styles.back}>
          ← All work
        </Link>
        <Reveal>
          <p className="eyebrow">{project.category}</p>
          <h1 className={styles.title}>{project.title}</h1>
          <p className={styles.summary}>{project.summary}</p>
          {project.link && (
            <a href={project.link.href} target="_blank" rel="noreferrer" className={styles.visit}>
              {project.link.label} <span aria-hidden="true">↗</span>
            </a>
          )}
        </Reveal>
        <Reveal delay={0.08}>
          <dl className={styles.meta}>
            {meta.map((item) => (
              <div key={item.label}>
                <dt className="eyebrow">{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </header>

      <Reveal className="container">
        <Cover
          project={project}
          image={project.image}
          className={styles.hero}
          label={project.awards[0]}
          sizes="(max-width: 1440px) 100vw, 90rem"
          priority
        />
      </Reveal>

      {project.screens && project.screens.length > 0 && (
        <AppScreens screens={project.screens} flows={project.flows} caption={project.screensCaption} />
      )}

      <div className={`container ${styles.body}`}>
        <Reveal className={styles.block}>
          <h2 className="eyebrow">The challenge</h2>
          <p className={styles.lead}>{project.challenge}</p>
        </Reveal>

        <Reveal className={styles.block}>
          <h2 className="eyebrow">Approach</h2>
          <ol className={styles.steps}>
            {project.approach.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </Reveal>

        {project.gallery && project.gallery.length > 0 && (
          <Reveal className={project.gallery.length === 1 ? `${styles.gallery} ${styles.single}` : styles.gallery}>
            {project.gallery.map((image, i) => (
              <Cover
                key={image.src}
                project={i % 2 ? project : { ...project, palette: [project.palette[1], project.palette[0]] }}
                image={image}
                className={styles.galleryItem}
                sizes="(max-width: 760px) 90vw, 45rem"
                natural
              />
            ))}
          </Reveal>
        )}

        <Reveal className={styles.block}>
          <h2 className="eyebrow">Outcome</h2>
          <p className={styles.lead}>{project.outcome}</p>
        </Reveal>

        {project.metrics.length > 0 && (
          <Reveal>
            <ul className={styles.metrics}>
              {project.metrics.map((metric) => (
                <li key={metric.label}>
                  <span className={styles.metricValue}>{metric.value}</span>
                  <span className="muted">{metric.label}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>

      <Link href={`/work/${next.slug}`} className={`container ${styles.next}`}>
        <span className="eyebrow">Next project</span>
        <span className={styles.nextTitle}>
          {next.title} <span aria-hidden="true">→</span>
        </span>
      </Link>
    </article>
  );
}
