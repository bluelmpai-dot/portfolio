"use client";

import Image from "next/image";
import Link from "next/link";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { launchOf, showcaseFor, type Project, type ShowcaseSlide } from "@/data/projects";
import { T, type Localized } from "@/lib/i18n";
import { scrollPageTo } from "@/lib/smoothScroll";
import { Cover } from "./Cover";
import styles from "./CaseShowcase.module.css";

const SLIDE_SIZES = "(max-width: 1023px) 100vw, 60vw";
const PHONE_SIZES = "(max-width: 1023px) 30vw, 16vw";
const THUMB_SIZES = "6rem";
/** A slide counts as "current" while it crosses the middle band of the viewport. */
const ACTIVE_BAND = "-45% 0px -45% 0px";

function metaRows(project: Project): { label: Localized; value: Localized }[] {
  const plain = (text: string): Localized => ({ en: text, my: text });
  return [
    { label: { en: "About", my: "အကြောင်း" }, value: project.summary },
    { label: { en: "Client", my: "Client" }, value: project.client },
    { label: { en: "Team", my: "အဖွဲ့" }, value: project.team },
    { label: { en: "Role", my: "တာဝန်" }, value: project.role },
    { label: { en: "Launch", my: "ထုတ်ဝေချိန်" }, value: launchOf(project) },
    ...(project.awards.length > 0 ? [{ label: { en: "Recognition", my: "ဆုများ" }, value: plain(project.awards.join("\n")) }] : []),
    { label: { en: "Tools", my: "Tool များ" }, value: plain(project.tools.join(", ")) },
  ];
}

function Slide({ slide, project }: { slide: ShowcaseSlide; project: Project }) {
  if (slide.kind === "phones") {
    const [base, glow] = project.palette;
    return (
      <div className={styles.phones} style={{ "--c1": base, "--c2": glow } as CSSProperties}>
        {slide.screens.map((screen) => (
          <div key={screen.src} className={styles.phone}>
            <Image src={screen.src} alt={screen.alt} fill sizes={PHONE_SIZES} className={styles.fill} />
          </div>
        ))}
      </div>
    );
  }
  const { image } = slide;
  if (image.fit === "contain") {
    return <Cover project={project} image={image} className={styles.containFrame} sizes={SLIDE_SIZES} />;
  }
  return (
    <div className={styles.frame} style={{ aspectRatio: `${image.width} / ${image.height}` }}>
      <Image src={image.src} alt={image.alt} fill sizes={SLIDE_SIZES} className={styles.fill} />
    </div>
  );
}

function thumbSource(slide: ShowcaseSlide): string {
  return slide.kind === "phones" ? slide.screens[0].src : slide.image.src;
}

/**
 * Case study opening: details pinned on the left, large showcase frames scrolling in the middle,
 * and a thumbnail strip on the right that tracks the current frame and jumps to any of them.
 */
export function CaseShowcase({ project }: { project: Project }) {
  const slides = showcaseFor(project);
  const slideRefs = useRef<(HTMLElement | null)[]>([]);
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry) => setActive(Number((entry.target as HTMLElement).dataset.index)));
      },
      { rootMargin: ACTIVE_BAND },
    );
    slideRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [slides.length]);

  // Centre the chosen frame in the viewport (through the smooth scroller when it is running).
  const jumpTo = (index: number) => {
    const slide = slideRefs.current[index];
    if (!slide) return;
    const rect = slide.getBoundingClientRect();
    const target = window.scrollY + rect.top - Math.max(0, (window.innerHeight - rect.height) / 2);
    scrollPageTo(Math.max(0, target), { immediate: Boolean(reduceMotion) });
  };

  return (
    <section className={styles.showcase} aria-labelledby="case-title">
      <aside className={styles.info}>
        <div className={styles.sticky}>
          <Link href="/#work" className={styles.back}>
            ← <T en="All work" my="လက်ရာအားလုံး" />
          </Link>
          <div>
            <p className="eyebrow">
              <T {...project.category} />
            </p>
            <h1 id="case-title" className={styles.title}>
              {project.title}
            </h1>
          </div>
          <dl className={styles.meta}>
            {metaRows(project).map((row) => (
              <div key={row.label.en}>
                <dt>
                  <T {...row.label} />
                </dt>
                <dd>
                  <T {...row.value} />
                </dd>
              </div>
            ))}
          </dl>
          {project.link && (
            <a href={project.link.href} target="_blank" rel="noreferrer" className={styles.visit}>
              <T {...project.link.label} /> <span aria-hidden="true">→</span>
            </a>
          )}
        </div>
      </aside>

      <div className={styles.slides}>
        {slides.map((slide, i) => (
          <figure
            key={`${slide.kind}-${i}`}
            ref={(el) => {
              slideRefs.current[i] = el;
            }}
            data-index={i}
            className={styles.slide}
          >
            <Slide slide={slide} project={project} />
            {slide.kind === "phones" && <figcaption className={styles.caption}>
                <T {...slide.label} />
              </figcaption>}
          </figure>
        ))}
      </div>

      {slides.length > 1 && (
        <nav className={styles.thumbs} aria-label="Showcase images">
          <div className={styles.thumbList}>
            {slides.map((slide, i) => (
              <button
                key={`thumb-${i}`}
                type="button"
                className={styles.thumb}
                aria-label={`Show image ${i + 1} of ${slides.length}`}
                aria-current={i === active ? "true" : undefined}
                onClick={() => jumpTo(i)}
              >
                <Image src={thumbSource(slide)} alt="" fill sizes={THUMB_SIZES} className={styles.fill} />
              </button>
            ))}
          </div>
        </nav>
      )}
    </section>
  );
}
