"use client";

import Link from "next/link";
import { useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";
import { projects } from "@/data/projects";
import { Cover } from "./Cover";
import styles from "./WorkLoop.module.css";

/**
 * The work as a row of spines on a pinned stage. Scrolling opens one project at a time while the
 * others close to their vertical names.
 */
export function WorkLoop() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollXProgress } = useScroll({ target: ref, axis: "x", offset: ["start start", "end end"] });

  useMotionValueEvent(scrollXProgress, "change", (progress) => {
    setActive(Math.min(projects.length - 1, Math.floor(progress * projects.length)));
  });

  return (
    <section ref={ref} id="work" data-panel="Work" className={styles.work} style={{ "--count": projects.length } as React.CSSProperties} aria-label="Selected work">
      <div className={styles.pin}>
        {/* Outside the project links: an anchor can't sit inside another. */}
        <Link href="/work" className={`text-link ${styles.all}`}>
          All projects ›
        </Link>
        <ol className={styles.list}>
          {projects.map((project, index) => (
            <li key={project.slug} className={styles.item} data-active={index === active}>
              <Link href={`/work/${project.slug}`} className={styles.link}>
                <h2 className={styles.spine}>{project.title}</h2>
                <div className={styles.panel}>
                  <Cover
                    project={project}
                    image={project.image}
                    className={`${styles.cover} ${project.portrait ? styles.wideOnly : ""}`}
                    sizes="(max-width: 900px) 70vw, 60vw"
                  />
                  {project.portrait && (
                    <Cover
                      project={{ title: project.title, palette: project.portrait.palette }}
                      image={project.portrait.image}
                      className={`${styles.cover} ${styles.tallOnly}`}
                      sizes="70vw"
                    />
                  )}
                  <div className={styles.details}>
                    <p className={styles.number}>
                      ({String(index + 1).padStart(2, "0")}) · {project.year}
                    </p>
                    <p className={styles.category}>{project.category}</p>
                    <p className={styles.summary}>{project.summary}</p>
                    <span className={`button ${styles.view}`}>
                      View project <span aria-hidden="true">›</span>
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
