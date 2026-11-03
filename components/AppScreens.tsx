"use client";

import Image from "next/image";
import { useReducedMotion } from "motion/react";
import type { AppScreen } from "@/data/projects";
import { T, type Localized } from "@/lib/i18n";
import { useDragScroll } from "@/lib/useDragScroll";
import styles from "./AppScreens.module.css";

type AppScreensProps = {
  screens: AppScreen[];
  flows?: Localized[];
  caption?: Localized;
};

const PHONE_SIZES = "(max-width: 720px) 62vw, 18rem";
const MINI_SIZES = "8rem";
/** Screens shown small on the closing flows card. */
const MINI_SCREEN_COUNT = 2;

export function AppScreens({ screens, flows, caption }: AppScreensProps) {
  const drag = useDragScroll(useReducedMotion() ?? false);
  const minis = screens.slice(2, 2 + MINI_SCREEN_COUNT);

  return (
    <section className={styles.section} aria-labelledby="screens-title">
      <div className={`container ${styles.header}`}>
        <h2 id="screens-title" className="eyebrow">
          <T en="App screens" my="App screen များ" />
        </h2>
        {caption && (
          <p className="muted">
            <T {...caption} />
          </p>
        )}
      </div>

      <ul className={`scroller ${styles.track}`} aria-label="App screens" {...drag}>
        {screens.map((screen) => (
          <li key={screen.src} className={styles.item}>
            <figure className={styles.phone}>
              <Image src={screen.src} alt={screen.alt} fill sizes={PHONE_SIZES} className={styles.shot} draggable={false} />
              <figcaption className={styles.tag}>
                <T {...screen.label} />
              </figcaption>
            </figure>
          </li>
        ))}

        {flows && flows.length > 0 && (
          <li className={styles.item}>
            <div className={styles.flows}>
              <div className={styles.minis} aria-hidden="true">
                {minis.map((screen) => (
                  <div key={screen.src} className={styles.mini}>
                    <Image src={screen.src} alt="" fill sizes={MINI_SIZES} className={styles.shot} draggable={false} />
                  </div>
                ))}
              </div>
              <h3 className="visually-hidden">
                <T en="Flows" my="Flow များ" />
              </h3>
              <ul className={styles.flowList}>
                {flows.map((flow, i) => (
                  <li key={flow.en} data-first={i === 0}>
                    <T {...flow} />
                  </li>
                ))}
              </ul>
            </div>
          </li>
        )}
      </ul>
    </section>
  );
}
