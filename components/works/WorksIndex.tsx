"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, ViewTransition } from "react";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { Cover } from "../Cover";
import { Scramble } from "../shell/Scramble";
import styles from "./WorksIndex.module.css";

/** Below this width the number and title stack around the image instead of flanking it. */
const PHONE_WIDTH = 760;
/** A row is "open" within this share of a row's height from the centre; by here it has left the image's way. */
const OPEN_ZONE = 0.35;
/** By this distance its number and title have closed in to the resting spread. */
const SETTLE_AT = 0.6;
/** The spread a row next to the image keeps, as a share of the open spread, and how fast it dies away further out. */
const RESTING_SPREAD = 0.4;
const SPREAD_FALLOFF = 1.2;
/** The gap between the image's edge and the open row's number or title, as a share of the screen width. */
const IMAGE_MARGIN = 0.03;
/** The open row's title grows by this much. */
const TITLE_GROWTH = 0.45;
const PHONE_TITLE_GROWTH = 0.12;

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const smooth = (value: number) => value * value * (3 - 2 * value);

/** A title on two lines, broken before its last word: "Elements of / Burma". */
function titleLines(title: string): string[] {
  const words = title.split(" ");
  return words.length === 1 ? [title] : [words.slice(0, -1).join(" "), words[words.length - 1]];
}

/**
 * Every project as one tall scrolling list. Rows drift past a fixed stage in the middle of the
 * screen; the row nearest the middle opens: the rows above and below part to make room for its
 * image, its number slides out to the left and its title to the right. All of it is driven by
 * the scroll position, so it tracks the wheel or the finger exactly.
 */
export function WorksIndex({ intro = false }: { intro?: boolean }) {
  const listRef = useRef<HTMLOListElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const list = listRef.current;
    const stage = stageRef.current;
    if (!list || !stage) return;
    const rows = [...list.children] as HTMLElement[];
    let frame = 0;
    let current = -1;

    const layout = () => {
      frame = 0;
      const viewWidth = window.innerWidth;
      const centre = window.innerHeight / 2;
      const phone = viewWidth < PHONE_WIDTH;
      const stageBox = stage.getBoundingClientRect();
      const halfImage = stageBox.height / 2;
      const spreadMax = stageBox.width / 2 + viewWidth * IMAGE_MARGIN;
      let nearest = 0;
      let nearestDistance = Infinity;

      rows.forEach((row, index) => {
        // The row itself is never transformed, so its box is its natural place in the list.
        const box = row.getBoundingClientRect();
        const offset = box.top + box.height / 2 - centre;
        const distance = Math.abs(offset) / box.height;
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearest = index;
        }
        const side = offset < 0 ? -1 : 1;
        // A row leaves the image's way quickly, so two rows are never half-open at once.
        const pushOut = smooth(clamp01(distance / OPEN_ZONE));
        const openness = 1 - pushOut;
        // Number and title stay wide apart until the row is clear, then close in, then taper off.
        const closing = smooth(clamp01((distance - OPEN_ZONE * 0.7) / (SETTLE_AT - OPEN_ZONE * 0.7)));
        const spreadShare =
          distance < SETTLE_AT
            ? 1 - (1 - RESTING_SPREAD) * closing
            : RESTING_SPREAD * Math.exp(-SPREAD_FALLOFF * (distance - SETTLE_AT));
        const number = row.querySelector<HTMLElement>("[data-part=number]");
        const title = row.querySelector<HTMLElement>("[data-part=title]");
        const thumb = row.querySelector<HTMLElement>("[data-part=thumb]");
        const category = row.querySelector<HTMLElement>("[data-part=category]");

        if (phone) {
          // The open row's words sit under the image; rows below make room for them.
          const push = side * pushOut * (halfImage + box.height * (side > 0 ? 0.95 : -0.25));
          const drop = openness * (halfImage + box.height * 0.5);
          if (number) number.style.transform = `translate3d(-50%, ${push + drop}px, 0)`;
          if (title) title.style.transform = `translate3d(-50%, calc(-50% + ${push + drop}px), 0) scale(${1 + PHONE_TITLE_GROWTH * openness})`;
        } else {
          const push = side * pushOut * (halfImage + box.height * 0.12);
          const spread = spreadMax * spreadShare;
          if (number) number.style.transform = `translate3d(${-spread}px, ${push}px, 0)`;
          if (title) title.style.transform = `translate3d(${spread}px, calc(-50% + ${push}px), 0) scale(${1 + TITLE_GROWTH * openness})`;
          if (thumb) thumb.style.transform = `translate3d(${-spread * 0.12}px, ${push}px, 0)`;
        }
        if (category) category.style.opacity = String(openness);
        // The open row's own thumbnail steps aside: the big image is showing it.
        if (thumb) thumb.style.opacity = String(1 - openness);
      });

      if (nearest !== current) {
        current = nearest;
        setActive(nearest);
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(layout);
    };
    layout();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <section className={styles.works} aria-label="Works">
      {/* The top half of the screen is ink; the words are white with a difference blend, so they turn dark over the paper below. */}
      <div className={styles.inkHalf} aria-hidden="true" />

      <header className={styles.lead}>
        {intro ? (
          <>
            <h1 className="label">
              <Scramble text={`${site.name}©`} />
            </h1>
            <p>{site.bio.join(" ")}</p>
          </>
        ) : (
          <h1 className="label">
            <Scramble text={`Works (${String(projects.length).padStart(2, "0")})`} />
          </h1>
        )}
      </header>

      <ol ref={listRef} className={styles.list}>
        {projects.map((project, index) => (
          <li key={project.slug} className={styles.row}>
            <Link href={`/work/${project.slug}`} className={styles.rowLink}>
              {project.image && (
                <span className={styles.thumb} data-part="thumb" aria-hidden="true">
                  <Image src={project.image.src} alt="" fill sizes="8rem" draggable={false} />
                </span>
              )}
              <span className={`label ${styles.number}`} data-part="number" aria-hidden="true">
                ({String(index + 1).padStart(3, "0")})
              </span>
              <span className={`mega ${styles.title}`} data-part="title">
                {titleLines(project.title).map((line) => (
                  <span key={line}>{line}</span>
                ))}
                <span className={`label ${styles.category}`} data-part="category">
                  {project.category}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ol>

      <div ref={stageRef} className={styles.stage}>
        {projects.map((project, index) => (
          <Link
            key={project.slug}
            href={`/work/${project.slug}`}
            className={styles.stageSlide}
            data-active={index === active}
            tabIndex={-1}
            aria-hidden="true"
          >
            {/* Only the open project carries the shared name, so only it grows into the cover it opens. */}
            {index === active ? (
              <ViewTransition name={`cover-${project.slug}`} share="cover-morph" default="none">
                <Cover project={project} image={project.image} className={styles.stageCover} sizes="(max-width: 760px) 80vw, 42vw" priority={index === 0} />
              </ViewTransition>
            ) : (
              <Cover project={project} image={project.image} className={styles.stageCover} sizes="(max-width: 760px) 80vw, 42vw" priority={index === 0} />
            )}
          </Link>
        ))}
      </div>
    </section>
  );
}
