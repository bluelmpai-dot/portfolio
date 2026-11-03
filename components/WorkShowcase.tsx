"use client";

import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { featuredProjects, launchOf, type Project } from "@/data/projects";
import { clamp, spring } from "@/lib/motion";
import { Cover } from "./Cover";
import { Pencil } from "./Doodles";
import styles from "./WorkShowcase.module.css";

const pad = (n: number) => String(n).padStart(2, "0");
const CARD_TRAVEL_PX = 80;
const CARD_TILT_DEG = 16;

function metaRows(project: Project) {
  return [
    { label: "Team", value: project.team },
    { label: "Role", value: project.role },
    { label: "Launch", value: launchOf(project) },
    ...(project.awards.length > 0 ? [{ label: "Recognition", value: project.awards.join("\n") }] : []),
  ];
}

function Heading({ id }: { id?: string }) {
  return (
    <h2 id={id} className={styles.heading}>
      Things I&apos;m <span className="serif">proud</span>{" "}
      <span className={styles.nowrap}>
        of
        <Pencil className={styles.pencil} />
      </span>
    </h2>
  );
}

/**
 * Pinned "Selected work": as the page scrolls, the section stays put and steps through projects.
 * Left: details of the active project and a large counter. Centre: its cover, tilted in 3D.
 * Right: every project title, the active one in full ink and centred. Phones get a stacked list.
 */
export function WorkShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const listWrapRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [listOffset, setListOffset] = useState(0);
  const count = featuredProjects.length;
  const active = featuredProjects[index];

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    setIndex(clamp(Math.floor(progress * count), 0, count - 1));
  });

  // Keep the active title centred in the right-hand column.
  useLayoutEffect(() => {
    const wrap = listWrapRef.current;
    const item = itemRefs.current[index];
    if (!wrap || !item) return;
    setListOffset(wrap.clientHeight / 2 - (item.offsetTop + item.offsetHeight / 2));
  }, [index]);

  const travel = reduceMotion ? 0 : CARD_TRAVEL_PX;
  const tilt = reduceMotion ? 0 : CARD_TILT_DEG;

  return (
    <section
      id="work"
      ref={sectionRef}
      className={styles.section}
      style={{ "--count": count } as CSSProperties}
      aria-labelledby="work-title"
    >
      <div className={styles.pin}>
        <div className={`container ${styles.grid}`}>
          <div className={styles.left}>
            <div>
              <p className="eyebrow">Selected work</p>
              <Heading id="work-title" />
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.dl
                key={active.slug}
                className={styles.meta}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={spring.snappy}
              >
                {metaRows(active).map((row) => (
                  <div key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </motion.dl>
            </AnimatePresence>

            <p className={styles.counter} aria-live="polite">
              <span className={styles.number}>{pad(index + 1)}</span>
              <span className="muted">/{pad(count)}</span>
            </p>
          </div>

          <div className={styles.stage}>
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={active.slug}
                className={styles.card}
                initial={{ opacity: 0, y: travel, rotateX: -tilt }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: -travel, rotateX: tilt }}
                transition={spring.default}
              >
                <Link href={`/work/${active.slug}`} className={styles.cardLink} aria-label={`Open ${active.title}`}>
                  <Cover
                    project={active}
                    image={active.image}
                    className={styles.cover}
                    sizes="(max-width: 1440px) 45vw, 42rem"
                    priority={index === 0}
                  />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>

          <div ref={listWrapRef} className={styles.listWrap}>
            <motion.ol className={styles.list} animate={{ y: listOffset }} transition={spring.default}>
              {featuredProjects.map((project, i) => (
                <li
                  key={project.slug}
                  ref={(el) => {
                    itemRefs.current[i] = el;
                  }}
                  data-active={i === index}
                >
                  <Link href={`/work/${project.slug}`} className={styles.item}>
                    <span className={styles.itemCategory}>{project.category}</span>
                    <span className={styles.itemTitle}>{project.title}</span>
                    <span className={styles.itemDash} aria-hidden="true">
                      —
                    </span>
                    <span className={styles.itemSummary}>{project.summary}</span>
                  </Link>
                </li>
              ))}
            </motion.ol>
          </div>
        </div>
      </div>

      <div className={`container ${styles.mobile}`}>
        <p className="eyebrow">Selected work</p>
        <Heading />
        <ol className={styles.mobileList}>
          {featuredProjects.map((project, i) => (
            <li key={project.slug}>
              <Link href={`/work/${project.slug}`} className={styles.mobileCard}>
                <Cover project={project} image={project.image} className={styles.mobileCover} sizes="90vw" />
                <span className={styles.mobileNumber}>{pad(i + 1)}</span>
                <span className={styles.itemCategory}>{project.category}</span>
                <span className={styles.mobileTitle}>{project.title}</span>
                <span className="muted">{project.summary}</span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
