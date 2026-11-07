"use client";

import { motion, useReducedMotion } from "motion/react";
import styles from "./HandUnderline.module.css";

/** One hand-drawn stroke, wavering a little as it crosses. */
const STROKE = "M1 5C14 2 27 7 41 4S68 2 82 5S95 5 99 3";

/**
 * A hand-drawn underline that wipes in from the left once it's on screen. Place it inside a
 * relatively positioned word. It wipes rather than dash-draws, because a dash-based draw breaks
 * into dashes under the non-scaling stroke that keeps the line one weight however wide it is.
 */
export function HandUnderline({ delay = 0 }: { delay?: number }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.svg
      className={styles.underline}
      viewBox="0 0 100 8"
      preserveAspectRatio="none"
      aria-hidden="true"
      initial={{ clipPath: "inset(-50% 100% -50% 0)" }}
      whileInView={{ clipPath: "inset(-50% 0% -50% 0)" }}
      viewport={{ once: true }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.9, ease: "easeInOut", delay }}
    >
      <path d={STROKE} vectorEffect="non-scaling-stroke" />
    </motion.svg>
  );
}
