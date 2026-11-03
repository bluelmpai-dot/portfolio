"use client";

import { T } from "@/lib/i18n";
import { applyLocale, useLocale } from "@/lib/locale";
import styles from "./ThemeToggle.module.css";

/**
 * Switches between English and Burmese; the button names the language it switches to.
 * Pass a className to restyle it (the hero shows it as a plain text link).
 */
export function LanguageToggle({ className }: { className?: string }) {
  const locale = useLocale();
  const next = locale === "en" ? "my" : "en";

  return (
    <button
      type="button"
      className={className ?? `${styles.toggle} ${styles.lang}`}
      onClick={() => applyLocale(next)}
      aria-label={next === "my" ? "ဘာသာစကား: မြန်မာ" : "Language: English"}
    >
      <T en="မြန်မာ" my="EN" />
    </button>
  );
}
