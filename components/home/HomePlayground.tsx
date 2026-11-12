import Image from "next/image";
import Link from "next/link";
import { shots } from "@/data/shots";
import { Reveal } from "../Reveal";
import { Display, Thin } from "./Display";
import styles from "./Home.module.css";

/** Small pieces scattered like photos on a wall, each with a sticker for its name. */
export function HomePlayground() {
  return (
    <section data-surface-zone className={`${styles.paper} ${styles.play}`} aria-labelledby="play-title">
      <Display id="play-title" kicker="Posters, icons and small experiments">
        From the <Thin>playground</Thin>
      </Display>
      <ul className={styles.wall}>
        {shots.map((shot) => (
          <Reveal as="li" key={shot.title} className={styles.pin}>
            <Link href="/playground" className={styles.pinLink}>
              <Image
                src={shot.image.src}
                alt={shot.image.alt}
                width={shot.image.width}
                height={shot.image.height}
                sizes="(max-width: 760px) 44vw, 22vw"
                draggable={false}
              />
              <span className={styles.sticker}>{shot.title}</span>
            </Link>
          </Reveal>
        ))}
      </ul>
      <Link href="/playground" className={styles.wavy}>
        <span className={styles.wavyText}>Visit the playground</span> <span className={styles.arrow} aria-hidden="true">→</span>
      </Link>
    </section>
  );
}
