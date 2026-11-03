"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import type { WorkObject } from "@/data/projects";
import { dither, parseHexColour, type Rgb } from "@/lib/dither";
import { watchTheme } from "@/lib/theme";
import { WORK_OBJECTS } from "./workObjects";

/** Dither grid size: coarse enough that the dots read as big as the hero avatar's. */
const GRID = 120;
/** Drawings are made on a 100-unit square. */
const UNITS = 100;
/** Fallbacks for the page's ink (--fg) and paper (--bg), used if the variables can't be read. */
const INK: Rgb = [29, 29, 31];
const PAPER: Rgb = [233, 230, 220];
const SOLID_INK = 0.16;
/** How far the light follows the pointer each frame (0–1): lower glides more. */
const FOLLOW = 0.12;
/** Stop animating once the light is this close to where the pointer is. */
const SETTLED = 0.002;

/**
 * One of the work objects as a 1-bit dithered illustration, like the hero avatar: drawn in
 * greys, lit from the pointer's side, then printed as ink dots on paper. Outside the drawing
 * stays transparent, so objects can overlap in the stream.
 */
export function DitherObject({ object, className }: { object: WorkObject; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const out = canvas?.getContext("2d");
    if (!canvas || !out) return;
    const work = document.createElement("canvas");
    const ctx = work.getContext("2d", { willReadFrequently: true });
    // The drawing on its own canvas, so it can mask the light as one image: masking with the
    // drawing's separate shapes would erase everything outside each shape in turn.
    const shape = document.createElement("canvas");
    const shapeCtx = shape.getContext("2d");
    if (!ctx || !shapeCtx) return;

    canvas.width = canvas.height = work.width = work.height = shape.width = shape.height = GRID;
    const draw = WORK_OBJECTS[object];
    const look = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    let frame = 0;
    let visible = false;
    // The page's own ink and paper, so the dots flip to light-on-dark in the dark theme.
    let ink = INK;
    let paper = PAPER;
    const readColours = () => {
      const style = getComputedStyle(canvas);
      ink = parseHexColour(style.getPropertyValue("--fg"), INK);
      paper = parseHexColour(style.getPropertyValue("--bg"), PAPER);
    };

    const drawShape = () => {
      shapeCtx.clearRect(0, 0, GRID, GRID);
      shapeCtx.save();
      shapeCtx.scale(GRID / UNITS, GRID / UNITS);
      draw(shapeCtx, look);
      shapeCtx.restore();
    };

    const render = () => {
      // The object, then light from the pointer's side, kept to the object's silhouette.
      drawShape();
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, GRID, GRID);
      ctx.drawImage(shape, 0, 0);
      ctx.globalCompositeOperation = "multiply";
      const light = ctx.createRadialGradient(
        GRID * (0.5 + look.x * 0.35),
        GRID * (0.35 + look.y * 0.35),
        GRID * 0.05,
        GRID / 2,
        GRID / 2,
        GRID * 0.8,
      );
      light.addColorStop(0, "#ffffff");
      light.addColorStop(0.5, "#cfcfcf");
      light.addColorStop(1, "#5e5e5e");
      ctx.fillStyle = light;
      ctx.fillRect(0, 0, GRID, GRID);
      ctx.globalCompositeOperation = "destination-in";
      ctx.drawImage(shape, 0, 0);

      const image = out.createImageData(GRID, GRID);
      dither(ctx.getImageData(0, 0, GRID, GRID).data, image.data, GRID, {
        ink,
        paper,
        solidInk: SOLID_INK,
        keepTransparent: true,
      });
      out.putImageData(image, 0, 0);
    };

    // Ease the light toward the pointer, and stop once it has caught up.
    const loop = () => {
      frame = 0;
      look.x += (target.x - look.x) * FOLLOW;
      look.y += (target.y - look.y) * FOLLOW;
      render();
      if (visible && Math.abs(target.x - look.x) + Math.abs(target.y - look.y) > SETTLED) {
        frame = requestAnimationFrame(loop);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const halfW = Math.max(window.innerWidth / 2, 1);
      const halfH = Math.max(window.innerHeight / 2, 1);
      target.x = Math.max(-1, Math.min(1, (event.clientX - (rect.left + rect.width / 2)) / halfW));
      target.y = Math.max(-1, Math.min(1, (event.clientY - (rect.top + rect.height / 2)) / halfH));
      if (visible && !frame) frame = requestAnimationFrame(loop);
    };

    readColours();
    render();
    const stopWatchingTheme = watchTheme(() => {
      readColours();
      render();
    });

    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame && !reduceMotion) frame = requestAnimationFrame(loop);
    });
    visibility.observe(canvas);
    if (!reduceMotion) window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      stopWatchingTheme();
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [object, reduceMotion]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
