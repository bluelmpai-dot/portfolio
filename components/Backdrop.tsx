"use client";

import { useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { readPanels } from "@/lib/panels";
import styles from "./Backdrop.module.css";

/** Where something sits: a panel by name, a share across it (0 is its left edge), a share down the screen. */
type Spot = { panel: string; at: number; y: number; text?: string };

/** Huge faint words. At 0 they straddle the edge between two panels, so one screen hands over to the next. */
const WORDS: Spot[] = [
  { text: "hello", panel: "Who I am", at: 0, y: 0.74 },
  { text: "selected work", panel: "Work", at: 0, y: 0.2 },
  { text: "together", panel: "Contact", at: 1, y: 0.5 },
];

/** Soft sage light, far behind everything. */
const WASHES: Spot[] = [
  { panel: "Start", at: 0.85, y: 0.2 },
  { panel: "Who I am", at: 0.35, y: 0.95 },
  { panel: "Work", at: 0.05, y: 0.15 },
  { panel: "Skills", at: 0.5, y: 0.9 },
  { panel: "Contact", at: 0.8, y: 0.15 },
];

/** How far behind the page each layer lags: 0 moves with it, 1 stands still. */
const WORD_LAG = 0.32;
const WASH_LAG = 0.6;

type Placed = { x: number; y: number; lag: number; text?: string };

function place(spots: Spot[], lag: number): Placed[] {
  const panels = readPanels();
  return spots.flatMap((spot) => {
    const panel = panels.find((candidate) => candidate.label === spot.panel);
    return panel ? [{ x: Math.round(panel.left + panel.width * spot.at), y: spot.y, lag, text: spot.text }] : [];
  });
}

/**
 * The layer behind the panels of a sideways page. Its words and washes drift slower than the
 * panels in front, so scrolling reads as moving through depth rather than flipping slides.
 */
export function Backdrop() {
  const reduceMotion = useReducedMotion();
  const { scrollX } = useScroll();
  const itemsRef = useRef<(HTMLElement | null)[]>([]);
  const [items, setItems] = useState<Placed[]>([]);

  // Each item rests where it was placed when that spot is mid-screen, and lags behind on either side.
  const drift = useCallback(
    (scroll: number) => {
      if (reduceMotion) return;
      const half = window.innerWidth / 2;
      items.forEach((item, index) => {
        const element = itemsRef.current[index];
        if (element) element.style.transform = `translate3d(${Math.round((scroll - (item.x - half)) * item.lag)}px, 0, 0)`;
      });
    },
    [items, reduceMotion],
  );

  useEffect(() => {
    const measure = () => setItems([...place(WASHES, WASH_LAG), ...place(WORDS, WORD_LAG)]);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => drift(scrollX.get()), [drift, scrollX]);
  useMotionValueEvent(scrollX, "change", drift);

  return (
    <div className={styles.backdrop} aria-hidden="true">
      {items.map((item, index) => (
        <span
          key={`${item.text ?? "wash"}-${item.x}-${item.y}`}
          ref={(element) => {
            itemsRef.current[index] = element;
          }}
          className={item.text ? styles.word : styles.wash}
          style={{ left: item.x, top: `${item.y * 100}svh` }}
        >
          {item.text && <span className={styles.wordInner}>{item.text}</span>}
        </span>
      ))}
    </div>
  );
}
