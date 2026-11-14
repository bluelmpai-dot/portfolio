"use client";

import { useEffect } from "react";

/** The big headlines and anything marked to come in; see "Text coming in" in globals.css. */
const TARGETS = ".mega:not([data-no-reveal]), [data-reveal]";
/** How far into the screen a headline must be before it comes in. */
const ENTER_MARGIN = "0px 0px -8% 0px";

/**
 * Marks each headline with `data-in` the first time it scrolls into view, which starts its
 * animation in CSS. Watches for new pages and new headlines, since the site never reloads.
 */
export function TextReveal() {
  useEffect(() => {
    // Tells the failsafe in TEXT_MOTION_INIT_SCRIPT that headlines will be revealed.
    document.documentElement.dataset.textReady = "true";
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.in = "true";
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: ENTER_MARGIN },
    );

    // Kept here, not on the elements, so a fresh run of this effect watches everything again.
    const watched = new WeakSet<Element>();
    const watchNew = () => {
      document.querySelectorAll<HTMLElement>(TARGETS).forEach((element) => {
        if (element.dataset.in || watched.has(element)) return;
        watched.add(element);
        observer.observe(element);
      });
    };

    let frame = 0;
    const mutations = new MutationObserver(() => {
      if (!frame) frame = requestAnimationFrame(() => {
        frame = 0;
        watchNew();
      });
    });
    watchNew();
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(frame);
      mutations.disconnect();
      observer.disconnect();
    };
  }, []);

  return null;
}
