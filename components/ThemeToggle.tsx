"use client";

import { useEffect, useSyncExternalStore, type ComponentProps } from "react";
import { chooseTheme, currentTheme, followDeviceTheme, subscribeToTheme, syncBrowserBar, type Theme } from "@/lib/theme";
import styles from "./ThemeToggle.module.css";

const serverTheme = (): Theme => "light";

/** Keeps the browser's bar colour and the device's setting in step with the page. */
export function ThemeSync() {
  useEffect(() => {
    syncBrowserBar();
    return followDeviceTheme();
  }, []);
  return null;
}

type ThemeToggleProps = Omit<ComponentProps<"button">, "children" | "onClick" | "type"> & {
  /** Shows the words beside the icon. Without them the button is icon-only. */
  withLabel?: boolean;
};

/** A sun in dark mode and a moon in light mode: the icon shows where a press will take you. */
export function ThemeToggle({ withLabel = false, className, ...props }: ThemeToggleProps) {
  const theme = useSyncExternalStore(subscribeToTheme, currentTheme, serverTheme);
  const next: Theme = theme === "dark" ? "light" : "dark";

  return (
    <button
      {...props}
      type="button"
      className={[styles.toggle, className].filter(Boolean).join(" ")}
      aria-label={`Switch to ${next} mode`}
      onClick={() => chooseTheme(next)}
    >
      <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {next === "light" ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
          </>
        ) : (
          <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
        )}
      </svg>
      {withLabel && <span>{next === "light" ? "Light mode" : "Dark mode"}</span>}
    </button>
  );
}
