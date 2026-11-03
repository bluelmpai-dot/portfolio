"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useReducedMotion } from "motion/react";
import { useEffect } from "react";
import { setSmoothScroll } from "@/lib/smoothScroll";

/** Fraction of the remaining distance covered each frame: lower is smoother and slower. */
const LERP = 0.075;
/** Each wheel or trackpad tick moves the page a little less than the browser default. */
const WHEEL_MULTIPLIER = 0.8;

/**
 * Smooth, slightly slower wheel and trackpad scrolling via Lenis. Touch keeps native
 * scrolling, horizontal gestures pass through to sideways scrollers, and reduced motion
 * turns it off entirely. Page position stays native, so sticky sections and scroll-linked
 * animations keep working.
 */
export function SmoothScroll() {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const lenis = new Lenis({
      lerp: LERP,
      wheelMultiplier: WHEEL_MULTIPLIER,
      gestureOrientation: "vertical",
      anchors: { offset: -16 },
      autoRaf: true,
    });
    setSmoothScroll(lenis);
    return () => {
      setSmoothScroll(null);
      lenis.destroy();
    };
  }, [reduceMotion]);

  return null;
}
