"use client";

import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useState, type PointerEvent } from "react";
import { projects, yearRange } from "@/data/projects";
import { T } from "@/lib/i18n";
import { followSpring, spring } from "@/lib/motion";
import { Cover } from "./Cover";
import { Reveal } from "./Reveal";
import styles from "./WorkIndex.module.css";

const PREVIEW_OFFSET_PX = 24;
const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";

function useFinePointer(): boolean {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const query = window.matchMedia(FINE_POINTER_QUERY);
    const update = () => setFine(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return fine;
}

export function WorkIndex() {
  const finePointer = useFinePointer();
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);

  // Independent X and Y springs so diagonal moves don't desync.
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, followSpring);
  const y = useSpring(pointerY, followSpring);

  const track = (event: PointerEvent) => {
    pointerX.set(event.clientX + PREVIEW_OFFSET_PX);
    pointerY.set(event.clientY + PREVIEW_OFFSET_PX);
  };

  const enter = (index: number, event: PointerEvent) => {
    track(event);
    // First entry: appear at the cursor instead of flying in from the last spot.
    if (active === null) {
      x.jump(pointerX.get());
      y.jump(pointerY.get());
    }
    setActive(index);
  };

  const showPreview = finePointer && active !== null;

  return (
    <section className="section container" aria-labelledby="index-title">
      <Reveal className={styles.header}>
        <h2 id="index-title" className="h2">
          <T en="Index" my="အညွှန်း" />
        </h2>
        <span className="muted">
          <T en={`${projects.length} projects, ${yearRange()}`} my={`ပရောဂျက် ${projects.length} ခု၊ ${yearRange()}`} />
        </span>
      </Reveal>

      <ol className={styles.list} onPointerLeave={() => setActive(null)}>
        {projects.map((project, i) => (
          <li key={project.slug}>
            <Link
              href={`/work/${project.slug}`}
              className={styles.row}
              onPointerMove={finePointer ? track : undefined}
              onPointerEnter={(event) => enter(i, event)}
              onFocus={() => setActive(null)}
            >
              <span className={styles.number}>{String(i + 1).padStart(2, "0")}</span>
              <span className={styles.title}>{project.title}</span>
              <span className={styles.category}>
                <T {...project.category} />
              </span>
              <span className={styles.year}>{project.year}</span>
              <span className={styles.arrow} aria-hidden="true">
                ↗
              </span>
            </Link>
          </li>
        ))}
      </ol>

      <motion.div className={styles.preview} style={{ x, y }} aria-hidden="true">
        <AnimatePresence>
          {showPreview && (
            <motion.div
              key="preview"
              className={styles.previewInner}
              initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.85, filter: "blur(8px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: reduceMotion ? 1 : 0.9, filter: "blur(6px)" }}
              transition={spring.snappy}
            >
              {projects.map((project, i) => (
                <motion.div
                  key={project.slug}
                  className={styles.previewLayer}
                  initial={false}
                  animate={{ opacity: i === active ? 1 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Cover project={project} image={project.image} className={styles.previewCover} sizes="20rem" />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
