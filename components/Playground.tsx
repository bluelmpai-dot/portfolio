"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Transition } from "motion/react";
import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { DRIBBBLE_PROFILE, shots, type Shot } from "@/data/shots";
import { printWidth, scatterLayout, tidyLayout, type DeskSize, type Placement } from "@/lib/playgroundLayout";
import { SegmentedControl } from "./SegmentedControl";
import { ShotViewer } from "./ShotViewer";
import styles from "./Playground.module.css";

type Arrangement = "scatter" | "tidy";
const ARRANGEMENTS: { value: Arrangement; label: string }[] = [
  { value: "scatter", label: "Scatter" },
  { value: "tidy", label: "Tidy up" },
];

const RATIOS = shots.map((shot) => shot.image.height / shot.image.width);
/** The prints land one after another once the page opens. */
const ENTRANCE_DELAY_S = 0.2;
const ENTRANCE_STAGGER_S = 0.08;
/** Later moves (tidy, scatter, resize) ripple across the prints more quickly. */
const MOVE_STAGGER_S = 0.035;
/** Clear space kept under the intro before the first print (px). */
const INTRO_GAP_PX = 24;

type PrintProps = {
  shot: Shot;
  index: number;
  placement: Placement;
  desk: DeskSize;
  deskRef: RefObject<HTMLElement | null>;
  draggable: boolean;
  landed: boolean;
  onOpen: (index: number) => void;
  onRaise: (element: HTMLElement) => void;
};

/** One piece on the desk: thrown in from below, then free to pick up, throw, or tap open. */
function Print({ shot, index, placement, desk, deskRef, draggable, landed, onOpen, onRaise }: PrintProps) {
  const reduceMotion = useReducedMotion();
  const draggedRef = useRef(false);
  const side = index % 2 === 0 ? -1 : 1;
  const rest = { opacity: 1, x: placement.x, y: placement.y, rotate: placement.rotate, scale: placement.scale };
  const thrownFrom = { ...rest, opacity: 0, x: placement.x + side * 140, y: desk.height + 120, rotate: placement.rotate + side * 28 };
  const transition: Transition = reduceMotion
    ? { duration: 0.2 }
    : { type: "spring", bounce: 0.22, duration: 0.9, delay: landed ? index * MOVE_STAGGER_S : ENTRANCE_DELAY_S + index * ENTRANCE_STAGGER_S };

  return (
    <motion.button
      type="button"
      className={styles.print}
      style={{ width: printWidth(desk), aspectRatio: `${shot.image.width} / ${shot.image.height}` }}
      initial={reduceMotion ? { ...rest, opacity: 0 } : thrownFrom}
      animate={rest}
      transition={transition}
      drag={draggable}
      dragConstraints={draggable ? deskRef : undefined}
      dragElastic={0.15}
      dragTransition={{ power: 0.35, timeConstant: 320, bounceStiffness: 260, bounceDamping: 22 }}
      whileDrag={{ scale: placement.scale * 1.06, cursor: "grabbing" }}
      whileHover={reduceMotion ? undefined : { scale: placement.scale * 1.03 }}
      whileTap={{ scale: placement.scale * 0.98 }}
      onPointerDown={(event) => {
        draggedRef.current = false;
        onRaise(event.currentTarget);
      }}
      onDragStart={() => {
        draggedRef.current = true;
      }}
      onClick={() => {
        if (!draggedRef.current) onOpen(index);
      }}
      aria-label={`Open ${shot.title}, ${shot.category}`}
    >
      <Image src={shot.image.src} alt="" fill sizes="(max-width: 700px) 45vw, 280px" className={styles.image} draggable={false} />
      <span className={styles.tag} aria-hidden="true">
        {shot.title}
      </span>
    </motion.button>
  );
}

/**
 * Playground: the experiments as prints tossed on a desk. Throw them around, tidy them into a row,
 * or tap one to see it large.
 */
export function Playground() {
  const deskRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLElement>(null);
  const topRef = useRef(1);
  const [desk, setDesk] = useState<DeskSize | null>(null);
  const [arrangement, setArrangement] = useState<Arrangement>("scatter");
  const [landed, setLanded] = useState(false);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const measure = () => {
      const [deskElement, intro] = [deskRef.current, introRef.current];
      if (!deskElement || !intro) return;
      const top = intro.getBoundingClientRect().bottom - deskElement.getBoundingClientRect().top + INTRO_GAP_PX;
      const width = deskElement.clientWidth;
      // Phone browsers resize the height as their bars slide while scrolling; only a new width
      // (rotating, resizing the window) is worth sending thrown prints back to their spots.
      setDesk((previous) => (previous?.width === width ? previous : { width, height: window.innerHeight, top: Math.round(top) }));
    };
    measure();
    window.addEventListener("resize", measure);
    const settle = window.setTimeout(() => setLanded(true), (ENTRANCE_DELAY_S + shots.length * ENTRANCE_STAGGER_S + 1) * 1000);
    return () => {
      window.removeEventListener("resize", measure);
      window.clearTimeout(settle);
    };
  }, []);

  const raise = useCallback((element: HTMLElement) => {
    topRef.current += 1;
    element.style.zIndex = String(topRef.current);
  }, []);

  const tidy = desk ? tidyLayout(RATIOS, desk) : null;
  const placements = desk ? (arrangement === "tidy" && tidy ? tidy.placements : scatterLayout(RATIOS, desk)) : [];
  const deskHeight =
    desk && tidy && arrangement === "tidy" ? Math.max(desk.height, tidy.height) : undefined;

  return (
    <section ref={deskRef} className={styles.desk} style={{ minHeight: deskHeight }} aria-labelledby="playground-title">
      <header ref={introRef} className={styles.intro}>
        <div className={styles.lede}>
          <h1 id="playground-title" className="eyebrow">
            Playground · {String(shots.length).padStart(2, "0")} pieces
          </h1>
          <p className={styles.blurb}>
            Posters, icons and small experiments, made for the joy of it. Throw them around, or tap one for a closer look.
          </p>
        </div>
        <div className={styles.controls}>
          <SegmentedControl options={ARRANGEMENTS} value={arrangement} onChange={setArrangement} label="Arrange the pieces" id="arrangement" />
          <a href={DRIBBBLE_PROFILE} target="_blank" rel="noreferrer" className="text-link">
            More on Dribbble <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      {desk &&
        shots.map((shot, index) => (
          <Print
            key={shot.href}
            shot={shot}
            index={index}
            placement={placements[index]}
            desk={desk}
            deskRef={deskRef}
            draggable={arrangement === "scatter"}
            landed={landed}
            onOpen={setOpen}
            onRaise={raise}
          />
        ))}

      <ShotViewer shots={shots} index={open} onChange={setOpen} />
    </section>
  );
}
