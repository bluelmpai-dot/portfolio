"use client";

import Image from "next/image";
import { type CSSProperties, useState } from "react";
import { DRIBBBLE_PROFILE, shots } from "@/data/shots";
import { ShotViewer } from "../ShotViewer";
import grid from "../works/WorkGrid.module.css";
import styles from "./PlayGrid.module.css";

/**
 * Play: the posters, icons and small experiments, laid out like the projects above — a heading
 * row, then rounded cards three across, each with its title. Pressing one opens it large.
 */
export function PlayGrid({ showHead = true }: { showHead?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className={grid.work} aria-labelledby={showHead ? "play-heading" : undefined} aria-label={showHead ? undefined : "Play"}>
      {showHead && (
        <header className={grid.head} data-reveal>
          <h2 id="play-heading" className="heading">
            Play
          </h2>
          <p className={`heading ${grid.note}`}>
            Posters, icons and small experiments, made for the joy of it.{" "}
            <a href={DRIBBBLE_PROFILE} target="_blank" rel="noreferrer" className={styles.more}>
              More on Dribbble ↗
            </a>
          </p>
        </header>
      )}

      <ul className={grid.grid}>
        {shots.map((shot, index) => (
          <li key={shot.image.src} data-reveal style={{ "--reveal-delay": `${(index % 3) * 90}ms` } as CSSProperties}>
            <button type="button" className={`${grid.cardLink} ${styles.card}`} onClick={() => setOpen(index)} aria-label={`Open ${shot.title}`}>
              <span className={`${grid.media} ${styles.media}`} data-reveal="picture" style={{ "--reveal-delay": `${(index % 3) * 90}ms` } as CSSProperties}>
                <Image
                  src={shot.image.src}
                  alt={shot.image.alt}
                  fill
                  sizes="(max-width: 760px) 100vw, 33vw"
                  className={styles.image}
                />
              </span>
              <span className={grid.name}>{shot.title}</span>
              <span className={grid.what}>{shot.category}</span>
            </button>
          </li>
        ))}
      </ul>

      {!showHead && (
        <p className={grid.all} data-reveal>
          <a href={DRIBBBLE_PROFILE} target="_blank" rel="noreferrer" className={grid.allLink}>
            More on Dribbble <span aria-hidden="true">↗</span>
          </a>
        </p>
      )}

      <ShotViewer shots={shots} index={open} onChange={setOpen} />
    </section>
  );
}
