"use client";

import Link from "next/link";
import { useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { featuredProjects } from "@/data/projects";
import { clamp, projectMomentum } from "@/lib/motion";
import { Cover } from "./Cover";
import styles from "./FeaturedCarousel.module.css";

const DRAG_THRESHOLD_PX = 10;
const VELOCITY_WINDOW_MS = 100;
const pad = (n: number) => String(n).padStart(2, "0");

type DragState = {
  startX: number;
  startScroll: number;
  moved: boolean;
  samples: { x: number; t: number }[];
};

/** Distance between snap points: one card plus the gap. */
function measureStep(scroller: HTMLElement): number {
  const card = scroller.firstElementChild as HTMLElement | null;
  if (!card) return 0;
  return card.offsetWidth + (parseFloat(getComputedStyle(scroller).columnGap) || 0);
}

/** Pointer velocity in px/s over the last few moves. */
function releaseVelocity(samples: DragState["samples"]): number {
  const first = samples[0];
  const last = samples[samples.length - 1];
  const seconds = (last.t - first.t) / 1000;
  return seconds > 0 ? (last.x - first.x) / seconds : 0;
}

export function FeaturedCarousel() {
  const scrollerRef = useRef<HTMLUListElement>(null);
  const dragRef = useRef<DragState | null>(null);
  const suppressClickRef = useRef(false);
  const reduceMotion = useReducedMotion();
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

  // Keep the counter and arrows in sync with native scrolling (trackpad, touch, keyboard).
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

  // Mouse drag-to-scroll; touch and trackpads already scroll natively.
  const handlePointerDown = (event: PointerEvent<HTMLUListElement>) => {
    suppressClickRef.current = false;
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    dragRef.current = {
      startX: event.clientX,
      startScroll: event.currentTarget.scrollLeft,
      moved: false,
      samples: [{ x: event.clientX, t: event.timeStamp }],
    };
  };

  const handlePointerMove = (event: PointerEvent<HTMLUListElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const dx = event.clientX - drag.startX;
    if (!drag.moved) {
      if (Math.abs(dx) < DRAG_THRESHOLD_PX) return;
      drag.moved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      event.currentTarget.dataset.dragging = "true";
    }
    event.currentTarget.scrollLeft = drag.startScroll - dx;
    drag.samples = [...drag.samples, { x: event.clientX, t: event.timeStamp }].filter(
      (sample) => event.timeStamp - sample.t <= VELOCITY_WINDOW_MS,
    );
  };

  const handlePointerEnd = (event: PointerEvent<HTMLUListElement>) => {
    const drag = dragRef.current;
    dragRef.current = null;
    if (!drag?.moved) return;
    const scroller = event.currentTarget;
    delete scroller.dataset.dragging;
    suppressClickRef.current = true;
    // Project the flick forward, then settle on the card nearest where it would stop.
    const projected = scroller.scrollLeft + projectMomentum(-releaseVelocity(drag.samples));
    const step = measureStep(scroller);
    if (step) goTo(Math.round(projected / step));
  };

  // A drag that ends over a card must not also open it.
  const swallowClickAfterDrag = (event: MouseEvent) => {
    if (!suppressClickRef.current) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClickRef.current = false;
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

      <ul
        ref={scrollerRef}
        className={styles.track}
        aria-roledescription="carousel"
        aria-label="Selected work"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onClickCapture={swallowClickAfterDrag}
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
