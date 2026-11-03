import type { WorkObject } from "@/data/projects";

// The work stream's objects, drawn in greys on a 100×100 grid. DitherObject turns the greys
// into 1-bit dot patterns like the hero avatar: black prints solid, mid greys as dots, white as
// paper. `look` is where the pointer is (-1 to 1 on each axis), for anything that follows it.

type Look = { x: number; y: number };
type Draw = (ctx: CanvasRenderingContext2D, look: Look) => void;

const INK = "#000";
const OUTLINE = 2.6;

function outline(ctx: CanvasRenderingContext2D, width = OUTLINE) {
  ctx.strokeStyle = INK;
  ctx.lineWidth = width;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.stroke();
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function circle(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
}

/** A soft ground shadow, light enough to dither into scattered dots. */
function shadow(ctx: CanvasRenderingContext2D, x: number, y: number, rx: number) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, rx * 0.13, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#c2c2c2";
  ctx.fill();
}

/** Offwego: a hard-shell suitcase with straps, corner guards and travel stickers. */
const suitcase: Draw = (ctx) => {
  shadow(ctx, 50, 91, 34);

  roundRect(ctx, 39, 12, 22, 14, 6);
  outline(ctx, 3.4);

  roundRect(ctx, 16, 22, 68, 62, 9);
  const body = ctx.createLinearGradient(16, 0, 84, 0);
  body.addColorStop(0, "#c9c9c9");
  body.addColorStop(0.35, "#f3f3f3");
  body.addColorStop(1, "#8d8d8d");
  ctx.fillStyle = body;
  ctx.fill();
  outline(ctx);

  for (const x of [31, 63]) {
    ctx.fillStyle = "#3d3d3d";
    ctx.fillRect(x, 22, 6, 62);
  }

  for (const [x, y] of [
    [16, 22],
    [74, 22],
    [16, 74],
    [74, 74],
  ]) {
    roundRect(ctx, x, y, 10, 10, 3);
    ctx.fillStyle = "#1c1c1c";
    ctx.fill();
  }

  // Stickers: a round one, a tilted luggage tag and a little star.
  circle(ctx, 50, 44, 9);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  outline(ctx, 1.8);
  circle(ctx, 50, 44, 4.5);
  ctx.fillStyle = "#9a9a9a";
  ctx.fill();

  ctx.save();
  ctx.translate(50, 66);
  ctx.rotate(-0.22);
  roundRect(ctx, -10, -5, 20, 10, 2);
  ctx.fillStyle = "#6a6a6a";
  ctx.fill();
  outline(ctx, 1.6);
  ctx.restore();

  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 5.5 : 2.4;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    ctx.lineTo(74 + Math.cos(a) * r, 56 + Math.sin(a) * r);
  }
  ctx.closePath();
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  outline(ctx, 1.4);

  for (const x of [26, 74]) {
    circle(ctx, x, 87, 3.4);
    ctx.fillStyle = INK;
    ctx.fill();
  }
};

/** Tinto: an artist's palette with paint blobs in four tones and a brush across it. */
const palette: Draw = (ctx) => {
  shadow(ctx, 48, 90, 34);

  ctx.save();
  ctx.translate(48, 54);
  ctx.rotate(-0.2);
  ctx.beginPath();
  ctx.ellipse(0, 0, 40, 30, 0, 0, Math.PI * 2);
  ctx.moveTo(-16 + 6.5, 10);
  ctx.arc(-16, 10, 6.5, 0, Math.PI * 2);
  const board = ctx.createRadialGradient(-14, -14, 4, 0, 0, 44);
  board.addColorStop(0, "#f7f7f7");
  board.addColorStop(1, "#a6a6a6");
  ctx.fillStyle = board;
  ctx.fill("evenodd");
  outline(ctx);

  // Paint blobs, from darkest to lightest, so they read as different colours once dithered.
  const blobs: [number, number, number, string][] = [
    [-22, -12, 7, "#141414"],
    [-5, -19, 6.5, "#4a4a4a"],
    [13, -16, 6.5, "#808080"],
    [26, -3, 6, "#b9b9b9"],
  ];
  for (const [x, y, r, fill] of blobs) {
    circle(ctx, x, y, r);
    ctx.fillStyle = fill;
    ctx.fill();
    outline(ctx, 1.6);
    circle(ctx, x - r * 0.35, y - r * 0.35, r * 0.25);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
  }
  ctx.restore();

  // The brush, lying diagonally across the board.
  ctx.beginPath();
  ctx.moveTo(56, 92);
  ctx.lineTo(84, 38);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6.5;
  ctx.lineCap = "round";
  ctx.stroke();
  ctx.strokeStyle = "#5c5c5c";
  ctx.lineWidth = 3.5;
  ctx.stroke();

  ctx.save();
  ctx.translate(86, 34);
  ctx.rotate(0.48);
  roundRect(ctx, -3.5, -5, 7, 9, 1);
  ctx.fillStyle = "#d4d4d4";
  ctx.fill();
  outline(ctx, 1.6);
  ctx.beginPath();
  ctx.moveTo(-3.5, -5);
  ctx.quadraticCurveTo(0, -20, 3.5, -5);
  ctx.closePath();
  ctx.fillStyle = INK;
  ctx.fill();
  ctx.restore();
};

/** Mya Thida: the owl, wise and round-eyed, perched on a branch. Its eyes follow the pointer. */
const owl: Draw = (ctx, look) => {
  ctx.beginPath();
  ctx.moveTo(8, 87);
  ctx.quadraticCurveTo(50, 82, 94, 88);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(78, 86);
  ctx.quadraticCurveTo(86, 76, 92, 74);
  ctx.lineWidth = 3;
  ctx.stroke();

  // Ear tufts.
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(50 + side * 14, 30);
    ctx.lineTo(50 + side * 26, 12);
    ctx.lineTo(50 + side * 28, 34);
    ctx.closePath();
    ctx.fillStyle = "#3a3a3a";
    ctx.fill();
    outline(ctx, 2);
  }

  ctx.beginPath();
  ctx.ellipse(50, 56, 28, 31, 0, 0, Math.PI * 2);
  const body = ctx.createRadialGradient(42, 40, 4, 50, 56, 36);
  body.addColorStop(0, "#bdbdbd");
  body.addColorStop(1, "#5a5a5a");
  ctx.fillStyle = body;
  ctx.fill();
  outline(ctx);

  // Wings.
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(50 + side * 22, 62, 8, 18, side * 0.25, 0, Math.PI * 2);
    ctx.fillStyle = "#2e2e2e";
    ctx.fill();
  }

  // Belly with little V feathers.
  ctx.beginPath();
  ctx.ellipse(50, 68, 15, 16, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#eaeaea";
  ctx.fill();
  ctx.strokeStyle = "#6e6e6e";
  ctx.lineWidth = 1.4;
  for (const [x, y] of [
    [44, 62],
    [56, 62],
    [50, 69],
    [44, 76],
    [56, 76],
  ]) {
    ctx.beginPath();
    ctx.moveTo(x - 3, y - 1.5);
    ctx.lineTo(x, y + 1.5);
    ctx.lineTo(x + 3, y - 1.5);
    ctx.stroke();
  }

  for (const x of [38, 62]) {
    circle(ctx, x, 44, 10.5);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    outline(ctx);
    circle(ctx, x + look.x * 4.2, 44 + look.y * 4.2, 4.8);
    ctx.fillStyle = INK;
    ctx.fill();
    circle(ctx, x + look.x * 4.2 - 1.6, 44 + look.y * 4.2 - 1.6, 1.3);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
  }

  ctx.beginPath();
  ctx.moveTo(46, 53);
  ctx.lineTo(54, 53);
  ctx.lineTo(50, 61);
  ctx.closePath();
  ctx.fillStyle = "#1a1a1a";
  ctx.fill();

  for (const x of [43, 57]) {
    ctx.beginPath();
    ctx.moveTo(x - 3, 86);
    ctx.lineTo(x - 3, 82);
    ctx.moveTo(x, 86);
    ctx.lineTo(x, 81);
    ctx.moveTo(x + 3, 86);
    ctx.lineTo(x + 3, 82);
    outline(ctx, 2);
  }
};

/** Elements of Burma: a Burmese parasol, its ribbed canopy edged with scallops. */
const parasol: Draw = (ctx) => {
  shadow(ctx, 50, 93, 22);

  ctx.beginPath();
  ctx.moveTo(50, 30);
  ctx.lineTo(50, 90);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.6;
  ctx.lineCap = "round";
  ctx.stroke();
  circle(ctx, 50, 91, 3);
  ctx.fillStyle = INK;
  ctx.fill();
  roundRect(ctx, 47.5, 74, 5, 9, 2);
  ctx.fillStyle = "#4a4a4a";
  ctx.fill();

  // Canopy: a dome down to a scalloped rim.
  const left = 8;
  const right = 92;
  const rim = 50;
  const scallops = 8;
  const step = (right - left) / scallops;
  ctx.beginPath();
  ctx.moveTo(left, rim);
  ctx.bezierCurveTo(left + 4, 14, right - 4, 14, right, rim);
  for (let i = scallops; i > 0; i--) {
    const x = left + i * step;
    ctx.quadraticCurveTo(x - step / 2, rim + 6, x - step, rim);
  }
  ctx.closePath();
  const canopy = ctx.createRadialGradient(38, 22, 3, 50, 36, 50);
  canopy.addColorStop(0, "#dedede");
  canopy.addColorStop(0.55, "#8c8c8c");
  canopy.addColorStop(1, "#4d4d4d");
  ctx.fillStyle = canopy;
  ctx.fill();
  outline(ctx);

  // Ribs from the crown to each scallop point.
  ctx.save();
  ctx.clip();
  ctx.strokeStyle = "#1e1e1e";
  ctx.lineWidth = 1.2;
  for (let i = 1; i < scallops; i++) {
    ctx.beginPath();
    ctx.moveTo(50, 20);
    ctx.lineTo(left + i * step, rim);
    ctx.stroke();
  }
  // A pale painted band near the rim.
  ctx.beginPath();
  ctx.moveTo(left + 4, rim - 6);
  ctx.bezierCurveTo(left + 12, 30, right - 12, 30, right - 4, rim - 6);
  ctx.strokeStyle = "#f2f2f2";
  ctx.lineWidth = 2.6;
  ctx.stroke();
  ctx.restore();

  // Crown finial.
  ctx.beginPath();
  ctx.moveTo(50, 8);
  ctx.lineTo(50, 20);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.stroke();
  circle(ctx, 50, 20, 3.6);
  ctx.fillStyle = INK;
  ctx.fill();
};

export const WORK_OBJECTS: Record<WorkObject, Draw> = { suitcase, palette, owl, parasol };
