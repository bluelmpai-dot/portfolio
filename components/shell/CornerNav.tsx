"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import styles from "./Shell.module.css";

const LINKS = [
  { href: "/work", label: "Works" },
  { href: "/playground", label: "Playground" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Let's talk" },
];
/** Home lists the works, so Works is the current page there too. */
const isCurrent = (href: string, pathname: string) => pathname.startsWith(href) || (href === "/work" && pathname === "/");
/** Quick and without overshoot: the panel grows out of its corner. */
const PANEL_SPRING = { type: "spring", bounce: 0, duration: 0.35 } as const;

/**
 * The whole site's navigation, tucked in the bottom-right corner: a small "Menu" pill that opens into
 * a black panel of numbered links. The current page is set in italic serif beside a yellow dot. Opens
 * on hover with a mouse, on a tap or Enter otherwise.
 */
export function CornerNav() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <nav
      className={styles.corner}
      style={{ viewTransitionName: "site-menu" }}
      aria-label="Primary"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setOpen(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setOpen(false);
      }}
    >
      <AnimatePresence>
        {open && (
          <motion.ul
            id="corner-menu"
            className={styles.panel}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.6 }}
            transition={PANEL_SPRING}
          >
            {LINKS.map((link, index) => (
              <li key={link.href}>
                <Link href={link.href} aria-current={isCurrent(link.href, pathname) ? "page" : undefined} onClick={() => setOpen(false)}>
                  <span className={styles.panelNumber} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {link.label}
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
      <button
        type="button"
        className={styles.toggle}
        data-open={open}
        aria-expanded={open}
        aria-controls="corner-menu"
        onClick={() => setOpen((value) => !value)}
      >
        <span className={styles.toggleDot} aria-hidden="true" />
        {open ? "Close" : "Menu"}
      </button>
    </nav>
  );
}
