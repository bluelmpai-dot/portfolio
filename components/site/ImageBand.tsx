import Image from "next/image";
import type { ProjectImage } from "@/data/projects";
import styles from "./Site.module.css";

/** A full-bleed picture, a screen tall, that settles from a slight zoom as it scrolls into view. */
export function ImageBand({ image }: { image: ProjectImage }) {
  return (
    <figure className={styles.band}>
      <Image src={image.src} alt={image.alt} fill sizes="100vw" className={styles.bandImage} />
    </figure>
  );
}
