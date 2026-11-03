import { useId, type CSSProperties, type ReactNode } from "react";
import styles from "./Doodles.module.css";

// Ink doodles in the style of the avatar: bold black strokes, halftone dots, a slight hand-drawn wobble.
// They draw in currentColor so they follow light and dark mode; "paper" areas take the section background.

type DoodleProps = { className?: string };
type InkIds = { dots: string; rough: string };

function Ink({ viewBox, className, children }: { viewBox: string; className?: string; children: (ids: InkIds) => ReactNode }) {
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

const SPARKLE_PATH = "M20 2C21.6 13 27 18.4 38 20 27 21.6 21.6 27 20 38 18.4 27 13 21.6 2 20 13 18.4 18.4 13 20 2Z";

export function Sparkle({ className }: DoodleProps) {
  return (
    <Ink viewBox="0 0 40 40" className={className}>
      {() => (
        <path d={SPARKLE_PATH} fill="currentColor" stroke="none" />
      )}
    </Ink>
  );
}

/** Sparkles around a disc: position (viewBox units), size, and order in the hover reveal. */
const DISC_SPARKLES = [
  { x: 184, y: 20, size: 16, order: 3 },
  { x: 12, y: 58, size: 11, order: 5 },
  { x: 180, y: 168, size: 9, order: 6 },
];

/**
 * Hand-drawn marks around a disc: spin lines hugging the rim, sparkles, a music note and a
 * squiggle. Sized so the disc fills the middle 77% of the box. Strokes marked data-draw and
 * shapes marked data-pop are revealed by the parent on hover; --i staggers them.
 */
export function DiscDoodles({ className }: DoodleProps) {
  const order = (i: number) => ({ "--i": i }) as CSSProperties;
  return (
    <Ink viewBox="0 0 200 200" className={className}>
      {() => (
        <g strokeWidth="1.6">
          <path data-draw pathLength={1} style={order(0)} d="M129.4 19.2A86 86 0 0 1 177.9 63.6" />
          <path data-draw pathLength={1} style={order(1)} d="M146.5 19.5A93 93 0 0 1 176.2 46.7" />
          <path data-draw pathLength={1} style={order(2)} d="M22.1 136.4A86 86 0 0 0 70.6 180.8" />
          <path data-draw pathLength={1} style={order(3)} d="M16.8 148.6A93 93 0 0 0 48.2 182.6" />
          <g data-pop style={order(4)}>
            <ellipse cx="27" cy="34" rx="5.2" ry="4" transform="rotate(-20 27 34)" fill="currentColor" stroke="none" />
            <path d="M31.6 32V12c4 1.5 9 4 9 10" />
          </g>
          <path data-draw pathLength={1} style={order(5)} d="M118 192c4-5 8 5 12 0s8 5 12 0 8 5 12 0" />
          {/* The outer group places each sparkle, so the pop can animate the path's own transform. */}
          {DISC_SPARKLES.map((sparkle) => (
            <g
              key={`${sparkle.x}-${sparkle.y}`}
              transform={`translate(${sparkle.x - sparkle.size / 2} ${sparkle.y - sparkle.size / 2}) scale(${sparkle.size / 40})`}
            >
              <path data-pop data-accent style={order(sparkle.order)} d={SPARKLE_PATH} fill="currentColor" stroke="none" />
            </g>
          ))}
        </g>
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
