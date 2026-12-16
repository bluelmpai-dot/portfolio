"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import logo from "@/app/icon.png";
import { PAGES, site } from "@/data/site";
import { chooseTheme, currentTheme, subscribeToTheme, type Theme } from "@/lib/theme";
import styles from "./Shell.module.css";

/** The page a path belongs to: a project page counts as Work; Privacy and 404 belong to none. */
function currentPage(pathname: string): string | null {
  if (pathname.startsWith("/work")) return "/work";
  return PAGES.find((page) => page.href === pathname)?.href ?? null;
}

const serverTheme = (): Theme => "light";

/** The highlight's glide from pill to pill: slow and smooth, settling without a bounce. */
const GLIDE = { type: "spring", duration: 1.1, bounce: 0 } as const;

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
 * The frame around every page. Along the top: the L logo, whether Lwin is taking work, and what he
 * does. At the foot: a frosted bar of numbered page pills (the page you're on opened to show its
 * name, any other opening under the pointer), and on the
 * right the light/dark switch and a "Get in touch" pill with his portrait.
 */
export function SiteNav() {
  const pathname = usePathname();
  const current = currentPage(pathname);
  const reduceMotion = useReducedMotion();

  return (
    <>
      <header className={`label ${styles.top}`} data-on-dark={pathname === "/contact" || undefined}>
        <Link href="/" className={styles.topName}>
          <Image src={logo} alt={`${site.name}, home`} width={84} height={84} loading="eager" className={styles.topLogo} />
        </Link>
        <p className={styles.topRole}>{site.title}</p>
      </header>

      <nav className={`label ${styles.pages}`} aria-label="Sections" style={{ viewTransitionName: "site-nav" }}>
        {PAGES.map((page, index) => (
          <Link
            key={page.href}
            href={page.href}
            className={styles.page}
            aria-current={current === page.href ? "page" : undefined}
            aria-label={page.label}
          >
            {current === page.href && (
              <motion.span
                layoutId="nav-current"
                className={styles.pageCurrent}
                transition={reduceMotion ? { duration: 0 } : GLIDE}
                aria-hidden="true"
              />
            )}
            <span className={styles.pageNumber} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <span className={styles.pageLabel} aria-hidden="true">
              {page.label}
            </span>
          </Link>
        ))}
      </nav>

      <div className={`label ${styles.corner}`} style={{ viewTransitionName: "site-talk" }}>
        <ModeSwitch />
        <Link href="/contact" className={styles.talk}>
          <Image src="/lwin-portrait.jpg" alt="" width={80} height={80} className={styles.talkFace} />
          <span className={styles.talkText}>Get in touch</span>
        </Link>
      </div>
    </>
  );
}
