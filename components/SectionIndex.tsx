"use client";

import { useEffect, useState, type CSSProperties } from "react";
import styles from "./SectionIndex.module.css";

const SECTIONS = [
  { id: "who", label: "Who I am" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];
/** A section counts as current once it crosses this line, as a share of the screen's height. */
const CURRENT_LINE_PERCENT = 55;

/**
 * A small numbered index in the corner of the home page. A dot slides to the section on screen and
 * its name opens beside its number; it steps aside over the hero and the footer.
 */
export function SectionIndex() {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry) => {
            const index = SECTIONS.findIndex((section) => section.id === entry.target.id);
            setVisible(index >= 0);
            if (index >= 0) setActive(index);
          });
      },
      { rootMargin: `-${CURRENT_LINE_PERCENT}% 0px -${100 - CURRENT_LINE_PERCENT}% 0px` },
    );

    const targets = [...SECTIONS.map((section) => section.id), "hero"].map((id) => document.getElementById(id));
    [...targets, document.querySelector("footer")].forEach((target) => {
      if (target) observer.observe(target);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      className={styles.index}
      aria-label="Sections"
      data-visible={visible}
      style={{ "--active": active } as CSSProperties}
    >
      <span className={styles.dot} aria-hidden="true" />
      <ol className={styles.list}>
        {SECTIONS.map((section, index) => (
          <li key={section.id} className={styles.item} style={{ "--i": index } as CSSProperties}>
            {/* In-page anchors stay plain <a> so the smooth scroller glides to them. */}
            <a href={`#${section.id}`} className={styles.link} aria-current={index === active ? "true" : undefined}>
              <span className={styles.number} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className={styles.label}>
                <span>{section.label}</span>
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
