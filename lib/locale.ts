"use client";

import { useEffect, useState } from "react";
import type { Locale } from "./i18n";

export const LANG_STORAGE_KEY = "lang";

export function currentLocale(): Locale {
  return document.documentElement.dataset.lang === "my" ? "my" : "en";
}

export function applyLocale(locale: Locale) {
  const root = document.documentElement;
  root.dataset.lang = locale;
  root.lang = locale;
  try {
    localStorage.setItem(LANG_STORAGE_KEY, locale);
  } catch {
    // Storage blocked (private mode): the language still applies for this visit.
  }
}

/** The active language, kept in sync with <html data-lang>; "en" during server render. */
export function useLocale(): Locale {
  const [locale, setLocale] = useState<Locale>("en");
  useEffect(() => {
    const update = () => setLocale(currentLocale());
    update();
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-lang"] });
    return () => observer.disconnect();
  }, []);
  return locale;
}
