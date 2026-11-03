import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppScreens } from "@/components/AppScreens";
import { CaseShowcase } from "@/components/CaseShowcase";
import { Reveal } from "@/components/Reveal";
import { findProject, nextProject, projects } from "@/data/projects";
import { T } from "@/lib/i18n";
import styles from "./page.module.css";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = findProject((await params).slug);
  return project ? { title: project.title, description: project.summary.en } : {};
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) notFound();
  const next = nextProject(slug);

  return (
    <article>
      <CaseShowcase project={project} />

      {project.screens && project.screens.length > 0 && (
        <AppScreens screens={project.screens} flows={project.flows} caption={project.screensCaption} />
      )}

      <div className={`container ${styles.body}`}>
        <Reveal className={styles.block}>
          <h2 className="eyebrow">
            <T en="The challenge" my="စိန်ခေါ်မှု" />
          </h2>
          <p className={styles.lead}>
            <T {...project.challenge} />
          </p>
        </Reveal>

        <Reveal className={styles.block}>
          <h2 className="eyebrow">
            <T en="Approach" my="ချဉ်းကပ်ပုံ" />
          </h2>
          <ol className={styles.steps}>
            {project.approach.map((step) => (
              <li key={step.en}>
                <T {...step} />
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal className={styles.block}>
          <h2 className="eyebrow">
            <T en="Outcome" my="ရလဒ်" />
          </h2>
          <p className={styles.lead}>
            <T {...project.outcome} />
          </p>
        </Reveal>

        {project.metrics.length > 0 && (
          <Reveal>
            <ul className={styles.metrics}>
              {project.metrics.map((metric) => (
                <li key={metric.label.en}>
                  <span className={styles.metricValue}>{metric.value}</span>
                  <span className="muted">
                    <T {...metric.label} />
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>

      <Link href={`/work/${next.slug}`} className={`container ${styles.next}`}>
        <span className="eyebrow">
          <T en="Next project" my="နောက်ပရောဂျက်" />
        </span>
        <span className={styles.nextTitle}>
          {next.title} <span aria-hidden="true">→</span>
        </span>
      </Link>
    </article>
  );
}
