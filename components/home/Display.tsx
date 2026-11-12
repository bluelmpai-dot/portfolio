import type { ReactNode } from "react";
import styles from "./Home.module.css";

type DisplayProps = {
  /** The small serif line above the headline. */
  kicker?: ReactNode;
  children: ReactNode;
  as?: "h1" | "h2";
  id?: string;
  size?: "hero" | "section";
};

/** A section's opening: a small serif line over a huge capital headline. Wrap a word in <Thin> to set it in light serif. */
export function Display({ kicker, children, as: Heading = "h2", id, size = "section" }: DisplayProps) {
  return (
    <div className={styles.display}>
      {kicker && <p className={styles.kicker}>{kicker}</p>}
      <Heading id={id} className={`${styles.headline} ${size === "hero" ? styles.headlineHero : ""}`}>
        {children}
      </Heading>
    </div>
  );
}

/** The light serif word inside a headline. */
export function Thin({ children }: { children: ReactNode }) {
  return <span className={styles.thin}>{children}</span>;
}
