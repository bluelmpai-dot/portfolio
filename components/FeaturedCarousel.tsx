"use client";

import Link from "next/link";
import { animate, motion, useMotionValue, useReducedMotion, type PanInfo } from "motion/react";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { featuredProjects } from "@/data/projects";
import { clamp, projectMomentum, spring } from "@/lib/motion";
import { Cover } from "./Cover";
import styles from "./FeaturedCarousel.module.css";

const RUBBER_BAND = 0.12;
const pad = (n: number) => String(n).padStart(2, "0");

export function FeaturedCarousel() {
  const x = useMotionValue(0);
  const reduceMotion = useReducedMotion();
  const firstCardRef = useRef<HTMLLIElement>(null);
  const draggedRef = useRef(false);
  const [step, setStep] = useState(0);
  const [index, setIndex] = useState(0);
  const lastIndex = featuredProjects.length - 1;

  // Card width + gap; re-measured on resize so snap points stay true.
  useEffect(() => {
    const card = firstCardRef.current;
    if (!card) return;
    const measure = () => {
      const gap = parseFloat(getComputedStyle(card.parentElement as HTMLElement).columnGap) || 0;
      setStep(card.offsetWidth + gap);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (step) x.set(-index * step);
    // Only re-snap when the geometry changes, not on every index change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  const goTo = useCallback(
    (target: number, velocity = 0) => {
      const next = clamp(target, 0, lastIndex);
      setIndex(next);
      // Bounce only when a flick carried momentum into the snap.
      const transition = velocity && !reduceMotion ? { ...spring.momentum, velocity } : spring.default;
      animate(x, -next * step, transition);
    },
    [lastIndex, reduceMotion, step, x],
  );

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (!step) return;
    const projected = x.get() + projectMomentum(info.velocity.x);
    goTo(Math.round(-projected / step), info.velocity.x);
  };

  // A drag that ends over a card must not also open it.
  const swallowClickAfterDrag = (event: MouseEvent) => {
    if (!draggedRef.current) return;
    event.preventDefault();
    event.stopPropagation();
    draggedRef.current = false;
  };

  return (
    <section id="work" className={`section ${styles.section}`} aria-labelledby="featured-title">
      <div className={`container ${styles.header}`}>
        <div>
          <p className="eyebrow">Selected work</p>
          <h2 id="featured-title" className="h2">
            Things I&apos;m <span className="serif">proud</span> of
          </h2>
        </div>
        <div className={styles.controls}>
          <span className={styles.counter} aria-live="polite">
            {pad(index + 1)} <span className="muted">/ {pad(lastIndex + 1)}</span>
          </span>
          <button type="button" className={styles.arrow} onClick={() => goTo(index - 1)} disabled={index === 0} aria-label="Previous project">
            ←
          </button>
          <button type="button" className={styles.arrow} onClick={() => goTo(index + 1)} disabled={index === lastIndex} aria-label="Next project">
            →
          </button>
        </div>
      </div>

      <div className={`container ${styles.viewport}`} aria-roledescription="carousel">
        <motion.ul
          className={styles.track}
          style={{ x }}
          drag="x"
          dragConstraints={{ left: -lastIndex * step, right: 0 }}
          dragElastic={RUBBER_BAND}
          dragMomentum={false}
          onDragStart={() => (draggedRef.current = true)}
          onDragEnd={handleDragEnd}
          onClickCapture={swallowClickAfterDrag}
        >
          {featuredProjects.map((project, i) => (
            <li
              key={project.slug}
              ref={i === 0 ? firstCardRef : undefined}
              className={styles.card}
              data-active={i === index}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${lastIndex + 1}`}
            >
              <Link href={`/work/${project.slug}`} className={styles.link} draggable={false} onFocus={() => goTo(i)}>
                <Cover
                  project={project}
                  image={project.image}
                  className={styles.cover}
                  label={project.awards[0]}
                  sizes="(max-width: 720px) 72vw, 36rem"
                  priority={i === 0}
                />
                <div className={styles.caption}>
                  <span className="eyebrow">{project.category}</span>
                  <h3 className={styles.title}>{project.title}</h3>
                  <p className="muted">{project.summary}</p>
                </div>
              </Link>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
