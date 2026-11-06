"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { site } from "@/data/site";
import { NameRule } from "./NameRule";
import styles from "./Intro.module.css";

/** How faint a word is before the scroll reaches it. */
const UNREAD = 0.14;

function Word({ word, start, end, progress }: { word: string; start: number; end: number; progress: MotionValue<number> }) {
  const reduceMotion = useReducedMotion();
  const opacity = useTransform(progress, [start, end], [UNREAD, 1]);
  return (
    <>
      <motion.span style={reduceMotion ? undefined : { opacity }}>{word}</motion.span>{" "}
    </>
  );
}

/** A short hello whose words darken one by one as the page scrolls past. */
export function Intro() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });

  const sentences = site.bio.map((sentence) => sentence.split(" "));
  const total = sentences.flat().length;
  let index = 0;

  return (
    <section id="who" className={styles.intro} aria-labelledby="intro-title">
      <div className={`container ${styles.grid}`}>
        <h2 id="intro-title" className={styles.label}>
          [ Who I am ]
        </h2>
        <div className={styles.body}>
          <p ref={ref} className={styles.text}>
            {sentences.map((words, sentence) => (
              <span key={sentence} className={sentence === sentences.length - 1 ? styles.closing : undefined}>
                {words.map((word) => {
                  const at = index++;
                  return <Word key={at} word={word} start={at / total} end={(at + 1) / total} progress={scrollYProgress} />;
                })}
              </span>
            ))}
          </p>
          <Link href="/about" className={styles.more}>
            More about me
          </Link>
        </div>
      </div>
      <NameRule />
    </section>
  );
}
