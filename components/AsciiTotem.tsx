"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { watchTheme } from "@/lib/theme";

/** Characters from light to dense: on paper, denser glyphs read as darker metal. */
const RAMP = " .,:;irsXA253hMHGS#9B&@";
/** Character cell size in CSS px. */
const CHAR_W = 6;
const CHAR_H = 10;
/** Surface samples around and along the totem. */
const AROUND = 220;
const ALONG = 260;
/** Spin speed (radians per second) and the slow wobble of its axis. */
const SPIN_SPEED = 9;
const PRECESSION_SPEED = 0.9;
const TILT = 0.13;
/** Camera looks down a little, like the film's tabletop shot. */
const CAMERA_PITCH = 0.32;
/** Totem height as a share of the canvas height. */
const HEIGHT_SHARE = 0.86;
/** The profile, in shares of the totem's height: cone below the disc, stem above. */
const DISC_BOTTOM = 0.3;
const DISC_TOP = 0.35;
const DISC_RADIUS = 0.44;

/**
 * Radius of the totem at height y (0 = bottom tip, 1 = top of the stem): a short cone under a
 * wide thin disc, which flares up into a slender stem with a rounded point.
 */
function radiusAt(y: number): number {
  if (y < DISC_BOTTOM) return 0.15 * Math.pow(y / DISC_BOTTOM, 0.75);
  if (y < DISC_TOP) {
    const t = (y - DISC_BOTTOM) / (DISC_TOP - DISC_BOTTOM);
    return 0.15 + (DISC_RADIUS - 0.15) * Math.sin((t * Math.PI) / 2) ** 0.3;
  }
  // Concave flare from the disc into a stem that tapers to a fine rounded point.
  const s = (y - DISC_TOP) / (1 - DISC_TOP);
  const flare = 0.016 + 0.034 * (1 - s) + (DISC_RADIUS - 0.05) * Math.exp(-s / 0.1);
  if (y < 0.95) return flare;
  return flare * Math.sqrt(Math.max(0, 1 - ((y - 0.95) / 0.05) ** 2));
}

type Frame = { cols: number; rows: number; depth: Float32Array; tone: Float32Array };

/** One frame: the spinning, precessing solid of revolution, shaded and z-buffered per character cell. */
function renderTotem(frame: Frame, time: number) {
  const { cols, rows, depth, tone } = frame;
  depth.fill(-Infinity);
  tone.fill(-1);

  const spin = time * SPIN_SPEED;
  const precession = time * PRECESSION_SPEED;
  const tilt = TILT * (0.85 + 0.15 * Math.sin(time * 0.7));
  const scale = rows * HEIGHT_SHARE;
  const toCol = (CHAR_H / CHAR_W) * scale;
  const originX = cols / 2;
  const originY = rows * 0.9;

  // Axis tilt (about x), then precession (about the vertical), then the camera pitch.
  const ct = Math.cos(tilt);
  const st = Math.sin(tilt);
  const cp = Math.cos(precession);
  const sp = Math.sin(precession);
  const cc = Math.cos(CAMERA_PITCH);
  const sc = Math.sin(CAMERA_PITCH);
  const transform = (x: number, y: number, z: number): [number, number, number] => {
    const y1 = y * ct - z * st;
    const z1 = y * st + z * ct;
    const x2 = x * cp + z1 * sp;
    const z2 = -x * sp + z1 * cp;
    return [x2, y1 * cc - z2 * sc, y1 * sc + z2 * cc];
  };

  // Light from the upper left, slightly in front.
  const light = [-0.55, 0.7, 0.45];
  const lightLen = Math.hypot(light[0], light[1], light[2]);

  for (let j = 0; j <= ALONG; j++) {
    const y = j / ALONG;
    const r = radiusAt(y);
    const dr = (radiusAt(Math.min(1, y + 0.002)) - radiusAt(Math.max(0, y - 0.002))) / 0.004;
    for (let i = 0; i < AROUND; i++) {
      const phi = (i / AROUND) * Math.PI * 2;
      const cos = Math.cos(phi);
      const sin = Math.sin(phi);
      const [px, py, pz] = transform(r * cos, y, r * sin);
      const [nx, ny, nz] = transform(cos, -dr, sin);
      if (nz < -0.05) continue; // facing away from the camera
      const col = Math.round(originX + px * toCol);
      const row = Math.round(originY - py * scale);
      if (col < 0 || col >= cols || row < 0 || row >= rows) continue;
      const k = row * cols + col;
      if (pz <= depth[k]) continue;
      depth[k] = pz;
      const nLen = Math.hypot(nx, ny, nz) || 1;
      const lambert = Math.max(0, (nx * light[0] + ny * light[1] + nz * light[2]) / (nLen * lightLen));
      // Faint machined bands that turn with the spin, so the rotation reads on a round body.
      const bands = 0.82 + 0.18 * Math.cos(6 * (phi + spin));
      const brightness = (0.12 + 0.88 * lambert) * bands;
      tone[k] = 1 - brightness; // dark metal on paper: shadow = dense glyph
    }
  }

  // A soft shadow under the tip, offset away from the light.
  const tipRow = Math.round(originY);
  for (let dy = -1; dy <= 1; dy++) {
    const row = tipRow + dy + 1;
    if (row < 0 || row >= rows) continue;
    const half = Math.round((0.36 - Math.abs(dy) * 0.12) * toCol);
    for (let dx = -half; dx <= half; dx++) {
      const col = Math.round(originX + 0.18 * toCol + dx);
      if (col < 0 || col >= cols) continue;
      const k = row * cols + col;
      if (tone[k] >= 0) continue;
      tone[k] = 0.18 * (1 - Math.abs(dx) / (half + 1));
    }
  }
}

/** The Inception totem, spinning forever as ASCII art in the page's ink colour. */
export function AsciiTotem({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let frame: Frame = { cols: 0, rows: 0, depth: new Float32Array(0), tone: new Float32Array(0) };
    let raf = 0;
    let visible = false;
    let ink = "#1d1d1f";

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cols = Math.max(1, Math.floor(rect.width / CHAR_W));
      const rows = Math.max(1, Math.floor(rect.height / CHAR_H));
      frame = { cols, rows, depth: new Float32Array(cols * rows), tone: new Float32Array(cols * rows) };
      ink = getComputedStyle(canvas).getPropertyValue("--fg").trim() || ink;
    };

    const draw = (time: number) => {
      renderTotem(frame, time);
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);
      ctx.fillStyle = ink;
      ctx.font = `${CHAR_H - 1}px ui-monospace, "SF Mono", Menlo, monospace`;
      ctx.textBaseline = "top";
      const last = RAMP.length - 1;
      // One fillText per character keeps the grid exact whatever the font's advance.
      for (let row = 0; row < frame.rows; row++) {
        for (let col = 0; col < frame.cols; col++) {
          const t = frame.tone[row * frame.cols + col];
          if (t < 0) continue;
          ctx.fillText(RAMP[Math.max(1, Math.min(last, Math.round(t * last)))], col * CHAR_W, row * CHAR_H);
        }
      }
    };

    const loop = (now: number) => {
      raf = 0;
      if (!visible) return;
      draw(now / 1000);
      raf = requestAnimationFrame(loop);
    };

    resize();
    draw(0);

    const resizeObserver = new ResizeObserver(() => {
      resize();
      draw(performance.now() / 1000);
    });
    resizeObserver.observe(canvas);

    // Pick up the new ink colour when the theme changes.
    const stopWatchingTheme = watchTheme(() => {
      ink = getComputedStyle(canvas).getPropertyValue("--fg").trim() || ink;
      draw(performance.now() / 1000);
    });

    // Only spin while on screen; reduced motion keeps a still frame.
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !reduceMotion && !raf) raf = requestAnimationFrame(loop);
    });
    visibility.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      visibility.disconnect();
      stopWatchingTheme();
    };
  }, [reduceMotion]);

  return <canvas ref={canvasRef} className={className} role="img" aria-label="A spinning top, drawn in text characters" />;
}
