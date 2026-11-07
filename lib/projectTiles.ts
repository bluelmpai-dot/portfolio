// The tiles that make up one project's block on the Projects page: two rows of three, each row a
// wide slot and two narrow ones (wide first on top, last below). Pure: built from the project data.

import type { AppScreen, Project, ProjectImage } from "@/data/projects";

export type Tile =
  | { kind: "image"; image: ProjectImage }
  | { kind: "phone"; screen: AppScreen }
  | { kind: "phones"; screens: AppScreen[] }
  | { kind: "title" }
  | { kind: "mark" };

/** Wider than this (width / height), an image suits a wide slot. */
const LANDSCAPE_RATIO = 1.15;
const PHONES_PER_GROUP = 3;

function projectImages(project: Project): ProjectImage[] {
  const showcase = (project.showcase ?? []).flatMap((slide) => (slide.kind === "image" ? [slide.image] : []));
  const all = [project.image, ...showcase, ...(project.gallery ?? [])].filter((image): image is ProjectImage => Boolean(image));
  return all.filter((image, index) => all.findIndex((other) => other.src === image.src) === index);
}

/**
 * Six tiles when there's enough to show (wide, title, narrow / narrow, narrow, wide), otherwise one
 * row of three (wide, title, narrow), padded with the project's mark.
 */
export function projectTiles(project: Project): Tile[] {
  const images = projectImages(project);
  const wide: Tile[] = images.filter((image) => image.width / image.height >= LANDSCAPE_RATIO).map((image) => ({ kind: "image", image }));
  const screens = [...(project.screens ?? [])];
  const narrowImages: Tile[] = images.filter((image) => image.width / image.height < LANDSCAPE_RATIO).map((image) => ({ kind: "image", image }));

  // A row of phones fills a wide slot when there aren't enough wide pictures.
  if (wide.length < 2 && screens.length >= PHONES_PER_GROUP + 1) {
    wide.push({ kind: "phones", screens: screens.splice(-PHONES_PER_GROUP) });
  }
  const narrow: Tile[] = [];
  const phones: Tile[] = screens.map((screen) => ({ kind: "phone", screen }));
  // Alternate artwork and phones so a block doesn't read as all one thing.
  while (narrowImages.length || phones.length) {
    const next = narrow.length % 2 === 0 ? narrowImages.shift() ?? phones.shift() : phones.shift() ?? narrowImages.shift();
    if (next) narrow.push(next);
  }
  // Wide pictures past the first two can stand in a narrow slot too.
  narrow.push(...wide.slice(2));

  const first = wide[0] ?? narrow.shift() ?? { kind: "mark" };
  if (wide.length >= 2 && narrow.length >= 3) {
    return [first, { kind: "title" }, narrow[0], narrow[1], narrow[2], wide[1]];
  }
  return [first, { kind: "title" }, narrow[0] ?? wide[1] ?? { kind: "mark" }];
}

/** WCAG relative luminance of a #rrggbb colour. */
function luminance(hex: string) {
  const channels = [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16) / 255);
  const [r, g, b] = channels.map((value) => (value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

/** Large text needs 3:1; below that the palette's own second colour gives way to ink or ivory. */
const LARGE_TEXT_CONTRAST = 3;
const INK = "#1d1d1f";
const IVORY = "#f5f5f7";

/** The colour for a project's name on its title tile: its palette's second colour when that reads, else ink or ivory. */
export function titleInk(palette: readonly [string, string]) {
  const [background, preferred] = palette;
  if (contrast(background, preferred) >= LARGE_TEXT_CONTRAST) return preferred;
  return contrast(background, INK) >= contrast(background, IVORY) ? INK : IVORY;
}

/** "Elements of Burma" → "EB": the initials of the capitalised words. */
export function monogram(title: string) {
  const words = title.split(" ").filter((word) => /^[A-Z0-9]/.test(word));
  return (words.length ? words : title.split(" ")).map((word) => word[0]).join("");
}
