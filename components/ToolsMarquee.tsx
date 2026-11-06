import type { ReactNode } from "react";
import styles from "./ToolsMarquee.module.css";

/** Two-letter app tiles. */
const APP_CODES: Record<string, string> = {
  "Adobe Illustrator": "Ai",
  "Adobe Photoshop": "Ps",
  "After Effects": "Ae",
};

function FigmaMark() {
  return (
    <svg viewBox="0 0 38 57" className={styles.figma} aria-hidden="true">
      <path fill="currentColor" opacity="1" d="M0 9.5A9.5 9.5 0 0 1 9.5 0H19v19H9.5A9.5 9.5 0 0 1 0 9.5Z" />
      <path fill="currentColor" opacity="0.7" d="M19 0h9.5a9.5 9.5 0 1 1 0 19H19V0Z" />
      <path fill="currentColor" opacity="0.7" d="M0 28.5A9.5 9.5 0 0 1 9.5 19H19v19H9.5A9.5 9.5 0 0 1 0 28.5Z" />
      <path fill="currentColor" opacity="1" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0Z" />
      <path fill="currentColor" opacity="0.5" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0Z" />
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
  const content: ReactNode = name === "Figma" ? <FigmaMark /> : (APP_CODES[name] ?? initials(name));

  return (
    <span className={styles.tile} title={name}>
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
