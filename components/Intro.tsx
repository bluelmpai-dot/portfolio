"use client";

import Link from "next/link";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { site } from "@/data/site";
import styles from "./Intro.module.css";

/** How faint a word is before the scroll reaches it. */
const UNREAD = 0.14;
/** This page's number in the issue: the cover is 01. */
const FOLIO = "02";
/** The short facts printed beside the letter. */
const AT_A_GLANCE = [
  { term: "From", detail: site.location },
  { term: "Studying", detail: site.now.slice(1).join(", ") },
  { term: "Loves", detail: site.likes.join(", ") },
  { term: "Works in", detail: site.tools.join(", ") },
];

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

/** The editor's letter: a short hello whose words darken as the page turns to it, with the facts in a sidebar. */
export function Intro() {
  const ref = useRef<HTMLParagraphElement>(null);
  // Every word is dark by the time the whole paragraph has come on screen from the right.
  const { scrollXProgress } = useScroll({ target: ref, axis: "x", offset: ["start end", "end end"] });

  const sentences = site.bio.map((sentence) => sentence.split(" "));
  const total = sentences.flat().length;
  let index = 0;

  return (
    <section className={styles.letter} data-panel="Who I am" aria-labelledby="intro-title">
      <div className={`container ${styles.grid}`}>
        <header className={styles.head}>
          <p className={styles.folio} aria-hidden="true">
            {FOLIO}
          </p>
          <h2 id="intro-title" className={styles.kicker}>
            Who I am
          </h2>
          <p className={styles.dek}>A letter from the designer</p>
        </header>

        <div className={styles.body}>
          <p ref={ref} className={styles.text}>
            {sentences.map((words, sentence) => (
              <span key={sentence} className={sentence === sentences.length - 1 ? styles.closing : undefined}>
                {words.map((word) => {
                  const at = index++;
                  return <Word key={at} word={word} start={at / total} end={(at + 1) / total} progress={scrollXProgress} />;
                })}
              </span>
            ))}
          </p>
          <p className={styles.sign}>— {site.name.split(" ")[0]}</p>
          <Link href="/about" className="text-link">
            More about me ›
          </Link>
        </div>

        <aside className={styles.glance} aria-labelledby="glance-title">
          <h3 id="glance-title" className={styles.kicker}>
            At a glance
          </h3>
          <dl>
            {AT_A_GLANCE.map((fact) => (
              <div key={fact.term} className={styles.fact}>
                <dt>{fact.term}</dt>
                <dd>{fact.detail}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
