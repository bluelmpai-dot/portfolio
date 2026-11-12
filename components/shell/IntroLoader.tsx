"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { introSeen, markIntroSeen } from "@/lib/theme";
import { Scramble } from "./Scramble";
import styles from "./Shell.module.css";

/** How long the counter runs before the curtain lifts (ms), and how long the lift takes. */
const COUNT_MS = 1500;
const LIFT_MS = 900;
const [FIRST_NAME, ...REST_OF_NAME] = site.name.split(" ");

/**
 * The opening curtain, once per browser session: the name, a counter to 100, then the paper lifts
 * away in a curve. A script in <head> hides it before paint on later pages; reduced motion skips it.
 */
export function IntroLoader() {
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<"counting" | "lifting" | "done">("counting");

  useEffect(() => {
    if (introSeen() || reduceMotion) {
      markIntroSeen();
      setPhase("done");
      return;
    }
    const startedAt = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const progress = Math.min(1, (now - startedAt) / COUNT_MS);
      setCount(Math.round(progress * 100));
      if (progress < 1) frame = requestAnimationFrame(tick);
      else setPhase("lifting");
    });
    return () => cancelAnimationFrame(frame);
  }, [reduceMotion]);

  useEffect(() => {
    if (phase !== "lifting") return;
    const timer = window.setTimeout(() => {
      markIntroSeen();
      setPhase("done");
    }, LIFT_MS);
    return () => window.clearTimeout(timer);
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div className={styles.intro} data-intro-loader data-phase={phase} aria-hidden="true">
      <p className={`mega ${styles.introName}`}>{FIRST_NAME}</p>
      <Scramble text={REST_OF_NAME.join(" ")} className={styles.introSub} />
      <p className={`label ${styles.introCount}`}>{String(count).padStart(3, "0")}</p>
    </div>
  );
}
