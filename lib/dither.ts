// 1-bit ordered dithering shared by the hero avatar and the work objects: every pixel prints as
// ink or paper, with an 8×8 Bayer matrix turning greys into patterns of dots.

export type Rgb = [number, number, number];

/** A "#rrggbb" colour (as read from a CSS variable) as RGB, or `fallback` if it isn't one. */
export function parseHexColour(value: string, fallback: Rgb): Rgb {
  const hex = value.trim().match(/^#([0-9a-f]{6})$/i);
  if (!hex) return fallback;
  const n = parseInt(hex[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export const BAYER_8 = [
  0, 48, 12, 60, 3, 51, 15, 63, 32, 16, 44, 28, 35, 19, 47, 31, 8, 56, 4, 52, 11, 59, 7, 55, 40, 24, 36, 20, 43, 27,
  39, 23, 2, 50, 14, 62, 1, 49, 13, 61, 34, 18, 46, 30, 33, 17, 45, 29, 10, 58, 6, 54, 9, 57, 5, 53, 42, 26, 38, 22,
  41, 25, 37, 21,
].map((v) => (v + 0.5) / 64);

type DitherOptions = {
  ink: Rgb;
  paper: Rgb;
  /** Tones darker than this print as solid ink, so outlines and dark fills stay bold. */
  solidInk: number;
  /** Leave fully transparent pixels transparent instead of printing them as paper. */
  keepTransparent?: boolean;
};

/** Dithers `src` (RGBA, `width` pixels wide) into `dst`, which must be the same size. */
export function dither(src: Uint8ClampedArray, dst: Uint8ClampedArray, width: number, options: DitherOptions) {
  const { ink, paper, solidInk, keepTransparent = false } = options;
  const height = src.length / 4 / width;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const alpha = src[i + 3] / 255;
      if (alpha === 0 && keepTransparent) {
        dst[i + 3] = 0;
        continue;
      }
      const tone = (0.299 * src[i] + 0.587 * src[i + 1] + 0.114 * src[i + 2]) / 255;
      const lum = alpha === 0 ? 1 : 1 - alpha + alpha * tone;
      const colour = lum < solidInk || lum < BAYER_8[(y % 8) * 8 + (x % 8)] ? ink : paper;
      dst[i] = colour[0];
      dst[i + 1] = colour[1];
      dst[i + 2] = colour[2];
      dst[i + 3] = 255;
    }
  }
}
