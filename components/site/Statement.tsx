import type { CSSProperties, ReactNode } from "react";
import styles from "./Site.module.css";

/** Splits text into words numbered from `start` (CSS --w), so they can rise one after another. */
function Words({ text, start }: { text: string; start: number }) {
  return text.split(" ").map((word, index) => (
    <span key={`${word}-${index}`}>
      {index > 0 && " "}
      <span data-w style={{ "--w": start + index } as CSSProperties}>
        {word}
      </span>
    </span>
  ));
}

/**
 * The opening of a page: a large, calm sentence low on the first screen, its first words (usually
 * a name) in light grey and the rest in charcoal. The words rise into place one after another.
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
  const leadWords = lead.split(" ").length;
  return (
    <section className={styles.statement} id={id}>
      <Tag className={`mega ${styles.statementText}`} data-reveal="words" data-no-reveal>
        <span className="quiet">
          <Words text={lead} start={0} />
        </span>{" "}
        {typeof children === "string" ? (
          <Words text={children} start={leadWords} />
        ) : (
          <span data-w style={{ "--w": leadWords } as CSSProperties}>
            {children}
          </span>
        )}
      </Tag>
    </section>
  );
}
