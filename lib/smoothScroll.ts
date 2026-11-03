import type Lenis from "lenis";

// The single smooth-scroll instance, shared so the pencil scrollbar can drive it.
// Null when smooth scrolling is off (reduced motion, or before it starts).
let instance: Lenis | null = null;

export function setSmoothScroll(lenis: Lenis | null) {
  instance = lenis;
}

/** Scrolls the page to `top` (px), through Lenis when it is running. */
export function scrollPageTo(top: number, { immediate = false }: { immediate?: boolean } = {}) {
  if (instance) {
    instance.scrollTo(top, { immediate });
    return;
  }
  window.scrollTo({ top, behavior: immediate ? "auto" : "smooth" });
}
