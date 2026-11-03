import Image from "next/image";
import type { CSSProperties } from "react";
import type { Project, ProjectImage } from "@/data/projects";
import styles from "./Cover.module.css";

type CoverProps = {
  project: Pick<Project, "title" | "palette">;
  image?: ProjectImage;
  label?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Use the image's own proportions instead of the frame's CSS aspect ratio. */
  natural?: boolean;
};

/** Project artwork on its palette. Without an image, sets the project name as a wordmark. */
export function Cover({
  project,
  image,
  label,
  className,
  sizes = "(max-width: 720px) 90vw, 50vw",
  priority,
  natural,
}: CoverProps) {
  const [base, glow] = project.palette;
  const style = {
    "--c1": base,
    "--c2": glow,
    ...(natural && image ? { aspectRatio: `${image.width} / ${image.height}` } : {}),
  } as CSSProperties;

  return (
    <div className={`${styles.cover} ${className ?? ""}`} style={style}>
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          className={image.fit === "cover" ? styles.imageCover : styles.imageContain}
          draggable={false}
        />
      ) : (
        <span className={styles.wordmark} role="img" aria-label={`${project.title} cover`}>
          {project.title}
        </span>
      )}
      {label && <span className={styles.label}>{label}</span>}
    </div>
  );
}
