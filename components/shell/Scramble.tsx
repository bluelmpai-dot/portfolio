"use client";

import { useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
/** How many steps a label takes to settle, one step every other frame. */
const STEPS = 14;

/**
 * A label whose letters shuffle and settle left to right: once when it scrolls into view, and again
 * when pointed at. Screen readers get the plain text; reduced motion gets no shuffle.
 */
export function Scramble({ text, className }: { text: string; className?: string }) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const frame = useRef(0);

  const run = useCallback(() => {
    const element = ref.current;
    if (!element) return;
    cancelAnimationFrame(frame.current);
    let tick = 0;
    const step = () => {
      tick += 1;
      const settled = Math.floor((tick / (STEPS * 2)) * text.length);
      element.textContent = Array.from(text, (letter, index) =>
        index < settled || letter === " " ? letter : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
      ).join("");
      if (tick < STEPS * 2) frame.current = requestAnimationFrame(step);
      else element.textContent = text;
    };
    step();
  }, [text]);

  useEffect(() => {
    const element = ref.current;
    if (!element || reduceMotion) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      run();
      observer.disconnect();
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, [reduceMotion, run]);

  return (
    <span className={className} onPointerEnter={reduceMotion ? undefined : run}>
      <span className="visually-hidden">{text}</span>
      <span ref={ref} aria-hidden="true">
        {text}
      </span>
    </span>
  );
}
