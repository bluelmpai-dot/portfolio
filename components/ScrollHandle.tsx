"use client";

import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { panelAt, readPanels, type Panel } from "@/lib/panels";
import { isHorizontalPage, pageScrollLimit, pageScrollPosition, scrollPageTo } from "@/lib/smoothScroll";
import styles from "./ScrollHandle.module.css";

/** Handle length in px; it travels the whole track as the page scrolls. */
const HANDLE_PX = 92;

/**
 * The page scrollbar (desktop pointers only): a slim capsule down the right edge of a page that
 * scrolls down, or along the bottom of one that scrolls sideways. Drag it to scroll 1:1; click the
 * track to glide there.
 */
export function ScrollHandle() {
  const pathname = usePathname();
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ startPointer: number; startScroll: number } | null>(null);
  const [horizontal, setHorizontal] = useState(false);
  const panelsRef = useRef<Panel[]>([]);
  const [current, setCurrent] = useState(-1);
  const { scrollX, scrollXProgress, scrollYProgress } = useScroll();
  const alongTrack = (progress: number) => `calc(${progress} * (100% - ${HANDLE_PX}px))`;
  const left = useTransform(scrollXProgress, alongTrack);
  const top = useTransform(scrollYProgress, alongTrack);

  useEffect(() => {
    setHorizontal(isHorizontalPage());
  }, [pathname]);

  // On a sideways page the handle carries the name of the panel you're on.
  const showPanel = (scroll: number) => setCurrent(panelAt(panelsRef.current, scroll, window.innerWidth));
  useEffect(() => {
    if (!horizontal) return;
    const measure = () => {
      panelsRef.current = readPanels();
      showPanel(window.scrollX);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [horizontal, pathname]);
  useMotionValueEvent(scrollX, "change", (scroll) => horizontal && showPanel(scroll));
  const panel = panelsRef.current[current];

  const pointerAlongTrack = (event: PointerEvent<HTMLDivElement>) => (horizontal ? event.clientX : event.clientY);

  // Pointer distance on the track maps to page distance, respecting where the handle was grabbed.
  const scrollPerPixel = () => {
    const track = trackRef.current;
    if (!track) return 0;
    const length = horizontal ? track.clientWidth : track.clientHeight;
    return pageScrollLimit() / Math.max(1, length - HANDLE_PX);
  };

  const onHandleDown = (event: PointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { startPointer: pointerAlongTrack(event), startScroll: pageScrollPosition() };
  };

  const onHandleMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const target = drag.startScroll + (pointerAlongTrack(event) - drag.startPointer) * scrollPerPixel();
    scrollPageTo(Math.min(Math.max(target, 0), pageScrollLimit()), { immediate: true });
  };

  const onHandleUp = () => {
    dragRef.current = null;
  };

  const onTrackDown = (event: PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const start = horizontal ? rect.left : rect.top;
    const length = horizontal ? rect.width : rect.height;
    const ratio = (pointerAlongTrack(event) - start - HANDLE_PX / 2) / Math.max(1, length - HANDLE_PX);
    scrollPageTo(Math.min(Math.max(ratio, 0), 1) * pageScrollLimit());
  };

  return (
    <div
      className={styles.rail}
      data-axis={horizontal ? "x" : "y"}
      aria-hidden="true"
    >
      <div ref={trackRef} className={styles.track} onPointerDown={onTrackDown}>
        {/* Keyed by axis: motion would otherwise leave the other axis's inline position behind. */}
        <motion.div
          key={horizontal ? "x" : "y"}
          className={styles.grip}
          style={horizontal ? { left, width: HANDLE_PX } : { top, height: HANDLE_PX }}
          onPointerDown={onHandleDown}
          onPointerMove={onHandleMove}
          onPointerUp={onHandleUp}
          onPointerCancel={onHandleUp}
        >
          <span className={styles.handle} />
          {horizontal && (
            <span className={styles.label} data-shown={Boolean(panel)}>
              {panel && (
                <>
                  <span className={styles.count}>{String(current + 1).padStart(2, "0")}</span> {panel.label}
                </>
              )}
            </span>
          )}
        </motion.div>
      </div>
    </div>
  );
}
