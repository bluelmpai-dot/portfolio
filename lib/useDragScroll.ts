"use client";

import { useRef, type MouseEvent, type PointerEvent } from "react";
import { projectMomentum } from "./motion";

const DRAG_THRESHOLD_PX = 10;
const VELOCITY_WINDOW_MS = 100;

type Sample = { x: number; t: number };

type DragState = {
  startX: number;
  startScroll: number;
  moved: boolean;
  samples: Sample[];
};

/** Pointer velocity in px/s over the last few moves. */
function releaseVelocity(samples: Sample[]): number {
  const first = samples[0];
  const last = samples[samples.length - 1];
  const seconds = (last.t - first.t) / 1000;
  return seconds > 0 ? (last.x - first.x) / seconds : 0;
}

/**
 * Mouse drag-to-scroll for a native horizontal scroller (touch and trackpads already scroll).
 * Tracks 1:1 after a small threshold; on release the flick is projected forward and
 * CSS scroll-snap picks the resting item. Spread the returned handlers onto the scroller.
 */
export function useDragScroll(reduceMotion: boolean) {
  const dragRef = useRef<DragState | null>(null);
  const suppressClickRef = useRef(false);

  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    suppressClickRef.current = false;
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    dragRef.current = {
      startX: event.clientX,
      startScroll: event.currentTarget.scrollLeft,
      moved: false,
      samples: [{ x: event.clientX, t: event.timeStamp }],
    };
  };

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const dx = event.clientX - drag.startX;
    if (!drag.moved) {
      if (Math.abs(dx) < DRAG_THRESHOLD_PX) return;
      drag.moved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      event.currentTarget.dataset.dragging = "true";
    }
    event.currentTarget.scrollLeft = drag.startScroll - dx;
    drag.samples = [...drag.samples, { x: event.clientX, t: event.timeStamp }].filter(
      (sample) => event.timeStamp - sample.t <= VELOCITY_WINDOW_MS,
    );
  };

  const onPointerEnd = (event: PointerEvent<HTMLElement>) => {
    const drag = dragRef.current;
    dragRef.current = null;
    if (!drag?.moved) return;
    const scroller = event.currentTarget;
    delete scroller.dataset.dragging;
    suppressClickRef.current = true;
    scroller.scrollTo({
      left: scroller.scrollLeft + projectMomentum(-releaseVelocity(drag.samples)),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  // A drag that ends over a link must not also open it.
  const onClickCapture = (event: MouseEvent) => {
    if (!suppressClickRef.current) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClickRef.current = false;
  };

  return {
    onPointerDown,
    onPointerMove,
    onPointerUp: onPointerEnd,
    onPointerCancel: onPointerEnd,
    onClickCapture,
  };
}
