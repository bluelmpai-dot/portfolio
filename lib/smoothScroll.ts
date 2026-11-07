import type Lenis from "lenis";

// The single smooth-scroll instance, shared so the scroll handle can drive it.
// Null when smooth scrolling is off (reduced motion, or before it starts).
let instance: Lenis | null = null;

export function setSmoothScroll(lenis: Lenis | null) {
  instance = lenis;
}

/** A page opts into sideways scrolling with this attribute; globals.css lays it out from there. */
export function isHorizontalPage() {
  return document.querySelector('[data-scroll-axis="x"]') !== null;
}

/** How far the page has scrolled along its own axis (px). */
export function pageScrollPosition() {
  return isHorizontalPage() ? window.scrollX : window.scrollY;
}

/** The furthest the page can scroll along its own axis (px). */
export function pageScrollLimit() {
  const root = document.documentElement;
  return isHorizontalPage() ? root.scrollWidth - window.innerWidth : root.scrollHeight - window.innerHeight;
}

/** Where an element starts along the page's axis (px), ready to hand to scrollPageTo. */
export function pagePositionOf(element: Element) {
  const rect = element.getBoundingClientRect();
  return isHorizontalPage() ? rect.left + window.scrollX : rect.top + window.scrollY;
}

/**
 * Scrolls the page to `position` (px along its axis), through Lenis when it is running. Lenis
 * caches the page size, so it re-measures first: right after a page change the cached size is
 * the old page's, which would stop a jump to the new page's footer short.
 */
export function scrollPageTo(position: number, { immediate = false }: { immediate?: boolean } = {}) {
  if (instance) {
    instance.resize();
    instance.scrollTo(position, { immediate });
    return;
  }
  const axis = isHorizontalPage() ? "left" : "top";
  window.scrollTo({ [axis]: position, behavior: immediate ? "auto" : "smooth" });
}

/** Moves the page by `distance` from wherever it's already heading, so repeated presses add up. */
export function nudgePageBy(distance: number) {
  const from = instance?.targetScroll ?? pageScrollPosition();
  scrollPageTo(Math.min(Math.max(from + distance, 0), pageScrollLimit()));
}

/** Holds the page still while something covers it, like the full-screen menu. */
export function lockPageScroll(locked: boolean) {
  document.documentElement.style.overflow = locked ? "hidden" : "";
  if (locked) instance?.stop();
  else instance?.start();
}
