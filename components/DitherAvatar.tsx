"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

/** Cells across the low-resolution drawing; each becomes one chunky screen pixel. */
const GRID = 160;
/** Mask resolution used to find the white around the drawing. */
const MASK_SIZE = 320;
/** Pixels darker than this count as ink when finding the outline. */
const INK_LEVEL = 200;
/** How far the turned head follows the pointer each frame (0–1): lower glides more. */
const FOLLOW = 0.09;
/** Seconds of pointer stillness before the idle look-around takes over. */
const IDLE_AFTER_S = 3;
/** Drawing size relative to the canvas (the source art has wide margins). */
const HEAD_SCALE = 1.3;
/** Tones darker than this print as solid ink, so the hair and lines stay bold. */
const SOLID_INK = 0.16;

const BAYER_8 = [
  0, 48, 12, 60, 3, 51, 15, 63, 32, 16, 44, 28, 35, 19, 47, 31, 8, 56, 4, 52, 11, 59, 7, 55, 40, 24, 36, 20, 43, 27,
  39, 23, 2, 50, 14, 62, 1, 49, 13, 61, 34, 18, 46, 30, 33, 17, 45, 29, 10, 58, 6, 54, 9, 57, 5, 53, 42, 26, 38, 22,
  41, 25, 37, 21,
].map((v) => (v + 0.5) / 64);

type Rgb = [number, number, number];

function parseColour(value: string, fallback: Rgb): Rgb {
  const hex = value.trim().match(/^#([0-9a-f]{6})$/i);
  if (!hex) return fallback;
  const n = parseInt(hex[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/**
 * The avatar drawing with the white around it made transparent, found by flooding in from the
 * edges over light pixels (with the ink slightly thickened so small gaps in the outline hold).
 */
function cutOut(image: HTMLImageElement): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = MASK_SIZE;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return canvas;
  ctx.drawImage(image, 0, 0, MASK_SIZE, MASK_SIZE);
  const data = ctx.getImageData(0, 0, MASK_SIZE, MASK_SIZE);
  const px = data.data;
  const size = MASK_SIZE;

  const ink = new Uint8Array(size * size);
  for (let i = 0; i < size * size; i++) {
    if (px[i * 4] < INK_LEVEL) ink[i] = 1;
  }
  const thick = new Uint8Array(size * size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (!ink[y * size + x]) continue;
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          const nx = x + dx;
          const ny = y + dy;
          if (nx >= 0 && ny >= 0 && nx < size && ny < size) thick[ny * size + nx] = 1;
        }
      }
    }
  }

  const outside = new Uint8Array(size * size);
  const queue: number[] = [];
  for (let i = 0; i < size; i++) {
    queue.push(i, (size - 1) * size + i, i * size, i * size + size - 1);
  }
  while (queue.length > 0) {
    const i = queue.pop() as number;
    if (outside[i] || thick[i]) continue;
    outside[i] = 1;
    const x = i % size;
    const y = (i - x) / size;
    if (x > 0) queue.push(i - 1);
    if (x < size - 1) queue.push(i + 1);
    if (y > 0) queue.push(i - size);
    if (y < size - 1) queue.push(i + size);
  }
  for (let i = 0; i < size * size; i++) {
    if (outside[i]) px[i * 4 + 3] = 0;
  }
  ctx.putImageData(data, 0, 0);
  return canvas;
}

/**
 * The avatar as a 1-bit dithered illustration that turns to look toward the pointer.
 * Each frame: draw the cut-out small and turned, shade it with light from the pointer's side,
 * then order-dither it to ink and paper (colours from --ink / --paper) and scale up crisply.
 */
export function DitherAvatar({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const out = canvas?.getContext("2d");
    if (!canvas || !out) return;
    canvas.width = canvas.height = GRID;

    const work = document.createElement("canvas");
    work.width = work.height = GRID;
    const ctx = work.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const pointer = { x: 0, y: 0, cx: 0, cy: 0, lastMove: -Infinity };
    let shape: HTMLCanvasElement | null = null;
    let ink: Rgb = [20, 20, 20];
    let paper: Rgb = [233, 230, 220];
    let frame = 0;
    let visible = true;
    let tick = 0;

    const readColours = () => {
      const style = getComputedStyle(canvas);
      ink = parseColour(style.getPropertyValue("--ink"), ink);
      paper = parseColour(style.getPropertyValue("--paper"), paper);
    };

    const drawHead = (turnX: number, turnY: number, size: number) => {
      ctx.save();
      ctx.translate(GRID / 2 + turnX * GRID * 0.06, GRID / 2 + turnY * GRID * 0.05);
      ctx.transform(Math.cos(turnX * 0.5), Math.sin(turnX) * 0.16, -Math.sin(turnY) * 0.14, Math.cos(turnY * 0.4), 0, 0);
      if (shape) ctx.drawImage(shape, -size / 2, -size / 2, size, size);
      ctx.restore();
    };

    const render = () => {
      const tx = pointer.cx;
      const ty = pointer.cy;
      const size = GRID * HEAD_SCALE;

      // 1. The turned head, then light from the pointer's side, kept to the head's silhouette.
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, GRID, GRID);
      drawHead(tx, ty, size);
      ctx.globalCompositeOperation = "multiply";
      const lx = GRID / 2 + tx * GRID * 0.3;
      const ly = GRID * 0.42 + ty * GRID * 0.3;
      const light = ctx.createRadialGradient(lx, ly, GRID * 0.04, GRID / 2, GRID / 2, GRID * 0.55);
      light.addColorStop(0, "#ffffff");
      light.addColorStop(0.45, "#c4c4c4");
      light.addColorStop(1, "#4a4a4a");
      ctx.fillStyle = light;
      ctx.fillRect(0, 0, GRID, GRID);
      ctx.globalCompositeOperation = "destination-in";
      drawHead(tx, ty, size);

      // 2. Ordered dither to two colours.
      const src = ctx.getImageData(0, 0, GRID, GRID).data;
      const image = out.createImageData(GRID, GRID);
      const dst = image.data;
      for (let y = 0; y < GRID; y++) {
        for (let x = 0; x < GRID; x++) {
          const i = (y * GRID + x) * 4;
          const alpha = src[i + 3] / 255;
          const lum = alpha === 0 ? 1 : 1 - alpha + alpha * ((0.299 * src[i] + 0.587 * src[i + 1] + 0.114 * src[i + 2]) / 255);
          const colour = lum < SOLID_INK || lum < BAYER_8[(y % 8) * 8 + (x % 8)] ? ink : paper;
          dst[i] = colour[0];
          dst[i + 1] = colour[1];
          dst[i + 2] = colour[2];
          dst[i + 3] = 255;
        }
      }
      out.putImageData(image, 0, 0);
    };

    const loop = (time: number) => {
      frame = 0;
      if (!visible) return;
      const seconds = time / 1000;
      const idle = seconds - pointer.lastMove > IDLE_AFTER_S;
      const targetX = idle ? Math.sin(seconds * 0.6) * 0.45 : pointer.x;
      const targetY = idle ? Math.cos(seconds * 0.45) * 0.25 : pointer.y;
      pointer.cx += (targetX - pointer.cx) * FOLLOW;
      pointer.cy += (targetY - pointer.cy) * FOLLOW;
      if (++tick % 30 === 0) readColours();
      render();
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      if (!frame && visible && !reduceMotion) frame = requestAnimationFrame(loop);
    };

    // Pointer anywhere on the page steers the gaze, relative to the drawing's centre.
    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const halfW = Math.max(window.innerWidth / 2, 1);
      const halfH = Math.max(window.innerHeight / 2, 1);
      pointer.x = Math.max(-1, Math.min(1, (event.clientX - (rect.left + rect.width / 2)) / halfW));
      pointer.y = Math.max(-1, Math.min(1, (event.clientY - (rect.top + rect.height / 2)) / halfH));
      pointer.lastMove = performance.now() / 1000;
    };

    const image = new Image();
    image.onload = () => {
      shape = cutOut(image);
      readColours();
      render();
      start();
    };
    image.onerror = () => console.error("DitherAvatar: could not load /avatar.png");
    image.src = "/avatar.png";

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    observer.observe(canvas);

    // Re-read colours right away when the theme changes.
    const themeObserver = new MutationObserver(() => {
      readColours();
      if (shape) render();
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const scheme = window.matchMedia("(prefers-color-scheme: dark)");
    const onScheme = () => {
      readColours();
      if (shape) render();
    };
    scheme.addEventListener("change", onScheme);

    if (!reduceMotion) window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      themeObserver.disconnect();
      scheme.removeEventListener("change", onScheme);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [reduceMotion]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
