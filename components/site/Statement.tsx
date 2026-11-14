import type { ReactNode } from "react";
import styles from "./Site.module.css";

/**
 * The opening of a page: a large, calm sentence low on the first screen, its first words (usually
 * a name) in light grey and the rest in charcoal.
 */
export function Statement({
  lead,
  children,
  as: Tag = "h1",
  id,
}: {
  lead: string;
  children: ReactNode;
  as?: "h1" | "p";
  id?: string;
}) {
  return (
    <section className={styles.statement} id={id}>
      <Tag className={`mega ${styles.statementText}`}>
        <span className="quiet">{lead}</span> {children}
      </Tag>
    </section>
  );
}
