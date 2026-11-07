"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import type { Project } from "@/data/projects";
import { monogram, projectTiles, titleInk, type Tile } from "@/lib/projectTiles";
import { Cover } from "./Cover";
import styles from "./ProjectBlock.module.css";

/** How washed out a block is when it's away from the middle of the screen. */
const DIM_AWAY = 0.62;
const SCALE_AWAY = 0.94;
/** The label trails the pointer a little, like a tag on a string. */
const TAG_FOLLOW = { stiffness: 380, damping: 32, mass: 0.6 };

function TileContent({ tile, project, index }: { tile: Tile; project: Project; index: number }) {
  const sizes = "(max-width: 760px) 90vw, 40vw";
  switch (tile.kind) {
    case "image":
      return <Cover project={project} image={tile.image} className={styles.fill} sizes={sizes} />;
    case "phone":
      return (
        <div className={styles.phones}>
          <Image src={tile.screen.src} alt={tile.screen.alt} width={1170} height={2532} sizes="20vw" className={styles.screen} />
        </div>
      );
    case "phones":
      return (
        <div className={styles.phones}>
          {tile.screens.map((screen) => (
            <Image key={screen.src} src={screen.src} alt={screen.alt} width={1170} height={2532} sizes="15vw" className={styles.screen} />
          ))}
        </div>
      );
    case "title":
      return (
        <div className={styles.title}>
          <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
          <h2 className={styles.name}>{project.title}</h2>
          <span className={styles.meta}>
            {project.category} · {project.year}
          </span>
        </div>
      );
    case "mark":
      return (
        <div className={styles.mark} aria-hidden="true">
          {monogram(project.title)}
        </div>
      );
  }
}

/**
 * One project on the Projects page: a block of tiles that comes into full colour and size as it
 * reaches the middle of the screen, and washes back out as it leaves. The whole block opens the case study.
 */
export function ProjectBlock({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const tiles = projectTiles(project);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const focusStops = [0, 0.32, 0.68, 1];
  const dim = useTransform(scrollYProgress, focusStops, [DIM_AWAY, 0, 0, DIM_AWAY]);
  const scale = useTransform(scrollYProgress, focusStops, [SCALE_AWAY, 1, 1, SCALE_AWAY]);

  // The hover label: a small dark pill running the project's tools, trailing the pointer.
  const [hovering, setHovering] = useState(false);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const tagX = useSpring(pointerX, TAG_FOLLOW);
  const tagY = useSpring(pointerY, TAG_FOLLOW);
  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(event.clientX - rect.left);
    pointerY.set(event.clientY - rect.top);
    if (!hovering) {
      tagX.jump(event.clientX - rect.left);
      tagY.jump(event.clientY - rect.top);
      setHovering(true);
    }
  };
  const ticker = [project.category, ...project.tools, "View case study"].join("  •  ");
  const palette = { "--c1": project.palette[0], "--c2": project.palette[1], "--title-ink": titleInk(project.palette) } as CSSProperties;

  return (
    <motion.section
      ref={ref}
      id={`project-${project.slug}`}
      className={styles.block}
      data-project={project.title}
      style={{ ...palette, scale }}
      aria-labelledby={`project-${project.slug}-name`}
    >
      <Link
        href={`/work/${project.slug}`}
        className={`${styles.grid} ${tiles.length > 3 ? styles.full : styles.single}`}
        onPointerMove={onPointerMove}
        onPointerLeave={() => setHovering(false)}
        data-own-cursor
        aria-label={`${project.title}, ${project.category}. View case study`}
      >
        {tiles.map((tile, tileIndex) => (
          <div key={tileIndex} className={styles.tile} data-kind={tile.kind} id={tile.kind === "title" ? `project-${project.slug}-name` : undefined}>
            <div className={styles.media}>
              <TileContent tile={tile} project={project} index={index} />
            </div>
          </div>
        ))}
        <motion.span className={styles.wash} style={{ opacity: dim }} aria-hidden="true" />
        <motion.span className={styles.tag} style={{ x: tagX, y: tagY }} data-shown={hovering} aria-hidden="true">
          <span className={styles.ticker}>
            <span>{ticker}  •  </span>
            <span>{ticker}  •  </span>
          </span>
        </motion.span>
      </Link>
    </motion.section>
  );
}
