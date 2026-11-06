"use client";

import { usePathname } from "next/navigation";
import { AsciiTotem } from "./AsciiTotem";
import styles from "./Footer.module.css";

/** The footer's spinning totem, shown on the home page only. */
export function FooterTotem() {
  if (usePathname() !== "/") return null;
  return (
    <div className={styles.stage}>
      <AsciiTotem className={styles.totem} />
    </div>
  );
}
