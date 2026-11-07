"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, useVelocity } from "motion/react";
import { useEffect, useState } from "react";
import styles from "./CursorTag.module.css";

/** Only for a mouse or trackpad: a finger has no cursor to follow. */
const FINE_POINTER = "(hover: hover) and (pointer: fine)";
/** Loose and light: it drifts after the arrow, overshoots a touch and settles. */
const DRIFT = { stiffness: 70, damping: 11, mass: 0.8 };
/** Sideways speed (px/s) that gives the fullest lean, and how far that lean goes (degrees). */
const LEAN_SPEED = 1500;
const LEAN_DEGREES = 14;

/** Over these, the page shows its own label at the pointer, so the bubble steps aside. */
const OWN_CURSOR = "[data-own-cursor]";

const overOwnCursor = (event: PointerEvent) => event.target instanceof Element && event.target.closest(OWN_CURSOR) !== null;

/** A white "L" bubble floating just above the visitor's normal arrow, bobbing as it follows. */
export function CursorTag() {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const followX = useSpring(x, DRIFT);
  const followY = useSpring(y, DRIFT);
  const lean = useTransform(useVelocity(followX), [-LEAN_SPEED, LEAN_SPEED], [-LEAN_DEGREES, LEAN_DEGREES]);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (!window.matchMedia(FINE_POINTER).matches) return;

    let inside = false;
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      // Arriving from outside: appear at the arrow rather than flying across the page to it.
      if (!inside) {
        inside = true;
        x.jump(event.clientX);
        y.jump(event.clientY);
        followX.jump(event.clientX);
        followY.jump(event.clientY);
        setShown(!overOwnCursor(event));
        return;
      }
      x.set(event.clientX);
      y.set(event.clientY);
      setShown(!overOwnCursor(event));
    };
    const onLeave = () => {
      inside = false;
      setShown(false);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [x, y, followX, followY]);

  return (
    <motion.div
      className={styles.anchor}
      style={reduceMotion ? { x, y } : { x: followX, y: followY, rotate: lean }}
      aria-hidden="true"
    >
      <span className={styles.tag} data-shown={shown}>
        L
      </span>
    </motion.div>
  );
}
