import type Lenis from "lenis";

// The single smooth-scroll instance, shared so the pencil scrollbar can drive it.
// Null when smooth scrolling is off (reduced motion, or before it starts).
let instance: Lenis | null = null;

export function setSmoothScroll(lenis: Lenis | null) {
  instance = lenis;
}

/**
 * Scrolls the page to `top` (px), through Lenis when it is running. Lenis caches the page
 * height, so it re-measures first: right after a page change the cached height is the old
 * page's, which would stop a jump to the new page's footer short.
 */
export function scrollPageTo(top: number, { immediate = false }: { immediate?: boolean } = {}) {
  if (instance) {
    instance.resize();
    instance.scrollTo(top, { immediate });
    return;
  }
  window.scrollTo({ top, behavior: immediate ? "auto" : "smooth" });
}

/** Holds the page still while something covers it, like the full-screen menu. */
export function lockPageScroll(locked: boolean) {
  document.documentElement.style.overflow = locked ? "hidden" : "";
  if (locked) instance?.stop();
  else instance?.start();
}
