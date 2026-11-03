import type { CSSProperties, ReactNode } from "react";
import styles from "./ToolsMarquee.module.css";

/** Two-letter app tiles in the style of each app's own icon. */
const APP_TILES: Record<string, { code: string; bg: string; ink: string }> = {
  "Adobe Illustrator": { code: "Ai", bg: "#330000", ink: "#ff9a00" },
  "Adobe Photoshop": { code: "Ps", bg: "#001e36", ink: "#31a8ff" },
  "After Effects": { code: "Ae", bg: "#00005b", ink: "#9999ff" },
};

function FigmaMark() {
  return (
    <svg viewBox="0 0 38 57" className={styles.figma} aria-hidden="true">
      <path fill="#f24e1e" d="M0 9.5A9.5 9.5 0 0 1 9.5 0H19v19H9.5A9.5 9.5 0 0 1 0 9.5Z" />
      <path fill="#ff7262" d="M19 0h9.5a9.5 9.5 0 1 1 0 19H19V0Z" />
      <path fill="#a259ff" d="M0 28.5A9.5 9.5 0 0 1 9.5 19H19v19H9.5A9.5 9.5 0 0 1 0 28.5Z" />
      <path fill="#1abcfe" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0Z" />
      <path fill="#0acf83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0Z" />
    </svg>
  );
}

/** Initials for any tool without its own icon yet. */
function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2);
}

function ToolTile({ name }: { name: string }) {
  let content: ReactNode;
  let style: CSSProperties | undefined;

  if (name === "Figma") {
    content = <FigmaMark />;
  } else {
    const tile = APP_TILES[name];
    content = tile ? tile.code : initials(name);
    style = tile ? ({ "--tile-bg": tile.bg, "--tile-ink": tile.ink } as CSSProperties) : undefined;
  }

  return (
    <span className={styles.tile} style={style} title={name}>
      {content}
    </span>
  );
}

/**
 * Tool icons sliding from right to left in a seamless loop. The set is drawn twice so the
 * track can move by exactly half its width and wrap without a jump. Hover pauses it;
 * reduced motion shows a still row.
 */
export function ToolsMarquee({ tools }: { tools: readonly string[] }) {
  return (
    <div className={styles.marquee}>
      <ul className="visually-hidden">
        {tools.map((tool) => (
          <li key={tool}>{tool}</li>
        ))}
      </ul>
      <div className={styles.track} aria-hidden="true">
        {[0, 1].map((copy) => (
          <div key={copy} className={copy === 1 ? `${styles.set} ${styles.repeat}` : styles.set}>
            {tools.map((tool) => (
              <ToolTile key={tool} name={tool} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
