import { Ink, paperClass, type DoodleProps } from "./Doodles";
import styles from "./BurmeseDoodles.module.css";

// Burmese motifs drawn in the same ink style as the avatar doodles:
// a Shwedagon-style pagoda, a Pathein parasol, a lotus, an Inle Lake leg-rower and a laphet-yay teacup.

const RIPPLE = "c8-5 14 5 22 0s14 5 22 0 14 5 22 0 14 5 22 0";

/** A stupa: stepped terraces, bell, banded rings and a tall spire crowned by the hti. */
export function Pagoda({ className }: DoodleProps) {
  const bell = "M30 116C30 94 40 84 50 80c10 4 20 14 20 36Z";
  const spire = "M45 80 50 28l5 52Z";
  return (
    <Ink viewBox="0 0 100 140" className={className}>
      {({ dots }) => (
        <>
          <path d="M8 134h84" />
          <path d="M16 134v-8h68v8M24 126v-8h52v8" className={paperClass} />
          <path d={bell} className={paperClass} />
          <path d="M33 106h34M31 112h38" />
          <path d={spire} className={paperClass} stroke="none" />
          <path d={spire} fill={`url(#${dots})`} />
          <path d="M42 82c5-4 11-4 16 0M44 74c4-3 8-3 12 0M46 66c3-2 5-2 8 0" />
          <path d="M44 30c4-3 8-3 12 0" />
          <path d="M50 26V12" />
          <circle cx="50" cy="9" r="3" fill="currentColor" />
        </>
      )}
    </Ink>
  );
}

const PARASOL_RIBS = [10, 27, 43, 60, 77, 93, 110];

/** A Pathein parasol: ribbed, scalloped canopy on a long hooked handle. */
export function Parasol({ className }: DoodleProps) {
  const canopy = "M10 52Q60 0 110 52q-8.3 6-16.7 0t-16.6 0-16.7 0-16.7 0-16.6 0-16.7 0Z";
  return (
    <Ink viewBox="0 0 120 120" className={className}>
      {({ dots }) => (
        <>
          <path d={canopy} className={paperClass} />
          <path d="M60 26 43 52 60 52 77 52Z" fill={`url(#${dots})`} stroke="none" />
          <path d={canopy} />
          {PARASOL_RIBS.map((x) => (
            <path key={x} d={`M60 26 ${x} 52`} />
          ))}
          <path d="M60 26v80c0 7-9 7-9 0" />
          <circle cx="60" cy="23" r="3.5" fill="currentColor" />
        </>
      )}
    </Ink>
  );
}

/** A lotus opening on rippling water. */
export function Lotus({ className }: DoodleProps) {
  const outerLeft = "M60 72C38 76 16 66 8 50c20-2 40 6 52 22Z";
  const outerRight = "M60 72c22 4 44-6 52-22-20-2-40 6-52 22Z";
  return (
    <Ink viewBox="0 0 120 92" className={className}>
      {({ dots }) => (
        <>
          <path d={outerLeft} className={paperClass} />
          <path d={outerLeft} fill={`url(#${dots})`} />
          <path d={outerRight} className={paperClass} />
          <path d={outerRight} fill={`url(#${dots})`} />
          <path d="M60 70C40 64 26 46 28 26c16 6 28 22 32 44Z" className={paperClass} />
          <path d="M60 70c20-6 34-24 32-44-16 6-28 22-32 44Z" className={paperClass} />
          <path d="M60 12c12 18 12 40 0 58-12-18-12-40 0-58Z" className={paperClass} />
          <path d={`M16 86${RIPPLE}`} />
        </>
      )}
    </Ink>
  );
}

/** An Inle Lake fisherman rowing with one leg beside his conical net. */
export function InleBoat({ className }: DoodleProps) {
  const hull = "M10 80c30 12 110 12 140-4l-4-4c-26 10-106 10-132 2Z";
  const net = "M98 22 122 76H74Z";
  return (
    <Ink viewBox="0 0 160 112" className={className}>
      {({ dots }) => (
        <>
          <path d={hull} className={paperClass} />
          <path d={hull} fill={`url(#${dots})`} />
          <path d={net} className={paperClass} />
          <path d="M98 22 88 76M98 22l10 54M80 58h36M85 44h26" />
          <path d={net} />
          <path d="M93 22h10" />
          <circle cx="34" cy="20" r="5.5" fill="currentColor" />
          <path d="M34 26l2 30M34 34l-6 8M36 56l-8 18M36 56l4 20" />
          <path d="M28 40 16 102" />
          <path d={`M4 104${RIPPLE}${RIPPLE}`} />
        </>
      )}
    </Ink>
  );
}

/** A laphet-yay teacup on its saucer, with rising steam. */
export function Teacup({ className }: DoodleProps) {
  const cup = "M18 44h56c0 26-12 40-28 40S18 70 18 44Z";
  return (
    <Ink viewBox="0 0 100 100" className={className}>
      {({ dots }) => (
        <>
          <path d="M36 36c-6-8 6-12 0-20" className={styles.steam} />
          <path d="M48 32c-6-8 6-12 0-20" className={`${styles.steam} ${styles.steamLate}`} />
          <path d="M60 36c-6-8 6-12 0-20" className={styles.steam} />
          <path d={cup} className={paperClass} />
          <path d="M21 54h50v8H23Z" fill={`url(#${dots})`} stroke="none" />
          <path d={cup} />
          <path d="M74 52c14 0 14 18-2 20" />
          <path d="M8 88h80" />
        </>
      )}
    </Ink>
  );
}
