"use client";

import { usePathname } from "next/navigation";
import { AnimatedStamp } from "./AnimatedStamp";
import styles from "./Footer.module.css";

/** The footer's animated stamp, shown on the home page only. */
export function FooterStamp() {
  if (usePathname() !== "/") return null;
  return (
    <div className={styles.stage}>
      <AnimatedStamp />
    </div>
  );
}
