import Image from "next/image";
import { DRIBBBLE_PROFILE, shots } from "@/data/shots";
import { Sparkle } from "./Doodles";
import { Reveal } from "./Reveal";
import styles from "./Shots.module.css";

const SHOT_SIZES = "(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw";
const STAGGER_S = 0.05;

/** Masonry grid of smaller pieces, each opening its shot on Dribbble. */
export function Shots() {
  return (
    <section id="shots" className="section container" aria-labelledby="shots-title">
      <Reveal className={styles.header}>
        <div>
          <p className="eyebrow">Shots &amp; experiments</p>
          <h2 id="shots-title" className="h2">
            Little things, <span className="serif">lots</span> of love
            <Sparkle className={styles.sparkle} />
          </h2>
        </div>
        <a href={DRIBBBLE_PROFILE} target="_blank" rel="noreferrer" className={styles.profile}>
          More on Dribbble <span aria-hidden="true">↗</span>
        </a>
      </Reveal>

      <ul className={styles.grid}>
        {shots.map((shot, i) => (
          <Reveal as="li" key={shot.href} delay={(i % 3) * STAGGER_S} className={styles.item}>
            <a href={shot.href} target="_blank" rel="noreferrer" className={styles.card}>
              <span className={styles.frame} style={{ aspectRatio: `${shot.image.width} / ${shot.image.height}` }}>
                <Image src={shot.image.src} alt={shot.image.alt} fill sizes={SHOT_SIZES} className={styles.image} />
              </span>
              <span className={styles.caption}>
                <span className={styles.title}>{shot.title}</span>
                <span className="muted">{shot.category}</span>
              </span>
            </a>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
