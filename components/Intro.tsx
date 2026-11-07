"use client";

import Link from "next/link";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { site } from "@/data/site";
import styles from "./Intro.module.css";

/** How faint a word is before the scroll reaches it. */
const UNREAD = 0.14;

/** One word, darkening as the scroll reaches it. Reduced motion shows it fully (in CSS, so server and browser agree). */
function Word({ word, start, end, progress }: { word: string; start: number; end: number; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [start, end], [UNREAD, 1]);
  return (
    <>
      <motion.span className={styles.word} style={{ opacity }}>
        {word}
      </motion.span>{" "}
    </>
  );
}

/** A short hello whose words darken one by one as the page scrolls past. */
export function Intro() {
  const ref = useRef<HTMLParagraphElement>(null);
  // Every word is dark by the time the whole paragraph has come on screen from the right.
  const { scrollXProgress } = useScroll({ target: ref, axis: "x", offset: ["start end", "end end"] });

  const sentences = site.bio.map((sentence) => sentence.split(" "));
  const total = sentences.flat().length;
  let index = 0;

  return (
    <section className={styles.intro} data-panel="Who I am" aria-labelledby="intro-title">
      <div className={`container ${styles.grid}`}>
        <h2 id="intro-title" className={`eyebrow ${styles.label}`}>
          Who I am
        </h2>
        <div className={styles.body}>
          <p ref={ref} className={styles.text}>
            {sentences.map((words, sentence) => (
              <span
                key={sentence}
                className={sentence === sentences.length - 1 ? styles.closing : undefined}
              >
                {words.map((word) => {
                  const at = index++;
                  return <Word key={at} word={word} start={at / total} end={(at + 1) / total} progress={scrollXProgress} />;
                })}
              </span>
            ))}
          </p>
          <Link href="/about" className="text-link">
            More about me
          </Link>
        </div>
      </div>
    </section>
  );
}
