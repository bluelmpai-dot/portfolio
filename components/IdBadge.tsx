"use client";

import Image from "next/image";
import { animate, motion, useMotionValue, useReducedMotion, useSpring, useTransform, useVelocity, type AnimationPlaybackControls } from "motion/react";
import { useEffect, useRef, type PointerEvent } from "react";
import { site } from "@/data/site";
import styles from "./IdBadge.module.css";

/** How far the lanyard can be pulled aside (degrees) and down (px), before it resists completely. */
const MAX_SWING_DEG = 34;
const MAX_STRETCH_PX = 46;
/** A slow, long-settling swing: it should feel like something heavy on a strap. */
const SWING_SPRING = { type: "spring", stiffness: 42, damping: 3.2, mass: 1 } as const;
const STRETCH_SPRING = { type: "spring", stiffness: 320, damping: 16 } as const;
/** A small nudge as it drops in on arrival, so it's clear the badge is hanging free. */
const ARRIVAL_SWING_DEG = 5;
const ARRIVAL_DELAY_S = 0.5;
/** The card lags behind the strap, tipping against the way it's moving. */
const CARD_LAG = { input: [-90, 90], output: [9, -9] };
const CARD_SPRING = { stiffness: 120, damping: 11 };
const STRAP_WORDS = 14;

/** The further past the start, the less it follows: real things slow before they stop. */
const resist = (distance: number, limit: number) => (limit * distance) / (limit + Math.abs(distance));

/**
 * A staff-pass style ID with the portrait on it, hanging from the top of the screen by a lanyard.
 * Drag it and let go: it swings from the top of the strap and settles back.
 */
export function IdBadge() {
  const reduceMotion = useReducedMotion();
  const swing = useMotionValue(0);
  const stretch = useMotionValue(0);
  const cardTip = useSpring(useTransform(useVelocity(swing), CARD_LAG.input, CARD_LAG.output), CARD_SPRING);
  const dragRef = useRef<{ x: number; y: number; arm: number; startSwing: number } | null>(null);
  const motionsRef = useRef<AnimationPlaybackControls[]>([]);

  const stopMotions = () => {
    motionsRef.current.forEach((motionInProgress) => motionInProgress.stop());
    motionsRef.current = [];
  };

  useEffect(() => {
    if (reduceMotion) return;
    swing.set(ARRIVAL_SWING_DEG);
    const nudge = animate(swing, 0, { ...SWING_SPRING, delay: ARRIVAL_DELAY_S });
    motionsRef.current = [nudge];
    return stopMotions;
  }, [reduceMotion, swing]);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    stopMotions();
    event.currentTarget.setPointerCapture(event.pointerId);
    // The arm runs from the strap's top to where it was grabbed, so that point stays under the pointer.
    dragRef.current = { x: event.clientX, y: event.clientY, arm: Math.max(1, event.clientY), startSwing: swing.get() };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const pulled = drag.startSwing + (Math.atan2(event.clientX - drag.x, drag.arm) * 180) / Math.PI;
    swing.set(resist(pulled, MAX_SWING_DEG));
    stretch.set(resist(Math.max(0, event.clientY - drag.y), MAX_STRETCH_PX));
  };

  const onPointerEnd = () => {
    if (!dragRef.current) return;
    dragRef.current = null;
    motionsRef.current = [
      animate(swing, 0, { ...SWING_SPRING, velocity: swing.getVelocity() }),
      animate(stretch, 0, STRETCH_SPRING),
    ];
  };

  return (
    <section className={styles.pass} aria-label={`${site.name}'s ID`}>
      <div className={styles.arrive}>
        <motion.div className={styles.pivot} style={{ rotate: swing, y: stretch }}>
          <div className={styles.hanger}>
            <div className={styles.strap} aria-hidden="true">
              <span>{Array.from({ length: STRAP_WORDS }, () => site.name).join(" · ")}</span>
            </div>
            <svg className={styles.clip} viewBox="0 0 40 74" aria-hidden="true">
              <rect x="4" y="0" width="32" height="12" rx="1.5" className={styles.clamp} />
              <circle cx="20" cy="24" r="9" className={styles.wire} />
              <path d="M20 33v6M14 39h12v6l-4 3v8a2 2 0 0 0 4 0v-3M18 48v9c0 7 10 8 12 1v-6" className={styles.wire} />
              <path d="M12 74c0-6 3-10 8-10s8 4 8 10" className={styles.tab} />
            </svg>
            <motion.div
              className={styles.card}
              style={{ rotate: cardTip }}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerEnd}
              onPointerCancel={onPointerEnd}
            >
              <div className={styles.paper}>
                <p className={styles.head}>
                  <span>Designer pass</span>
                  <span>2026</span>
                </p>
                <div className={styles.photo}>
                  <Image
                    src="/lwin-portrait.jpg"
                    alt={`${site.name} in a black cowboy hat and glasses, looking to the side`}
                    width={1500}
                    height={2000}
                    sizes="(max-width: 760px) 70vw, 24rem"
                    draggable={false}
                    priority
                  />
                </div>
                <div className={styles.who}>
                  <h1 className={styles.name}>{site.name}</h1>
                  <p className={styles.role}>{site.title}</p>
                </div>
                <p className={styles.foot}>
                  <span>{site.now[1]}</span>
                  <span>{site.location}</span>
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
      <p className={styles.hint} aria-hidden="true">
        Drag the card
      </p>
    </section>
  );
}
