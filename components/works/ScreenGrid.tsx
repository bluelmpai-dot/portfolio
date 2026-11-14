import Image from "next/image";
import type { CSSProperties } from "react";
import type { AppScreen } from "@/data/projects";
import styles from "./ScreenGrid.module.css";

/** Screens per row on wide screens; the reveal staggers across one row. */
const PER_ROW = 4;

/**
 * A project's app screens laid side by side, four to a row (two on phones), each a rounded
 * screen with a soft shadow, and a quiet line under them saying where they came from.
 */
export function ScreenGrid({ screens, caption }: { screens: AppScreen[]; caption?: string }) {
  return (
    <section className={styles.screens} aria-label="App screens">
      <ul className={styles.grid}>
        {screens.map((screen, index) => (
          <li
            key={screen.src}
            data-reveal
            style={{ "--reveal-delay": `${(index % PER_ROW) * 80}ms` } as CSSProperties}
          >
            <Image
              src={screen.src}
              alt={screen.alt}
              width={1170}
              height={2532}
              sizes="(max-width: 760px) 45vw, 16vw"
            />
          </li>
        ))}
      </ul>
      {caption && <p className={styles.caption}>{caption}</p>}
    </section>
  );
}
