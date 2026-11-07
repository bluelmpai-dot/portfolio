// Where each print lies on the Playground desk: scattered (the default) or tidied into rows.
// Pure maths on the desk's size, so it can run again whenever the screen changes.

/** The desk's size, and `top`: where the clear space starts under the intro (px). */
export type DeskSize = { width: number; height: number; top: number };
/**
 * Where a print's box sits (its top-left at scale 1), its tilt, and its scale. The box keeps one
 * width on a given desk; size changes go through scale, so a move never re-lays out the print.
 */
export type Placement = { x: number; y: number; rotate: number; scale: number };

/** Below this desk width the prints go two by two. */
const PHONE_WIDTH = 700;
/** The gap kept from the desk's edges (px). */
const EDGE_PX = 16;
const GAP_PX = 18;
const MAX_TIDY_WIDTH_PX = 260;

/** Scatter spots as shares of the desk (the print's centre) and a tilt in degrees. */
const WIDE_SPOTS = [
  { x: 0.13, y: 0.5, rotate: -7 },
  { x: 0.35, y: 0.36, rotate: 4 },
  { x: 0.62, y: 0.42, rotate: -3 },
  { x: 0.86, y: 0.47, rotate: 8 },
  { x: 0.3, y: 0.72, rotate: 6 },
  { x: 0.57, y: 0.74, rotate: -6 },
];
const NARROW_SPOTS = [
  { x: 0.28, y: 0.34, rotate: -6 },
  { x: 0.72, y: 0.3, rotate: 5 },
  { x: 0.3, y: 0.56, rotate: 4 },
  { x: 0.7, y: 0.54, rotate: -7 },
  { x: 0.3, y: 0.78, rotate: -3 },
  { x: 0.7, y: 0.78, rotate: 6 },
];

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), Math.max(min, max));
const isNarrow = (desk: DeskSize) => desk.width < PHONE_WIDTH;

/** How wide a scattered print is on this desk. */
export function printWidth(desk: DeskSize) {
  return isNarrow(desk) ? Math.round(desk.width * 0.4) : Math.round(clamp(desk.width * 0.17, 150, 280));
}

/** Prints tossed across the desk, each kept fully on it. `ratios` are height / width. */
export function scatterLayout(ratios: number[], desk: DeskSize): Placement[] {
  const spots = isNarrow(desk) ? NARROW_SPOTS : WIDE_SPOTS;
  const width = printWidth(desk);
  return ratios.map((ratio, index) => {
    const spot = spots[index % spots.length];
    const height = width * ratio;
    return {
      x: Math.round(clamp(desk.width * spot.x - width / 2, EDGE_PX, desk.width - width - EDGE_PX)),
      y: Math.round(clamp(desk.height * spot.y - height / 2, desk.top, desk.height - height - EDGE_PX)),
      rotate: spot.rotate,
      scale: 1,
    };
  });
}

/** Prints squared up: one row on a wide desk, two columns on a narrow one. Returns the height they need. */
export function tidyLayout(ratios: number[], desk: DeskSize): { placements: Placement[]; height: number } {
  const columns = isNarrow(desk) ? 2 : ratios.length;
  const box = printWidth(desk);
  const width = Math.floor(Math.min(MAX_TIDY_WIDTH_PX, (desk.width - 2 * EDGE_PX - GAP_PX * (columns - 1)) / columns));
  const scale = width / box;
  const rowWidth = columns * width + GAP_PX * (columns - 1);
  const left = (desk.width - rowWidth) / 2;
  const placements: Placement[] = [];
  let rowTop = desk.top;
  for (let start = 0; start < ratios.length; start += columns) {
    const row = ratios.slice(start, start + columns);
    const rowHeight = Math.max(...row.map((ratio) => ratio * width));
    // A single row sits a little above the middle of the desk; stacked rows start under the intro.
    const top = columns === ratios.length ? Math.max(desk.top, desk.height * 0.45 - rowHeight / 2) : rowTop;
    row.forEach((ratio, column) => {
      // Scaling happens about the box's centre, so shift the box to put the scaled print in its slot.
      const shiftX = (box * (1 - scale)) / 2;
      const shiftY = (box * ratio * (1 - scale)) / 2;
      placements.push({
        x: Math.round(left + column * (width + GAP_PX) - shiftX),
        y: Math.round(top + (rowHeight - ratio * width) / 2 - shiftY),
        rotate: 0,
        scale,
      });
    });
    rowTop = top + rowHeight + GAP_PX;
  }
  return { placements, height: Math.round(rowTop + EDGE_PX) };
}
