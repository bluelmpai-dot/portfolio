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
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { featuredProjects, launchOf, type Project } from "@/data/projects";
import { T, type Localized } from "@/lib/i18n";
import { useLocale } from "@/lib/locale";
import { clamp, spring } from "@/lib/motion";
import { Cover } from "./Cover";
import { Pencil } from "./Doodles";
import styles from "./WorkShowcase.module.css";

const pad = (n: number) => String(n).padStart(2, "0");

/** Cards fade out once they are this many projects away from centre. */
const FLOW_FADE_AT = 2.2;

function metaRows(project: Project): { label: Localized; value: Localized }[] {
  const awards = project.awards.join("\n");
  return [
    { label: { en: "Team", my: "အဖွဲ့" }, value: project.team },
    { label: { en: "Role", my: "တာဝန်" }, value: project.role },
    { label: { en: "Launch", my: "ထုတ်ဝေချိန်" }, value: launchOf(project) },
    ...(project.awards.length > 0 ? [{ label: { en: "Recognition", my: "ဆုများ" }, value: { en: awards, my: awards } }] : []),
  ];
}

/** Three small colour squares from the project's palette, with ink between them. */
function Swatches({ project }: { project: Project }) {
  const [base, glow] = project.palette;
  return (
    <span className={styles.swatches} aria-hidden="true">
      {[glow, "#1d1d1f", base].map((colour) => (
        <span key={colour} style={{ background: colour }} />
      ))}
    </span>
  );
}

function Heading({ id }: { id?: string }) {
  return (
    <h2 id={id} className={styles.heading}>
      <span data-l="en">
        Things I&apos;m <span className="serif">proud</span>{" "}
        <span className={styles.nowrap}>
          of
          <Pencil className={styles.pencil} />
        </span>
      </span>
      <span data-l="my" lang="my">
        ဂုဏ်ယူမိတဲ့ လက်ရာများ
        <Pencil className={styles.pencil} />
      </span>
    </h2>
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
 * One project in the stream. Its place is read straight from scroll progress, so the stream
 * moves exactly with the page and reverses when scrolling back: upcoming cards wait in a fan
 * at the lower left, the current one rests at centre, and past ones drift off to the upper right.
 */
function FlowCard({ project, index, count, progress, reduceMotion }: FlowCardProps) {
  // Distance from centre, in projects: negative is upcoming, positive is past. CSS turns it into
  // movement (see .flowCard), so each breakpoint can choose its own path.
  // The first project rests at centre when the section arrives, the last when it leaves.
  const distance = useTransform(progress, (p) => p * Math.max(count - 1, 1) - index);
  const opacity = useTransform(distance, (d) =>
    reduceMotion ? clamp(1.5 - Math.abs(d) * 2, 0, 1) : clamp(FLOW_FADE_AT - Math.abs(d), 0, 1),
  );

  return (
    <motion.div
      className={styles.flowCard}
      style={{ "--d": distance, opacity, zIndex: count - index } as unknown as CSSProperties}
    >
      <Link href={`/work/${project.slug}`} className={styles.cardLink} aria-label={`Open ${project.title}`}>
        <Cover
          project={project}
          image={project.image}
          className={styles.cover}
          sizes="(max-width: 1023px) 80vw, 36vw"
          priority={index === 0}
        />
      </Link>
    </motion.div>
  );
}

/**
 * Pinned "Selected work": as the page scrolls, the section stays put while a stream of project
 * images flows through it. Left: details of the current project and a large counter that inverts
 * over the images. Right: every project title, the current one in full ink and centred.
 */
export function WorkShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const listWrapRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const reduceMotion = useReducedMotion() ?? false;
  const [index, setIndex] = useState(0);
  const [listOffset, setListOffset] = useState(0);
  const locale = useLocale();
  const count = featuredProjects.length;
  const active = featuredProjects[index];

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    // Same timing as the stream: whichever card is nearest the centre is the current project.
    setIndex(clamp(Math.round(progress * (count - 1)), 0, count - 1));
  });

  // Keep the active title centred in the right-hand column (titles change height with the language).
  useLayoutEffect(() => {
    const wrap = listWrapRef.current;
    const item = itemRefs.current[index];
    if (!wrap || !item) return;
    setListOffset(wrap.clientHeight / 2 - (item.offsetTop + item.offsetHeight / 2));
  }, [index, locale]);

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

        <div className={`container ${styles.grid}`}>
          <div className={styles.left}>
            <div className={styles.intro}>
              <p className="eyebrow">
                <T en="Selected work" my="ရွေးချယ်ထားသော လက်ရာများ" />
              </p>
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
                  <div key={row.label.en}>
                    <dt>
                      <T {...row.label} />
                    </dt>
                    <dd>
                      <T {...row.value} />
                    </dd>
                  </div>
                ))}
              </motion.dl>
            </AnimatePresence>

            <p className={styles.counter} aria-live="polite">
              <span className={styles.number}>{pad(index + 1)}</span>
              <span className={styles.total}>/{pad(count)}</span>
            </p>
          </div>

          {/* The centre column stays open for the image stream behind it. */}
          <div className={styles.stage} aria-hidden="true" />

          {/* Phones: the active project's details, centred under the stream. */}
          <div className={styles.info}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.slug}
                className={styles.infoInner}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={spring.snappy}
              >
                <span className={styles.itemCategory}>
                  <T {...active.category} />
                </span>
                <Link href={`/work/${active.slug}`} className={styles.infoTitle}>
                  {active.title}
                </Link>
                <span className={styles.itemDash} aria-hidden="true">
                  —
                </span>
                <span className={styles.infoSummary}>
                  <T {...active.summary} />
                </span>
                <Swatches project={active} />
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
                    <span className={styles.itemCategory}>
                      <T {...project.category} />
                    </span>
                    <span className={styles.itemTitle}>{project.title}</span>
                    <span className={styles.itemDash} aria-hidden="true">
                      —
                    </span>
                    <span className={styles.itemSummary}>
                      <T {...project.summary} />
                    </span>
                  </Link>
                </li>
              ))}
            </motion.ol>
          </div>
        </div>
      </div>
    </section>
  );
}
