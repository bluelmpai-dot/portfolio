"use client";

import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { site } from "@/data/site";
import { chooseSound, playTick, soundOn, subscribeToSound } from "@/lib/sound";
import { chooseTheme, currentTheme, subscribeToTheme, type Theme } from "@/lib/theme";
import styles from "./Shell.module.css";

const SOCIALS = site.socials.flatMap((group) => group.links).filter((link) => link.label !== "OrangeColor");
const serverTheme = (): Theme => "light";
const serverSound = () => true;

/** Switches the click sounds on and off. Turning them on plays one, so you hear what you chose. */
function SoundSwitch() {
  const on = useSyncExternalStore(subscribeToSound, soundOn, serverSound);
  const toggle = () => {
    chooseSound(!on);
    if (!on) playTick();
  };

  return (
    <button type="button" data-sound-switch onClick={toggle} aria-pressed={on}>
      Sound {on ? "on" : "off"}
    </button>
  );
}

/**
 * While the footer is on screen, darkens the canvas behind the page to match it, so a phone's
 * over-scroll and see-through bottom bar show dark under the footer, not a white strip.
 */
function useCanvasMatchesFooter() {
  const footer = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = footer.current;
    if (!element) return;
    const root = document.documentElement;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) root.dataset.atFoot = "";
      else delete root.dataset.atFoot;
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      delete root.dataset.atFoot;
    };
  }, []);

  return footer;
}

/**
 * The small print at the end of every page, laid out like a studio's info sheet: a label in grey,
 * its items beside it. Holds the email, the socials, Privacy, and the theme and sound switches.
 */
export function FooterBar() {
  const theme = useSyncExternalStore(subscribeToTheme, currentTheme, serverTheme);
  const next: Theme = theme === "dark" ? "light" : "dark";
  const footer = useCanvasMatchesFooter();

  return (
    <footer ref={footer} className={`label ${styles.footer}`}>
      <div className={styles.footerGroup}>
        <p className={styles.footerLabel}>Contact</p>
        <ul>
          <li>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </li>
          <li>{site.location}</li>
        </ul>
      </div>
      <div className={styles.footerGroup}>
        <p className={styles.footerLabel}>Elsewhere</p>
        <ul>
          {SOCIALS.map((link) => (
            <li key={link.href}>
              <a href={link.href} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.footerGroup}>
        <p className={styles.footerLabel}>Settings</p>
        <ul>
          <li>
            <button type="button" onClick={() => chooseTheme(next)} aria-label={`Switch to ${next} mode`}>
              {next === "dark" ? "Dark mode" : "Light mode"}
            </button>
          </li>
          <li>
            <SoundSwitch />
          </li>
          <li>
            <Link href="/privacy">Privacy</Link>
          </li>
        </ul>
      </div>
      <p className={styles.footerCopy}>
        © {new Date().getFullYear()} {site.name}
      </p>
    </footer>
  );
}
