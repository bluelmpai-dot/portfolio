"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { isHorizontalPage, nudgePageBy, pagePositionOf, pageScrollLimit, scrollPageTo, setSmoothScroll } from "@/lib/smoothScroll";

/** A quick, smooth response for mouse wheels and trackpads. */
const LERP = 0.16;
const WHEEL_MULTIPLIER = 1.25;
/** What one arrow-key press moves a sideways page (px). */
const ARROW_STEP_PX = 160;
/** What Space or Page Down moves a sideways page, as a share of the screen. */
const PAGE_STEP_SHARE = 0.9;
/** On a fresh visit to a section, when to check the landing again once images have loaded (ms). */
const SETTLE_MS = 600;
/** Phones and tablets: a finger, no mouse. Their own momentum scrolling is already smooth. */
const TOUCH_ONLY = "(hover: none) and (pointer: coarse)";

/** Page position (px) of the element a hash like "#about" points to, or null if it isn't here. */
function anchorPosition(hash: string): number | null {
  const id = decodeURIComponent(hash.replace(/^#/, ""));
  const target = id ? document.getElementById(id) : null;
  return target ? pagePositionOf(target) : null;
}

/** Drops "#section" from the address so a refresh never lands mid-page. */
function clearHash() {
  if (window.location.hash) {
    window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
  }
}

/** How far a key moves a sideways page: a distance, or an end to jump to. Null for other keys. */
function sidewaysKeyMove(event: KeyboardEvent): { by: number } | { to: number } | null {
  const page = window.innerWidth * PAGE_STEP_SHARE;
  switch (event.key) {
    case "ArrowRight":
    case "ArrowDown":
      return { by: ARROW_STEP_PX };
    case "ArrowLeft":
    case "ArrowUp":
      return { by: -ARROW_STEP_PX };
    case "PageDown":
      return { by: page };
    case "PageUp":
      return { by: -page };
    case " ":
      return { by: event.shiftKey ? -page : page };
    case "Home":
      return { to: 0 };
    case "End":
      return { to: pageScrollLimit() };
    default:
      return null;
  }
}

/**
 * Smooth wheel and trackpad scrolling via Lenis (phones and tablets keep the browser's own scrolling;
 * reduced motion turns it off), plus predictable positions:
 * - a refresh starts at the top, an address naming a section (an old page redirecting) at that section;
 * - in-page links ("#work", "/#work" on the home page) glide there without changing the address;
 * - moving to another page starts at its top, or at its section when the link names one.
 * On a sideways page both wheel axes move it across. Reduced motion keeps that, without the glide,
 * since a mouse wheel could not move the page otherwise.
 */
export function SmoothScroll() {
  const reduceMotion = useReducedMotion();
  const pathname = usePathname();
  const firstLoad = useRef(true);

  useEffect(() => {
    const horizontal = isHorizontalPage();
    // Lenis only smooths wheels and trackpads; on a touch screen it would just run a frame loop
    // beside the browser's own scrolling, so phones are left entirely to the browser.
    const touchOnly = window.matchMedia(TOUCH_ONLY).matches;
    if ((reduceMotion || touchOnly) && !horizontal) return;
    const lenis = new Lenis({
      lerp: reduceMotion ? 1 : LERP,
      wheelMultiplier: WHEEL_MULTIPLIER,
      orientation: horizontal ? "horizontal" : "vertical",
      gestureOrientation: horizontal ? "both" : "vertical",
      autoRaf: true,
    });
    setSmoothScroll(lenis);
    return () => {
      setSmoothScroll(null);
      lenis.destroy();
    };
  }, [reduceMotion, pathname]);

  // The browser's own scroll restoring fights the smooth scroller, so the site decides instead.
  useEffect(() => {
    window.history.scrollRestoration = "manual";
  }, []);

  // On every page change: start at the top, or at the named section, whether that came from a link
  // or from an old page address that now redirects to its section ("/contact" → "/#contact").
  useEffect(() => {
    const hash = window.location.hash;
    const first = firstLoad.current;
    firstLoad.current = false;
    if (!hash) {
      scrollPageTo(0, { immediate: true });
      return;
    }
    // Wait a frame so the new page's sections exist before measuring; on a fresh visit, check again
    // once images have had a moment to set the page's height.
    const land = () => scrollPageTo(anchorPosition(hash) ?? 0, { immediate: true });
    const frame = requestAnimationFrame(() => {
      land();
      clearHash();
    });
    const settle = first ? window.setTimeout(land, SETTLE_MS) : 0;
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(settle);
    };
  }, [pathname]);

  // In-page links glide to their section and leave the address alone.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement) || link.target === "_blank") return;
      const url = new URL(link.href, window.location.href);
      if (!url.hash || url.origin !== window.location.origin || url.pathname !== window.location.pathname) return;
      const position = anchorPosition(url.hash);
      if (position === null) return;
      event.preventDefault();
      scrollPageTo(position);
    };
    // Capture phase, so this runs before Next's Link handles the click.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  // The usual scrolling keys all move a sideways page across, unless they're doing another job.
  useEffect(() => {
    if (!isHorizontalPage()) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as Element | null;
      if (target?.closest?.("input, textarea, select, [contenteditable]")) return;
      if (event.key === " " && target?.closest?.("a, button")) return;
      const move = sidewaysKeyMove(event);
      if (!move) return;
      event.preventDefault();
      if ("by" in move) nudgePageBy(move.by);
      else scrollPageTo(move.to);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pathname]);

  return null;
}
