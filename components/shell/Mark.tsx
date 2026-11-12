import Link from "next/link";
import { site } from "@/data/site";
import styles from "./Shell.module.css";

/** The monogram in the top-right corner: the way home from anywhere. */
export function Mark() {
  return (
    <Link href="/" className={styles.mark} aria-label={`${site.name}, home`}>
      {site.shortName}
      <sup>©</sup>
    </Link>
  );
}
