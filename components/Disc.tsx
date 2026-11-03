import { Bricolage_Grotesque } from "next/font/google";
import { useId } from "react";
import { launchOf, type Project } from "@/data/projects";
import { site } from "@/data/site";
import { Cover } from "./Cover";
import styles from "./Disc.module.css";

// Tinto's own wordmark face, used only for its disc.
const tintoFace = Bricolage_Grotesque({ subsets: ["latin"], weight: ["800"], display: "swap" });

/** Tinto's stacked palette cards, back to front, in its brand colours. */
const TINTO_CARDS = [
  { x: 21, y: 24, fill: "#FF9BA5" },
  { x: 15, y: 18, fill: "#00936D" },
  { x: 9, y: 12, fill: "#4E76D0" },
  { x: 3, y: 6, fill: "#FFB500" },
];

function TintoArt() {
  return (
    <div className={styles.tinto}>
      <svg viewBox="0 0 48 48" className={styles.tintoMark} aria-hidden="true">
        {TINTO_CARDS.map((card) => (
          <rect key={card.fill} x={card.x} y={card.y} width="24" height="18" rx="1.8" fill={card.fill} stroke="#F5F5F7" strokeWidth=".8" />
        ))}
      </svg>
      <span className={`${tintoFace.className} ${styles.tintoWord}`}>Tinto</span>
    </div>
  );
}

/** Credits printed around the disc's edge, like the cast list on a film's disc. */
function creditLine(project: Project): string {
  return [
    `Designed by ${site.name}`,
    project.role,
    project.title,
    launchOf(project),
    ...project.tools,
  ]
    .join("  ·  ")
    .toUpperCase();
}

type DiscProps = {
  project: Project;
  sizes?: string;
  priority?: boolean;
};

/**
 * The project pressed onto a disc: its artwork fills the face, credits run around the edge,
 * and a clear plastic hub surrounds a real hole in the middle.
 */
export function Disc({ project, sizes, priority }: DiscProps) {
  const pathId = useId();
  const art = project.disc ?? project.image;

  return (
    <div className={styles.disc}>
      <div className={styles.face}>
        {art === "tinto-logo" ? (
          <TintoArt />
        ) : (
          <Cover project={project} image={art} className={styles.art} sizes={sizes} priority={priority} />
        )}
        <svg viewBox="0 0 100 100" className={styles.credits} aria-hidden="true">
          <defs>
            <path id={pathId} d="M50 50m-43 0a43 43 0 1 1 86 0a43 43 0 1 1-86 0" />
          </defs>
          <text>
            <textPath href={`#${pathId}`} startOffset="2%">
              {creditLine(project)}
            </textPath>
          </text>
        </svg>
      </div>
      <span className={styles.hub} aria-hidden="true" />
    </div>
  );
}
