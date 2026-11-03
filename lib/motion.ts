// Shared motion vocabulary, following Apple's damping/response model.
// Critically damped (bounce 0) by default; bounce only after a gesture with momentum.

export const spring = {
  default: { type: "spring", bounce: 0, duration: 0.4 },
  snappy: { type: "spring", bounce: 0, duration: 0.3 },
  momentum: { type: "spring", bounce: 0.2, duration: 0.4 },
} as const;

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
