"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import { lockPageScroll, pagePositionOf, scrollPageTo } from "@/lib/smoothScroll";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./Nav.module.css";

const LINKS = [
  { href: "/work", label: "Work", activePrefix: "/work" },
  { href: "/playground", label: "Playground", activePrefix: "/playground" },
  { href: "/about", label: "About", activePrefix: "/about" },
  { href: "/contact", label: "Contact", activePrefix: "/contact" },
];
/** The phone menu leads with Home: there the bar has only the name, and a menu should cover every page. */
const MENU_LINKS = [{ href: "/", label: "Home", activePrefix: "" }, ...LINKS];

/** Above this width the links sit in the bar; below it they live in the full-screen menu. */
const MENU_QUERY = "(max-width: 760px)";
/** The hover pill glides between links on a critically damped spring: quick, no overshoot. */
const PILL_SPRING = { type: "spring", bounce: 0, duration: 0.35 } as const;
/** The menu opens as a circle growing from the button, and its links follow one after another. */
const MENU_OPEN_SECONDS = 0.6;
const MENU_LINK_STAGGER_SECONDS = 0.06;
const MENU_EASE = [0.2, 0.8, 0.2, 1] as const;
const CIRCLE_ORIGIN = "calc(100% - 2.375rem) 2.125rem";

/** The links, huge and staggered across a full screen of dark paper. */
function MenuPanel({ activeIndex, onChoose }: { activeIndex: number; onChoose: (href: string) => void }) {
  const reduceMotion = useReducedMotion();
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    firstLink.current?.focus({ preventScroll: true });
  }, []);

  const closed = reduceMotion ? { opacity: 0 } : { clipPath: `circle(0% at ${CIRCLE_ORIGIN})` };
  const open = reduceMotion ? { opacity: 1 } : { clipPath: `circle(150% at ${CIRCLE_ORIGIN})` };

  return (
    <motion.div
      id="site-menu"
      className={styles.menu}
      initial={closed}
      animate={open}
      exit={closed}
      transition={{ duration: reduceMotion ? 0.15 : MENU_OPEN_SECONDS, ease: MENU_EASE }}
    >
      <ul className={styles.menuList}>
        {MENU_LINKS.map((link, index) => (
          <motion.li
            key={link.href}
            className={styles.menuItem}
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: reduceMotion ? 0 : 0.14 + index * MENU_LINK_STAGGER_SECONDS, ease: MENU_EASE }}
          >
            <Link
              ref={index === 0 ? firstLink : undefined}
              href={link.href}
              className={styles.menuLink}
              aria-current={index === activeIndex ? "page" : undefined}
              onClick={() => onChoose(link.href)}
            >
              {link.label.toLowerCase()}
            </Link>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}

/**
 * The top bar: the name on the left, the links on the right. A soft pill glides to the link under the
 * pointer and rests on the current page's link. On phones the links move into a full-screen menu
 * behind a round button.
 */
export function NavBar() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const activeIndex = LINKS.findIndex((link) => link.activePrefix && pathname.startsWith(link.activePrefix));
  const menuActiveIndex = pathname === "/" ? 0 : activeIndex >= 0 ? activeIndex + 1 : -1;
  const shown = hovered ?? (activeIndex >= 0 ? activeIndex : null);

  // Close on a page change, and if the screen grows past the menu's width.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const query = window.matchMedia(MENU_QUERY);
    const onChange = () => {
      if (!query.matches) setMenuOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  // While open: the page behind holds still and can't be reached, and Escape closes the menu.
  useEffect(() => {
    if (!menuOpen) return;
    const behind = document.querySelectorAll<HTMLElement>("main, footer");
    behind.forEach((element) => {
      element.inert = true;
    });
    lockPageScroll(true);
    const button = buttonRef.current;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      behind.forEach((element) => {
        element.inert = false;
      });
      lockPageScroll(false);
      document.removeEventListener("keydown", onKeyDown);
      button?.focus({ preventScroll: true });
    };
  }, [menuOpen]);

  // The page is still locked when a link is chosen, so a section on this page is scrolled to here.
  const chooseMenuLink = (href: string) => {
    lockPageScroll(false);
    setMenuOpen(false);
    const [path, hash] = href.split("#");
    const target = hash && path === pathname ? document.getElementById(hash) : null;
    if (target) scrollPageTo(pagePositionOf(target));
  };

  return (
    <nav className={styles.bar} aria-label="Primary">
      <Link href="/" className={styles.name} data-surface="light" aria-label={`${site.name}, home`}>
        {site.name}
      </Link>

      <ul className={styles.links}>
        {LINKS.map((link, index) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className={styles.link}
              data-surface="light"
              aria-current={index === activeIndex ? "page" : undefined}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setHovered(index);
              }}
              onPointerLeave={() => setHovered(null)}
              onFocus={(event) => {
                if (event.currentTarget.matches(":focus-visible")) setHovered(index);
              }}
              onBlur={() => setHovered(null)}
            >
              <AnimatePresence>
                {shown === index && (
                  <motion.span
                    layoutId="nav-pill"
                    className={styles.pill}
                    aria-hidden="true"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={reduceMotion ? { duration: 0 } : PILL_SPRING}
                  />
                )}
              </AnimatePresence>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      <ThemeToggle className={styles.theme} data-surface="light" />

      <button
        ref={buttonRef}
        type="button"
        className={styles.menuButton}
        data-surface="light"
        data-open={menuOpen}
        aria-expanded={menuOpen}
        aria-controls="site-menu"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span className={styles.menuLines} aria-hidden="true" />
      </button>

      <AnimatePresence>
        {menuOpen && <MenuPanel activeIndex={menuActiveIndex} onChoose={chooseMenuLink} />}
      </AnimatePresence>
    </nav>
  );
}
