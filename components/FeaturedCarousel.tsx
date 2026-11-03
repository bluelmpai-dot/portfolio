"use client";

import Link from "next/link";
import { useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { featuredProjects } from "@/data/projects";
import { clamp } from "@/lib/motion";
import { useDragScroll } from "@/lib/useDragScroll";
import { Cover } from "./Cover";
import { Pencil } from "./Doodles";
import styles from "./FeaturedCarousel.module.css";

const pad = (n: number) => String(n).padStart(2, "0");

/** Distance between snap points: one card plus the gap. */
function measureStep(scroller: HTMLElement): number {
  const card = scroller.firstElementChild as HTMLElement | null;
  if (!card) return 0;
  return card.offsetWidth + (parseFloat(getComputedStyle(scroller).columnGap) || 0);
}

export function FeaturedCarousel() {
  const scrollerRef = useRef<HTMLUListElement>(null);
  const reduceMotion = useReducedMotion() ?? false;
  const drag = useDragScroll(reduceMotion);
  const [index, setIndex] = useState(0);
  const lastIndex = featuredProjects.length - 1;

  const goTo = useCallback(
    (target: number) => {
      const scroller = scrollerRef.current;
      const step = scroller ? measureStep(scroller) : 0;
      if (!scroller || !step) return;
      scroller.scrollTo({ left: clamp(target, 0, lastIndex) * step, behavior: reduceMotion ? "auto" : "smooth" });
    },
    [lastIndex, reduceMotion],
  );

  // Keep the counter and arrows in sync with native scrolling (trackpad, touch, keyboard, drag).
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const step = measureStep(scroller);
      if (!step) return;
      const atEnd = scroller.scrollLeft >= scroller.scrollWidth - scroller.clientWidth - 2;
      setIndex(atEnd ? lastIndex : clamp(Math.round(scroller.scrollLeft / step), 0, lastIndex));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    scroller.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      scroller.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [lastIndex]);

  return (
    <section id="work" className={`section ${styles.section}`} aria-labelledby="featured-title">
      <div className={`container ${styles.header}`}>
        <div>
          <p className="eyebrow">Selected work</p>
          <h2 id="featured-title" className="h2">
            Things I&apos;m <span className="serif">proud</span>{" "}
            <span className={styles.nowrap}>
              of
              <Pencil className={styles.pencil} />
            </span>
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

      <ul
        ref={scrollerRef}
        className={`scroller ${styles.track}`}
        aria-roledescription="carousel"
        aria-label="Selected work"
        {...drag}
      >
        {featuredProjects.map((project, i) => (
          <li
            key={project.slug}
            className={styles.card}
            data-active={i === index}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${lastIndex + 1}`}
          >
            <Link href={`/work/${project.slug}`} className={styles.link} draggable={false}>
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
      </ul>
    </section>
  );
}
