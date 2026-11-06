"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useId, useRef, type PointerEvent } from "react";
import { scrollPageTo } from "@/lib/smoothScroll";
import styles from "./ScrollPencil.module.css";

/** Pencil length in px; it travels the track from top to bottom as the page scrolls. */
const PENCIL_PX = 92;

function maxScroll() {
  return document.documentElement.scrollHeight - window.innerHeight;
}

/**
 * The page scrollbar, drawn as the avatar's pencil on a dotted track (desktop pointers only).
 * Drag the pencil to scroll 1:1; click the track to glide there.
 */
export function ScrollPencil() {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ startY: number; startScroll: number } | null>(null);
  const { scrollYProgress } = useScroll();
  const top = useTransform(scrollYProgress, (p) => `calc(${p} * (100% - ${PENCIL_PX}px))`);
  const dotsId = `pencil-dots-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  // Pointer distance on the track maps to page distance, respecting where the pencil was grabbed.
  const scrollPerPixel = () => {
    const track = trackRef.current;
    if (!track) return 0;
    return maxScroll() / Math.max(1, track.clientHeight - PENCIL_PX);
  };

  const onPencilDown = (event: PointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { startY: event.clientY, startScroll: window.scrollY };
  };

  const onPencilMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const target = drag.startScroll + (event.clientY - drag.startY) * scrollPerPixel();
    scrollPageTo(Math.min(Math.max(target, 0), maxScroll()), { immediate: true });
  };

  const onPencilUp = () => {
    dragRef.current = null;
  };

  const onTrackDown = (event: PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const ratio = (event.clientY - rect.top - PENCIL_PX / 2) / Math.max(1, rect.height - PENCIL_PX);
    scrollPageTo(Math.min(Math.max(ratio, 0), 1) * maxScroll());
  };

  return (
    <div className={styles.rail} aria-hidden="true">
      <div ref={trackRef} className={styles.track} onPointerDown={onTrackDown}>
        <motion.div
          className={styles.pencil}
          style={{ top, height: PENCIL_PX }}
          onPointerDown={onPencilDown}
          onPointerMove={onPencilMove}
          onPointerUp={onPencilUp}
          onPointerCancel={onPencilUp}
        >
          <svg viewBox="0 0 28 92" className={styles.svg}>
            <defs>
              <pattern id={dotsId} width="4.5" height="4.5" patternUnits="userSpaceOnUse">
                <circle cx="2.25" cy="2.25" r="1" fill="#1d1d1f" />
              </pattern>
            </defs>
            <g stroke="#1d1d1f" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
              <rect x="6" y="3" width="16" height="10" rx="4" fill="#e9e6dc" />
              <path d="M6 13h16v52H6Z" fill="#e9e6dc" />
              <path d="M6 13h16v52H6Z" fill={`url(#${dotsId})`} />
              <path d="M6 65h16L14 88Z" fill="#e9e6dc" />
              <path d="M11.3 80.4h5.4L14 88Z" fill="#1d1d1f" stroke="none" />
            </g>
          </svg>
        </motion.div>
      </div>
    </div>
  );
}
