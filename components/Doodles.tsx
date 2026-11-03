import { useId, type ReactNode } from "react";
import styles from "./Doodles.module.css";

// Ink doodles in the style of the avatar: bold black strokes, halftone dots, a slight hand-drawn wobble.
// They draw in currentColor so they follow light and dark mode; "paper" areas take the section background.

export type DoodleProps = { className?: string };
export type InkIds = { dots: string; rough: string };

/** Class for blank "paper" areas inside a doodle (takes the section background). */
export const paperClass = styles.paper;

export function Ink({ viewBox, className, children }: { viewBox: string; className?: string; children: (ids: InkIds) => ReactNode }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const ids = { dots: `dots-${id}`, rough: `rough-${id}` };
  return (
    <svg viewBox={viewBox} className={`${styles.doodle} ${className ?? ""}`} aria-hidden="true" focusable="false">
      <defs>
        <pattern id={ids.dots} width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="2.5" cy="2.5" r="1.1" fill="currentColor" />
        </pattern>
        <filter id={ids.rough} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.6" />
        </filter>
      </defs>
      <g
        filter={`url(#${ids.rough})`}
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children(ids)}
      </g>
    </svg>
  );
}

export function Sparkle({ className }: DoodleProps) {
  return (
    <Ink viewBox="0 0 40 40" className={className}>
      {() => (
        <path
          d="M20 2C21.6 13 27 18.4 38 20 27 21.6 21.6 27 20 38 18.4 27 13 21.6 2 20 13 18.4 18.4 13 20 2Z"
          fill="currentColor"
          stroke="none"
        />
      )}
    </Ink>
  );
}

/** The pencil from the avatar: halftone body, sharpened tip. */
export function Pencil({ className }: DoodleProps) {
  const body = "M34 14H112a7 7 0 0 1 7 7v8a7 7 0 0 1-7 7H34Z";
  return (
    <Ink viewBox="0 0 130 50" className={className}>
      {({ dots }) => (
        <g transform="rotate(-14 65 25)">
          <path d={body} className={styles.paper} stroke="none" />
          <path d={body} fill={`url(#${dots})`} />
          <path d="M100 14v22" />
          <path d="M34 14 8 25l26 11Z" className={styles.paper} />
          <path d="M8 25l8.5-3.6v7.2Z" fill="currentColor" stroke="none" />
        </g>
      )}
    </Ink>
  );
}

/** A paper plane with a dotted flight trail. */
export function PaperPlane({ className }: DoodleProps) {
  const lowerWing = "M148 62 192 12 166 90Z";
  return (
    <Ink viewBox="0 0 200 100" className={className}>
      {({ dots }) => (
        <>
          <path d="M8 88c26-22 46 8 70-6s30-26 46-22" strokeDasharray="1 9" />
          <path d="M118 54 192 12 148 62Z" className={styles.paper} />
          <path d={lowerWing} className={styles.paper} stroke="none" />
          <path d={lowerWing} fill={`url(#${dots})`} />
          <path d="M148 62 151 82" />
        </>
      )}
    </Ink>
  );
}

const RING_X = [30, 44, 58, 72, 86, 100];

/** A spiral sketchbook with colour swatches and a squiggle. */
export function Sketchbook({ className }: DoodleProps) {
  return (
    <Ink viewBox="0 0 130 110" className={className}>
      {({ dots }) => (
        <g transform="rotate(-7 65 55)">
          <rect x="16" y="16" width="98" height="80" rx="9" className={styles.paper} />
          {RING_X.map((x) => (
            <path key={x} d={`M${x} 8v14`} />
          ))}
          <circle cx="40" cy="50" r="10" fill="currentColor" />
          <circle cx="65" cy="50" r="10" className={styles.paper} />
          <circle cx="65" cy="50" r="10" fill={`url(#${dots})`} />
          <circle cx="90" cy="50" r="10" />
          <path d="M32 77c5-6 9 6 14 0s9 6 14 0 9 6 14 0 9 6 14 0 9 6 14 0" />
        </g>
      )}
    </Ink>
  );
}
