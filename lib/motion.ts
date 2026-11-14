// Shared motion vocabulary, following Apple's damping/response model.
// Critically damped (bounce 0) by default; bounce only after a gesture with momentum.

export const spring = {
  default: { type: "spring", bounce: 0, duration: 0.4 },
  snappy: { type: "spring", bounce: 0, duration: 0.3 },
  momentum: { type: "spring", bounce: 0.2, duration: 0.4 },
} as const;

/** If the text watcher (TextReveal) hasn't started by then, show every headline as it is. */
const TEXT_MOTION_FAILSAFE_MS = 4000;

/**
 * Runs before the first paint: turns on the headline entrances (see "Text coming in" in globals.css)
 * unless the visitor prefers reduced motion, with a failsafe so text can never stay hidden.
 */
export const TEXT_MOTION_INIT_SCRIPT = `(function(){try{var r=document.documentElement;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;r.dataset.textMotion="on";setTimeout(function(){if(!r.dataset.textReady)delete r.dataset.textMotion},${TEXT_MOTION_FAILSAFE_MS})}catch(e){}})()`;

/** Critically damped spring for pointer-following values (damping = 2·√stiffness). */
export const followSpring = { stiffness: 400, damping: 40, mass: 1 } as const;

const SCROLL_DECELERATION = 0.998;

/** Apple's momentum projection: where a flick would come to rest. */
export function projectMomentum(velocity: number, decelerationRate = SCROLL_DECELERATION): number {
  return ((velocity / 1000) * decelerationRate) / (1 - decelerationRate);
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
