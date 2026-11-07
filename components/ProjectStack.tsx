"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { projects, yearRange } from "@/data/projects";
import { pagePositionOf, scrollPageTo } from "@/lib/smoothScroll";
import { ProjectBlock } from "./ProjectBlock";
import styles from "./ProjectStack.module.css";

/** Jumps land with the block just under the top bar (px). */
const JUMP_OFFSET_PX = 96;

/** Distance from a box to a line across the screen (0 when the line runs through it). */
const distanceTo = (rect: DOMRect, line: number) => (line < rect.top ? rect.top - line : line > rect.bottom ? line - rect.bottom : 0);

/** The block nearest the middle of the screen, or -1 while the first is still below the middle. */
function useCurrentProject() {
  const [current, setCurrent] = useState(-1);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const middle = window.innerHeight / 2;
      const rects = projects.map((project) => document.getElementById(`project-${project.slug}`)?.getBoundingClientRect());
      if (!rects[0] || rects[0].top > middle) return setCurrent(-1);
      let nearest = 0;
      rects.forEach((rect, index) => {
        const best = rects[nearest];
        if (rect && best && distanceTo(rect, middle) < distanceTo(best, middle)) nearest = index;
      });
      setCurrent(nearest);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return current;
}

/**
 * A frosted pill at the top of the screen naming the project in view. It opens a list to jump to
 * any of them; Esc or a click elsewhere closes it.
 */
function ProjectPill({ current }: { current: number }) {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const pillRef = useRef<HTMLDivElement>(null);
  const label = current >= 0 ? projects[current].title : "All projects";

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!pillRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("pointerdown", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const jumpTo = (slug: string) => {
    const block = document.getElementById(`project-${slug}`);
    if (block) scrollPageTo(pagePositionOf(block) - JUMP_OFFSET_PX);
    setOpen(false);
  };

  return (
    <div ref={pillRef} className={styles.pill}>
      <button type="button" className={styles.pillButton} aria-expanded={open} aria-controls="project-list" onClick={() => setOpen(!open)}>
        <span className={styles.count}>{current >= 0 ? String(current + 1).padStart(2, "0") : "—"}</span>
        <span className={styles.pillLabel}>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={label}
              className={styles.pillName}
              initial={reduceMotion ? { opacity: 0 } : { y: "110%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { y: "-110%", opacity: 0 }}
              transition={{ type: "spring", bounce: 0.15, duration: 0.45 }}
            >
              {label}
            </motion.span>
          </AnimatePresence>
        </span>
        <span className={styles.chevron} data-open={open} aria-hidden="true">
          ⌄
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            id="project-list"
            className={styles.list}
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ type: "spring", bounce: 0.1, duration: 0.35 }}
          >
            {projects.map((project, index) => (
              <li key={project.slug}>
                <button type="button" className={styles.listItem} aria-current={index === current} onClick={() => jumpTo(project.slug)}>
                  <span className={styles.swatch} style={{ background: project.palette[0] }} aria-hidden="true" />
                  <span>{project.title}</span>
                  <span className={styles.listMeta}>{project.category.split(" — ")[0]}</span>
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * The Projects page: every project as a block of tiles, stacked down the page. The one in the middle
 * of the screen is in full colour; the pill at the top names it and jumps between them.
 */
export function ProjectStack() {
  const current = useCurrentProject();

  return (
    <div className={styles.page}>
      <ProjectPill current={current} />

      <header className={`container ${styles.header}`}>
        <h1 className={styles.heading}>
          <span className="eyebrow">Projects · {String(projects.length).padStart(2, "0")}</span>{" "}
          <span className={styles.headline}>
            Selected work, <span className="serif">{yearRange()}</span>
          </span>
        </h1>
        <p className={styles.intro}>Brand identities, apps and illustration. Scroll through them, or jump to one from the top.</p>
      </header>

      <div className={`container ${styles.stack}`}>
        {projects.map((project, index) => (
          <ProjectBlock key={project.slug} project={project} index={index} />
        ))}
      </div>
    </div>
  );
}
