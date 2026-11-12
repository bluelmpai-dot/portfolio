import Link from "next/link";
import { site } from "@/data/site";
import { DitherAvatar } from "../DitherAvatar";
import { Reveal } from "../Reveal";
import { Display, Thin } from "./Display";
import styles from "./Home.module.css";

/** Who's behind the work: the dithered portrait in a tilted frame beside a short hello. */
export function HomeAbout() {
  return (
    <section data-surface-zone className={`${styles.paper} ${styles.about}`} aria-labelledby="about-title">
      <Reveal className={styles.portrait}>
        <DitherAvatar className={styles.portraitArt} />
      </Reveal>
      <Reveal className={styles.aboutText}>
        <Display id="about-title" kicker="Who I am">
          The designer
          <br />
          <Thin>behind it</Thin>
        </Display>
        <p className={styles.lede}>{site.bio.join(" ")}</p>
        <Link href="/about" className="button-outline">
          More about me
        </Link>
      </Reveal>
    </section>
  );
}
