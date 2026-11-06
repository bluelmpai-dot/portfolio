"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { surfaceToneBehind } from "@/lib/surfaceTone";
import { subscribeToTheme } from "@/lib/theme";

/** Share of the hero that must be on screen for the desktop bar to step aside. */
const HERO_VISIBLE_RATIO = 0.35;
/** Things also change without scrolling: images load, the avatar draws, sections settle. */
const RECHECK_MS = 400;

/**
 * Wraps the nav and marks it hidden while the full-screen hero (which has its own navigation
 * line) is mostly on screen. Only the desktop bar acts on it: phones keep their menu button.
 * It also keeps every [data-surface] element told what's behind it, so its text stays readable.
 */
export function NavReveal({ className, children }: { className: string; children: ReactNode }) {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) {
      setHidden(false);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setHidden(entry.intersectionRatio >= HERO_VISIBLE_RATIO),
      { threshold: [0, HERO_VISIBLE_RATIO, 1] },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const update = () => {
      header.querySelectorAll<HTMLElement>("[data-surface]").forEach((element) => {
        if (element.offsetParent) element.dataset.surface = surfaceToneBehind(element, header);
      });
    };

    let frame = 0;
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };

    update();
    const recheck = window.setInterval(() => {
      if (!document.hidden) update();
    }, RECHECK_MS);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const stopWatchingTheme = subscribeToTheme(update);
    return () => {
      stopWatchingTheme();
      cancelAnimationFrame(frame);
      window.clearInterval(recheck);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  return (
    <header ref={headerRef} className={className} data-hidden={hidden}>
      {children}
    </header>
  );
}
