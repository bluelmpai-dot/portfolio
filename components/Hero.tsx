"use client";

import { motion, useReducedMotion } from "motion/react";
import { site } from "@/data/site";
import { spring } from "@/lib/motion";
import { AvatarSticker } from "./AvatarSticker";
import { LocalTime } from "./LocalTime";
import styles from "./Hero.module.css";

const WORD_STAGGER_S = 0.08;

export function Hero() {
  const reduceMotion = useReducedMotion();
  const words = site.name.split(" ");

  const rise = (index: number) => ({
    initial: { opacity: 0, y: reduceMotion ? 0 : "0.4em" },
    animate: { opacity: 1, y: 0 },
    transition: { ...spring.default, duration: 0.9, delay: 0.1 + index * WORD_STAGGER_S },
  });

  return (
    <section className={`container ${styles.hero}`} aria-labelledby="hero-title">
      <div className={styles.top}>
        <div className={styles.title}>
          <motion.p className={`eyebrow ${styles.kicker}`} {...rise(0)}>
            <span className={styles.dot} aria-hidden="true" />
            {site.availability}
          </motion.p>

          <h1 id="hero-title" className={styles.name}>
            {words.map((word, index) => (
              <span key={word} className={styles.line}>
                <motion.span className={index === words.length - 1 ? "serif" : undefined} {...rise(index + 1)}>
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>
        </div>

        <AvatarSticker
          name={site.name}
          greeting="Mingalaba!"
          className={styles.avatar}
          sizes="(max-width: 640px) 11rem, 33vw"
          priority
        />
      </div>

      <motion.div className={styles.meta} {...rise(words.length + 1)}>
        <p className={styles.intro}>{site.intro}</p>
        <dl className={styles.facts}>
          <div>
            <dt className="eyebrow">Role</dt>
            <dd>{site.title}</dd>
          </div>
          <div>
            <dt className="eyebrow">Based in</dt>
            <dd>
              {site.location} · <LocalTime timeZone={site.timeZone} />
            </dd>
          </div>
        </dl>
      </motion.div>

      <a href="#work" className={styles.scroll}>
        Selected work
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
          <path d="M8 2v11M3.5 8.5 8 13l4.5-4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </a>
    </section>
  );
}
