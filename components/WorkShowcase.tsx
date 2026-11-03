"use client";

import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef, useState, type CSSProperties } from "react";
import { featuredProjects, launchOf, type Project } from "@/data/projects";
import { clamp, spring } from "@/lib/motion";
import { Disc } from "./Disc";
import { DiscDoodles } from "./Doodles";
import styles from "./WorkShowcase.module.css";

const pad = (n: number) => String(n).padStart(2, "0");

/** Discs fade out once they are this many projects away from centre. */
const FLOW_FADE_AT = 2.2;
/** Numbers shown under the stream, like the press quotes under a film. */
const HIGHLIGHT_COUNT = 2;

function metaRows(project: Project) {
  return [
    { label: "Category", value: project.category },
    { label: "Role", value: project.role },
    { label: "Team", value: project.team },
    { label: "Launch", value: launchOf(project) },
    ...(project.awards.length > 0 ? [{ label: "Recognition", value: project.awards.join("\n") }] : []),
    { label: "Tools", value: project.tools.join("\n") },
  ];
}

/** The project's headline numbers, or its summary when it has none. */
function Highlights({ project }: { project: Project }) {
  if (project.metrics.length === 0) {
    return <p className={styles.summary}>&ldquo;{project.summary}&rdquo;</p>;
  }
  return (
    <ul className={styles.highlights}>
      {project.metrics.slice(0, HIGHLIGHT_COUNT).map((metric) => (
        <li key={metric.label}>
          <span className={styles.highlightValue}>{metric.value}</span>
          <span className={styles.highlightLabel}>{metric.label}</span>
        </li>
      ))}
    </ul>
  );
}

type FlowCardProps = {
  project: Project;
  index: number;
  count: number;
  progress: MotionValue<number>;
  reduceMotion: boolean;
};

/**
 * One project's disc in the stream. Its place is read straight from scroll progress, so the
 * stream moves exactly with the page and reverses when scrolling back: upcoming discs wait at
 * the lower left, the current one rests at centre, and past ones drift off to the upper right.
 */
function FlowCard({ project, index, count, progress, reduceMotion }: FlowCardProps) {
  // Distance from centre, in projects: negative is upcoming, positive is past. CSS turns it into
  // movement (see .flowCard), so each breakpoint can choose its own path.
  // The first project rests at centre when the section arrives, the last when it leaves.
  const distance = useTransform(progress, (p) => p * Math.max(count - 1, 1) - index);
  const opacity = useTransform(distance, (d) =>
    reduceMotion ? clamp(1.5 - Math.abs(d) * 2, 0, 1) : clamp(FLOW_FADE_AT - Math.abs(d), 0, 1),
  );
  // The disc nearest the centre sits on top, overlapping its neighbours on both sides.
  const zIndex = useTransform(distance, (d) => Math.round(count * 10 - Math.abs(d) * 10));

  return (
    <motion.div
      className={styles.flowCard}
      style={{ "--d": distance, opacity, zIndex } as unknown as CSSProperties}
    >
      <Link href={`/work/${project.slug}`} className={styles.cardLink} aria-label={`Open ${project.title}`}>
        <Disc project={project} sizes="(max-width: 1023px) 80vw, 36vw" priority={index === 0} />
        <DiscDoodles className={styles.doodles} />
      </Link>
    </motion.div>
  );
}

/**
 * Pinned "Selected work", laid out like a film catalogue: as the page scrolls, the section
 * stays put while a stream of project discs drifts through it on a diagonal. Top left, the
 * current project's title over a ruled table of details; below the stream, its headline numbers.
 */
export function WorkShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion() ?? false;
  const [index, setIndex] = useState(0);
  const count = featuredProjects.length;
  const active = featuredProjects[index];

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    // Same timing as the stream: whichever disc is nearest the centre is the current project.
    setIndex(clamp(Math.round(progress * (count - 1)), 0, count - 1));
  });

  return (
    <section
      id="work"
      ref={sectionRef}
      className={styles.section}
      style={{ "--count": count } as CSSProperties}
      aria-labelledby="work-title"
    >
      <div className={styles.pin}>
        <div className={styles.flow}>
          {featuredProjects.map((project, i) => (
            <FlowCard
              key={project.slug}
              project={project}
              index={i}
              count={count}
              progress={scrollYProgress}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>

        <div className={`container ${styles.overlay}`}>
          <div className={styles.details}>
            <h2 id="work-title" className={styles.eyebrow}>
              Selected work
              <span aria-live="polite">
                {pad(index + 1)} / {pad(count)}
              </span>
            </h2>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.slug}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={spring.snappy}
              >
                <Link href={`/work/${active.slug}`} className={styles.title}>
                  {active.title}
                </Link>
                <dl className={styles.meta}>
                  {metaRows(active).map((row) => (
                    <div key={row.label}>
                      <dt>{row.label}</dt>
                      <dd>{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </motion.div>
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.slug}
              className={styles.bottom}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={spring.snappy}
            >
              <Highlights project={active} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
