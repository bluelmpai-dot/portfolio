"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { site } from "@/data/site";
import { chooseTheme, currentTheme, subscribeToTheme, type Theme } from "@/lib/theme";
import styles from "./Shell.module.css";

/** The sections of the one-page site, in the order they come down the page. */
const SECTIONS = [
  { id: "intro", label: "Intro" },
  { id: "work", label: "Work" },
  { id: "play", label: "Play" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

/** A section counts as the one you're in once it crosses the middle of the screen. */
const MIDDLE_BAND = "-45% 0px -45% 0px";

const serverTheme = (): Theme => "light";

/**
 * Which section is in the middle of the screen. On a project page, that's Work; on any other
 * page (Privacy, 404) none is.
 */
function useCurrentSection(pathname: string) {
  const [inView, setInView] = useState("intro");

  useEffect(() => {
    if (pathname !== "/") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setInView(entry.target.id);
      },
      { rootMargin: MIDDLE_BAND },
    );
    SECTIONS.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [pathname]);

  if (pathname === "/") return inView;
  return pathname.startsWith("/work/") ? "work" : null;
}

/**
 * Light and dark in one round button: a circle half filled. In light mode the dark half is on the
 * left; switching turns the circle over, so the filled half shows which way you've gone.
 */
function ModeSwitch() {
  const theme = useSyncExternalStore(subscribeToTheme, currentTheme, serverTheme);
  const next: Theme = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      className={styles.mode}
      data-theme-now={theme}
      onClick={() => chooseTheme(next)}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
    >
      <svg viewBox="0 0 24 24" className={styles.modeIcon} aria-hidden="true">
        <circle cx="12" cy="12" r="8.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 3.75a8.25 8.25 0 0 0 0 16.5Z" fill="currentColor" />
      </svg>
    </button>
  );
}

/**
 * The frame around every page. Along the top: the name, whether Lwin is taking work, and what he
 * does. At the foot: a frosted bar of numbered section pills that jump down the one-page site (the
 * section you're in opened to show its name, any other opening under the pointer), and on the
 * right the light/dark switch and a "Get in touch" pill with his portrait.
 */
export function SiteNav() {
  const pathname = usePathname();
  const current = useCurrentSection(pathname);

  return (
    <>
      <header className={`label ${styles.top}`}>
        <Link href="/" className={styles.topName}>
          {site.name}
        </Link>
        <p className={styles.topRole}>{site.title}</p>
      </header>

      <nav className={`label ${styles.pages}`} aria-label="Sections" style={{ viewTransitionName: "site-nav" }}>
        {SECTIONS.map((section, index) => (
          <Link
            key={section.id}
            href={`/#${section.id}`}
            className={styles.page}
            aria-current={current === section.id ? "location" : undefined}
            aria-label={section.label}
          >
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <span className={styles.pageLabel} aria-hidden="true">
              {section.label}
            </span>
          </Link>
        ))}
      </nav>

      <div className={`label ${styles.corner}`} style={{ viewTransitionName: "site-talk" }}>
        <ModeSwitch />
        <Link href="/#contact" className={styles.talk}>
          <Image src="/lwin-portrait.jpg" alt="" width={80} height={80} className={styles.talkFace} />
          <span className={styles.talkText}>Get in touch</span>
        </Link>
      </div>
    </>
  );
}
