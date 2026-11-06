"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";

/** Share of the hero that must be on screen for the floating nav to step aside. */
const HERO_VISIBLE_RATIO = 0.35;
/** Pages set on the darker paper, which the bar matches. */
const SUNK_PAGES = new Set(["/about", "/playground"]);

/**
 * Wraps the nav and hides it while the full-screen hero (which has its own
 * navigation line) is mostly on screen. Pages without a hero always show the nav.
 */
export function NavReveal({ className, children }: { className: string; children: ReactNode }) {
  const pathname = usePathname();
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

  return (
    <header className={className} data-hidden={hidden} data-paper={SUNK_PAGES.has(pathname) ? "sunk" : undefined}>
      {children}
    </header>
  );
}
