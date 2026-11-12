// Works out whether the surface behind a transparent element is light or dark, so its text can
// switch to whichever colour reads. Looks at solid backgrounds, images and canvases.

export type SurfaceTone = "light" | "dark";

/** Where the dark quiet colour starts to out-contrast the light one. Sage and ink land below it, so they take light text. */
const LIGHT_SURFACE_LUMINANCE = 0.18;
/** Anything more see-through than this doesn't decide the tone: what's behind it does. */
const MIN_OPAQUE_ALPHA = 0.5;
/** Images are read from a tiny copy: enough to know the tone of an area. */
const THUMBNAIL_SIZE = 48;
/** Canvases can change, so their copy is only reused this long. */
const CANVAS_THUMBNAIL_MS = 250;
/** Each element is checked at its left edge, centre and right edge. */
const SAMPLE_POINTS = [0, 0.5, 1];
const PAGE_LUMINANCE_FALLBACK = 1;

const imageThumbnails = new Map<string, Uint8ClampedArray>();
const canvasThumbnails = new WeakMap<HTMLCanvasElement, { data: Uint8ClampedArray; takenAt: number }>();

function relativeLuminance(red: number, green: number, blue: number) {
  const [r, g, b] = [red, green, blue].map((channel) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** A solid background's luminance, or null when it's see-through. */
function backgroundLuminance(element: Element) {
  const match = getComputedStyle(element).backgroundColor.match(/[\d.]+/g);
  if (!match || match.length < 3) return null;
  const [red, green, blue, alpha = 1] = match.map(Number);
  return alpha < MIN_OPAQUE_ALPHA ? null : relativeLuminance(red, green, blue);
}

function readThumbnail(source: CanvasImageSource) {
  const canvas = document.createElement("canvas");
  canvas.width = THUMBNAIL_SIZE;
  canvas.height = THUMBNAIL_SIZE;
  const context = canvas.getContext("2d");
  if (!context) return null;
  // High quality averages the pixels; the default would land on stray ones in a big image.
  context.imageSmoothingQuality = "high";
  try {
    context.drawImage(source, 0, 0, THUMBNAIL_SIZE, THUMBNAIL_SIZE);
    return context.getImageData(0, 0, THUMBNAIL_SIZE, THUMBNAIL_SIZE).data;
  } catch {
    // Another site's image can't be read. The tone then comes from whatever sits behind it.
    return null;
  }
}

function thumbnailOf(element: HTMLImageElement | HTMLCanvasElement) {
  if (element instanceof HTMLCanvasElement) {
    const now = performance.now();
    const recent = canvasThumbnails.get(element);
    if (recent && now - recent.takenAt < CANVAS_THUMBNAIL_MS) return recent.data;
    const data = readThumbnail(element);
    if (data) canvasThumbnails.set(element, { data, takenAt: now });
    return data;
  }
  if (!element.complete || !element.naturalWidth) return null;
  const cached = imageThumbnails.get(element.currentSrc);
  if (cached) return cached;
  const thumbnail = readThumbnail(element);
  if (thumbnail) imageThumbnails.set(element.currentSrc, thumbnail);
  return thumbnail;
}

/** The luminance of an image or canvas at a screen point, or null where it's see-through. */
function mediaLuminance(element: HTMLImageElement | HTMLCanvasElement, x: number, y: number) {
  const pixels = thumbnailOf(element);
  const rect = element.getBoundingClientRect();
  if (!pixels || !rect.width || !rect.height) return null;
  const column = Math.min(THUMBNAIL_SIZE - 1, Math.max(0, Math.floor(((x - rect.left) / rect.width) * THUMBNAIL_SIZE)));
  const row = Math.min(THUMBNAIL_SIZE - 1, Math.max(0, Math.floor(((y - rect.top) / rect.height) * THUMBNAIL_SIZE)));
  const offset = (row * THUMBNAIL_SIZE + column) * 4;
  if (pixels[offset + 3] / 255 < MIN_OPAQUE_ALPHA) return null;
  return relativeLuminance(pixels[offset], pixels[offset + 1], pixels[offset + 2]);
}

function luminanceAt(x: number, y: number, ignored: Element) {
  for (const element of document.elementsFromPoint(x, y)) {
    if (ignored.contains(element)) continue;
    // Inside a marked zone the zone's own background answers, whatever pictures sit on it: a bar
    // over a busy section then keeps one steady tone instead of flickering with each image.
    const zone = element.closest("[data-surface-zone]");
    const zoneLuminance = zone ? backgroundLuminance(zone) : null;
    if (zoneLuminance !== null) return zoneLuminance;
    const isMedia = element instanceof HTMLImageElement || element instanceof HTMLCanvasElement;
    const luminance = (isMedia ? mediaLuminance(element, x, y) : null) ?? backgroundLuminance(element);
    if (luminance !== null) return luminance;
  }
  return PAGE_LUMINANCE_FALLBACK;
}

/**
 * The tone of the surface behind `element`, looking past everything inside `ignored`. The height
 * comes from the element's place in `ignored`, so a bar that's slid away for now still gets an answer.
 */
export function surfaceToneBehind(element: HTMLElement, ignored: HTMLElement): SurfaceTone {
  const rect = element.getBoundingClientRect();
  const y = element.offsetTop + element.offsetHeight / 2;
  const lastX = window.innerWidth - 1;
  const samples = SAMPLE_POINTS.map((point) =>
    luminanceAt(Math.min(lastX, Math.max(0, rect.left + rect.width * point)), y, ignored),
  );
  const average = samples.reduce((sum, luminance) => sum + luminance, 0) / samples.length;
  return average >= LIGHT_SURFACE_LUMINANCE ? "light" : "dark";
}
