"use client";

import type { CSSProperties } from "react";
import { site } from "@/data/site";
import { Sparkle } from "./Doodles";
import styles from "./HomeSections.module.css";

/** Copies of a skill in its moving row. A row slides by half its width, so this must be even,
    and half a row of even the shortest skill must be wider than the widest screen. */
const MARQUEE_COPIES = 16;

/** A wall of my skills filling the screen, one huge row each, drifting in turn left and right. */
export function SkillsMarquee() {
  return (
    <section className={styles.marquee} data-panel="Skills" aria-label="Skills">
      <ul className="visually-hidden">
        {site.services.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
      <div className={styles.rows} style={{ "--rows": site.services.length } as CSSProperties} aria-hidden="true">
        {site.services.map((skill) => (
          <div key={skill} className={styles.row}>
            <div className={styles.travel}>
              <div className={styles.track}>
                {Array.from({ length: MARQUEE_COPIES }, (_, copy) => (
                  <span key={copy} className={styles.skill}>
                    {skill}
                    <Sparkle className={styles.sparkle} />
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
