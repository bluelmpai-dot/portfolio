"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

/** Target on-screen size (CSS px) of one dither cell, so pixels stay chunky at any width. */
const CELL_PX = 6;
const MIN_COLS = 80;
const MAX_COLS = 260;
/** Mask resolution used to find the white around the drawing and the eyes. */
const MASK_SIZE = 600;
/** Pixels darker than this count as ink when finding the outline. */
const INK_LEVEL = 200;
/** Pixels darker than this count as an eye mark. */
const EYE_LEVEL = 110;
/** Drawing size relative to the hero height: the face fills it top to bottom. */
const HEAD_SCALE = 1.55;
/** On very wide screens the drawing is at least this wide relative to the hero, so the face spans it edge to edge. */
const MIN_WIDTH_SCALE = 1.6;
/** The drawing point (fractions) placed at the hero's centre: set low so the eyes sit above the text line. */
const FACE_CENTRE = { x: 0.5, y: 0.61 };
/** Taller than this (height / width), the hero is a phone: the face fits the width and sits up top, leaving paper below for the text. */
const PORTRAIT_RATIO = 1.3;
const PORTRAIT_WIDTH_SCALE = 2.2;
/** Where FACE_CENTRE lands on phones, as a fraction of the hero height. */
const PORTRAIT_CENTRE_Y = 0.38;
/** How far the gaze follows the pointer each frame (0–1): lower glides more. */
const FOLLOW = 0.1;
/** Seconds of pointer stillness before the idle look-around takes over. */
const IDLE_AFTER_S = 3;
/** Tones darker than this print as solid ink, so the hair and lines stay bold. */
const SOLID_INK = 0.16;

/** Measured eye marks (lid + pupil) in the source drawing, used if detection misses. */
const FALLBACK_EYES: Eye[] = [
  { cx: 0.4086, cy: 0.5541, w: 0.067, h: 0.032 },
  { cx: 0.5512, cy: 0.5527, w: 0.067, h: 0.032 },
];

const BAYER_8 = [
  0, 48, 12, 60, 3, 51, 15, 63, 32, 16, 44, 28, 35, 19, 47, 31, 8, 56, 4, 52, 11, 59, 7, 55, 40, 24, 36, 20, 43, 27,
  39, 23, 2, 50, 14, 62, 1, 49, 13, 61, 34, 18, 46, 30, 33, 17, 45, 29, 10, 58, 6, 54, 9, 57, 5, 53, 42, 26, 38, 22,
  41, 25, 37, 21,
].map((v) => (v + 0.5) / 64);

type Rgb = [number, number, number];
/** An eye in drawing fractions: centre and size of the original lid-and-pupil mark. */
type Eye = { cx: number; cy: number; w: number; h: number };

function parseColour(value: string, fallback: Rgb): Rgb {
  const hex = value.trim().match(/^#([0-9a-f]{6})$/i);
  if (!hex) return fallback;
  const n = parseInt(hex[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** The two eye marks: mid-sized dark blobs in the band where the glasses sit. */
function findEyes(px: Uint8ClampedArray, size: number): Eye[] {
  const seen = new Uint8Array(size * size);
  const found: Eye[] = [];
  const minArea = 15 * (size / 600) ** 2;
  const maxArea = 600 * (size / 600) ** 2;
  for (let y = Math.floor(size * 0.4); y < size * 0.68; y++) {
    for (let x = Math.floor(size * 0.25); x < size * 0.75; x++) {
      const start = y * size + x;
      if (seen[start] || px[start * 4] >= EYE_LEVEL) continue;
      const stack = [start];
      seen[start] = 1;
      let n = 0;
      let minX = x;
      let maxX = x;
      let minY = y;
      let maxY = y;
      while (stack.length > 0) {
        const k = stack.pop() as number;
        const kx = k % size;
        const ky = (k - kx) / size;
        n++;
        minX = Math.min(minX, kx);
        maxX = Math.max(maxX, kx);
        minY = Math.min(minY, ky);
        maxY = Math.max(maxY, ky);
        for (const nb of [k - 1, k + 1, k - size, k + size]) {
          if (nb >= 0 && nb < size * size && !seen[nb] && px[nb * 4] < EYE_LEVEL) {
            seen[nb] = 1;
            stack.push(nb);
          }
        }
      }
      if (n > minArea && n < maxArea) {
        found.push({
          cx: (minX + maxX + 1) / 2 / size,
          cy: (minY + maxY + 1) / 2 / size,
          w: (maxX - minX + 1) / size,
          h: (maxY - minY + 1) / size,
        });
      }
    }
  }
  return found.length === 2 ? found.sort((a, b) => a.cx - b.cx) : FALLBACK_EYES;
}

/**
 * The avatar drawing prepared for animation: the white around it made transparent (flooded
 * in from the edges, with the ink thickened so small outline gaps hold) and the original eye
 * marks erased so live ones can be drawn in their place.
 */
function prepare(image: HTMLImageElement): { shape: HTMLCanvasElement; eyes: Eye[] } {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = MASK_SIZE;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return { shape: canvas, eyes: FALLBACK_EYES };
  ctx.drawImage(image, 0, 0, MASK_SIZE, MASK_SIZE);
  const data = ctx.getImageData(0, 0, MASK_SIZE, MASK_SIZE);
  const px = data.data;
  const size = MASK_SIZE;
  const eyes = findEyes(px, size);

  const thick = new Uint8Array(size * size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (px[(y * size + x) * 4] >= INK_LEVEL) continue;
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
  for (let i = 0; i < size; i++) queue.push(i, (size - 1) * size + i, i * size, i * size + size - 1);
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

  // Erase the original eyes (and their soft edges) to plain face.
  const pad = 4;
  for (const eye of eyes) {
    const x0 = Math.max(0, Math.floor((eye.cx - eye.w / 2) * size) - pad);
    const x1 = Math.min(size - 1, Math.ceil((eye.cx + eye.w / 2) * size) + pad);
    const y0 = Math.max(0, Math.floor((eye.cy - eye.h / 2) * size) - pad);
    const y1 = Math.min(size - 1, Math.ceil((eye.cy + eye.h / 2) * size) + pad);
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        const i = (y * size + x) * 4;
        if (px[i] < 240) {
          px[i] = px[i + 1] = px[i + 2] = 255;
        }
      }
    }
  }

  ctx.putImageData(data, 0, 0);
  return { shape: canvas, eyes };
}

/**
 * The avatar as a 1-bit dithered illustration filling its container, with live eyes that
 * look toward the pointer (the head turns a little too). Each frame: draw the face and its
 * eyes, shade with light from the pointer's side, then order-dither to ink and paper
 * (colours from --ink / --paper) and scale up crisply.
 */
export function DitherAvatar({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const out = canvas?.getContext("2d");
    if (!canvas || !out) return;

    const work = document.createElement("canvas");
    const ctx = work.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const pointer = { x: 0, y: 0, cx: 0, cy: 0, lastMove: -Infinity };
    let shape: HTMLCanvasElement | null = null;
    let eyes: Eye[] = FALLBACK_EYES;
    let ink: Rgb = [20, 20, 20];
    let paper: Rgb = [233, 230, 220];
    let cols = MIN_COLS;
    let rows = MIN_COLS;
    let frame = 0;
    let visible = true;

    const readColours = () => {
      const style = getComputedStyle(canvas);
      ink = parseColour(style.getPropertyValue("--ink"), ink);
      paper = parseColour(style.getPropertyValue("--paper"), paper);
    };

    // Size the dither grid to the element so each cell is about CELL_PX on screen.
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      cols = Math.round(Math.min(MAX_COLS, Math.max(MIN_COLS, rect.width / CELL_PX)));
      rows = Math.max(1, Math.round((cols * rect.height) / rect.width));
      canvas.width = work.width = cols;
      canvas.height = work.height = rows;
    };

    const drawFace = (lookX: number, lookY: number, withEyes = true) => {
      if (!shape) return;
      const portrait = rows > cols * PORTRAIT_RATIO;
      const size = portrait ? cols * PORTRAIT_WIDTH_SCALE : Math.max(rows * HEAD_SCALE, cols * MIN_WIDTH_SCALE);
      const centreY = portrait ? rows * PORTRAIT_CENTRE_Y : rows / 2;
      ctx.save();
      ctx.translate(cols / 2 + lookX * cols * 0.015, centreY + lookY * rows * 0.015);
      ctx.transform(1, lookX * 0.03, -lookY * 0.03, 1, 0, 0);
      ctx.translate(-FACE_CENTRE.x * size, -FACE_CENTRE.y * size);
      ctx.drawImage(shape, 0, 0, size, size);
      if (!withEyes) {
        ctx.restore();
        return;
      }

      // Live eyes: the heavy lid, with a pupil tucked under it that looks toward the pointer.
      ctx.fillStyle = "#000";
      ctx.strokeStyle = "#000";
      ctx.lineCap = "round";
      for (const eye of eyes) {
        const cx = eye.cx * size;
        const w = eye.w * size;
        const h = eye.h * size;
        const lid = eye.cy * size - h * 0.22;
        ctx.lineWidth = Math.max(1, h * 0.32);
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.5, lid + h * 0.06);
        ctx.quadraticCurveTo(cx, lid - h * 0.14, cx + w * 0.5, lid + h * 0.06);
        ctx.stroke();

        const r = h * 0.4;
        ctx.save();
        ctx.beginPath();
        ctx.rect(cx - w, lid, w * 2, h * 2);
        ctx.clip();
        ctx.beginPath();
        ctx.arc(cx + lookX * w * 0.3, lid + r * 0.75 + Math.max(0, lookY) * h * 0.35, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    };

    const render = () => {
      const lx = pointer.cx;
      const ly = pointer.cy;

      // 1. The face, then light from the pointer's side, kept to the face's silhouette. The mask
      // pass skips the eyes: under destination-in each stroke would erase everything outside it.
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, cols, rows);
      drawFace(lx, ly);
      ctx.globalCompositeOperation = "multiply";
      const gx = cols / 2 + lx * cols * 0.35;
      const gy = rows * 0.4 + ly * rows * 0.35;
      const light = ctx.createRadialGradient(gx, gy, rows * 0.05, cols / 2, rows / 2, rows * 0.85);
      light.addColorStop(0, "#ffffff");
      light.addColorStop(0.45, "#c4c4c4");
      light.addColorStop(1, "#4a4a4a");
      ctx.fillStyle = light;
      ctx.fillRect(0, 0, cols, rows);
      ctx.globalCompositeOperation = "destination-in";
      drawFace(lx, ly, false);

      // 2. Ordered dither to two colours.
      const src = ctx.getImageData(0, 0, cols, rows).data;
      const image = out.createImageData(cols, rows);
      const dst = image.data;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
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
      const targetX = idle ? Math.sin(seconds * 0.6) * 0.7 : pointer.x;
      const targetY = idle ? Math.cos(seconds * 0.45) * 0.4 : pointer.y;
      pointer.cx += (targetX - pointer.cx) * FOLLOW;
      pointer.cy += (targetY - pointer.cy) * FOLLOW;
      render();
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      if (!frame && visible && !reduceMotion) frame = requestAnimationFrame(loop);
    };

    // The pointer anywhere on the page steers the gaze, relative to the face's centre.
    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const halfW = Math.max(window.innerWidth / 2, 1);
      const halfH = Math.max(window.innerHeight / 2, 1);
      pointer.x = Math.max(-1, Math.min(1, (event.clientX - (rect.left + rect.width / 2)) / halfW));
      pointer.y = Math.max(-1, Math.min(1, (event.clientY - (rect.top + rect.height / 2)) / halfH));
      pointer.lastMove = performance.now() / 1000;
    };

    resize();
    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (shape) render();
    });
    resizeObserver.observe(canvas);

    const image = new Image();
    image.onload = () => {
      const prepared = prepare(image);
      shape = prepared.shape;
      eyes = prepared.eyes;
      readColours();
      render();
      start();
    };
    image.onerror = () => console.error("DitherAvatar: could not load /avatar.png");
    image.src = "/avatar.png";

    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    visibility.observe(canvas);

    if (!reduceMotion) window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibility.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [reduceMotion]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
