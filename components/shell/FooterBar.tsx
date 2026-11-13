"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { site } from "@/data/site";
import { chooseTheme, currentTheme, subscribeToTheme, type Theme } from "@/lib/theme";
import styles from "./Shell.module.css";

const SOCIALS = site.socials.flatMap((group) => group.links).filter((link) => link.label !== "Tinto");
const serverTheme = (): Theme => "light";

/** The thin line of small print pinned to the foot of every page. */
export function FooterBar() {
  const theme = useSyncExternalStore(subscribeToTheme, currentTheme, serverTheme);
  const next: Theme = theme === "dark" ? "light" : "dark";

  return (
    <footer className={`label ${styles.bar}`} style={{ viewTransitionName: "site-bar" }}>
      <ul className={styles.barGroup}>
        <li>
          <span>© {new Date().getFullYear()}</span>
          <span className={styles.barName}>{` · ${site.name}`}</span>
        </li>
        <li>
          <Link href="/privacy">Privacy</Link>
        </li>
        <li>
          <button type="button" onClick={() => chooseTheme(next)} aria-label={`Switch to ${next} mode`}>
            {next}
          </button>
        </li>
      </ul>
      <ul className={`${styles.barGroup} ${styles.barSocials}`}>
        {SOCIALS.map((link) => (
          <li key={link.href}>
            <a href={link.href} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
