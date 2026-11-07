"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import type { Shot } from "@/data/shots";
import { lockPageScroll } from "@/lib/smoothScroll";
import styles from "./ShotViewer.module.css";

type ShotViewerProps = {
  shots: Shot[];
  /** The open piece, or null when closed. */
  index: number | null;
  onChange: (index: number | null) => void;
};

/**
 * One piece, large, over a frosted desk. Esc or a click outside closes it; the arrow keys and the
 * side buttons step through the rest. Focus goes to Close on open and back to the print on close.
 */
export function ShotViewer({ shots, index, onChange }: ShotViewerProps) {
  const reduceMotion = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const open = index !== null;
  const shot = open ? shots[index] : null;
  const step = (by: number) => index !== null && onChange((index + by + shots.length) % shots.length);

  useEffect(() => {
    if (!open) return;
    returnFocusRef.current = document.activeElement as HTMLElement | null;
    lockPageScroll(true);
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      lockPageScroll(false);
      returnFocusRef.current?.focus({ preventScroll: true });
    };
  }, [open]);

  // A modal: Tab and Shift+Tab wrap round its own buttons and link instead of reaching the page behind.
  const keepFocusInside = (event: KeyboardEvent) => {
    const focusable = overlayRef.current?.querySelectorAll<HTMLElement>("button, a[href]");
    if (!focusable || focusable.length === 0) return;
    const [first, last] = [focusable[0], focusable[focusable.length - 1]];
    const active = document.activeElement;
    if (event.shiftKey && (active === first || !overlayRef.current?.contains(active))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (active === last || !overlayRef.current?.contains(active))) {
      event.preventDefault();
      first.focus();
    }
  };

  useEffect(() => {
    if (index === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Tab") keepFocusInside(event);
      if (event.key === "Escape") onChange(null);
      if (event.key === "ArrowRight") onChange((index + 1) % shots.length);
      if (event.key === "ArrowLeft") onChange((index - 1 + shots.length) % shots.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, onChange, shots.length]);

  const enter = reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 24 };

  return (
    <AnimatePresence>
      {shot && index !== null && (
        <motion.div
          ref={overlayRef}
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          aria-label={shot.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={() => onChange(null)}
        >
          <button ref={closeRef} type="button" className={styles.close} onClick={() => onChange(null)} aria-label="Close">
            <span aria-hidden="true">×</span>
          </button>
          <button
            type="button"
            className={`${styles.step} ${styles.prev}`}
            onClick={(event) => {
              event.stopPropagation();
              step(-1);
            }}
            aria-label="Previous piece"
          >
            <span aria-hidden="true">‹</span>
          </button>
          <button
            type="button"
            className={`${styles.step} ${styles.next}`}
            onClick={(event) => {
              event.stopPropagation();
              step(1);
            }}
            aria-label="Next piece"
          >
            <span aria-hidden="true">›</span>
          </button>

          <AnimatePresence mode="wait" initial={false}>
            <motion.figure
              key={shot.href}
              className={styles.figure}
              initial={enter}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: -12 }}
              transition={{ type: "spring", bounce: 0.18, duration: 0.55 }}
              onClick={(event) => event.stopPropagation()}
            >
              <Image
                src={shot.image.src}
                alt={shot.image.alt}
                width={shot.image.width}
                height={shot.image.height}
                sizes="(max-width: 760px) 92vw, 70vw"
                className={styles.image}
                priority
              />
              <figcaption className={styles.caption}>
                <span className={styles.count}>
                  {String(index + 1).padStart(2, "0")} / {String(shots.length).padStart(2, "0")}
                </span>
                <span className={styles.title}>{shot.title}</span>
                <span className={styles.category}>{shot.category}</span>
                <a href={shot.href} target="_blank" rel="noreferrer" className={`button ${styles.visit}`}>
                  View on Dribbble <span aria-hidden="true">↗</span>
                </a>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
