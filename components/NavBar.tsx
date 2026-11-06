"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  type AnimationPlaybackControls,
} from "motion/react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { site } from "@/data/site";
import styles from "./Nav.module.css";

const LINKS = [
  { href: "/#work", label: "Work", activePrefix: "/work" },
  { href: "/playground", label: "Playground", activePrefix: "/playground" },
  { href: "/about", label: "About", activePrefix: "/about" },
];
const CONTACT = { href: "/#contact", label: "Contact", activePrefix: null };
const ITEMS = [...LINKS, CONTACT];
const CONTACT_INDEX = ITEMS.length - 1;

/** Past this scroll distance the name folds down to its initials. */
const NAME_FOLD_SCROLL_PX = 80;
/** Phones have no room for the full name, so it stays folded. */
const NARROW_QUERY = "(max-width: 480px)";
/** Timing of one pencil stroke: it flies to the start, then draws across. */
const FLY_SECONDS = 0.16;
const DRAW_SECONDS = 0.42;
/** The pencil's tip sits this far below the link text, on the drawn line. */
const TIP_OFFSET_PX = 3;
/** A quick spring with no overshoot, for moving between strokes. */
const FLY = { type: "spring", bounce: 0, duration: FLY_SECONDS * 2 } as const;

/** Each letter of a link rolls up in turn, replaced by its copy waiting underneath. */
function RollingLabel({ text }: { text: string }) {
  return (
    <>
      <span className="visually-hidden">{text}</span>
      <span className={styles.roll} aria-hidden="true">
        {Array.from(text).map((letter, i) => (
          <span key={`${letter}-${i}`} className={styles.letter} style={{ "--i": i } as React.CSSProperties} data-letter={letter}>
            {letter}
          </span>
        ))}
      </span>
    </>
  );
}

/** The name, whose words fold away behind their first letters. */
function FoldingName({ folded }: { folded: boolean }) {
  const reduceMotion = useReducedMotion();
  const words = site.name.split(" ");
  return (
    <span className={styles.nameWords} aria-hidden="true">
      {words.map((word, i) => (
        <span key={word}>
          {word[0]}
          <motion.span
            className={styles.nameTail}
            initial={false}
            animate={{ width: folded ? 0 : "auto", opacity: folded ? 0 : 1 }}
            transition={reduceMotion ? { duration: 0 } : { type: "spring", bounce: 0, duration: 0.5, delay: i * 0.03 }}
          >
            {word.slice(1)}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** A wobbly line or, for Contact, a loose loop, drawn at the pencil's pace. */
function Scribble({ drawn, loop, instant }: { drawn: boolean; loop: boolean; instant: boolean }) {
  const transition = instant
    ? { duration: 0 }
    : drawn
      ? { delay: FLY_SECONDS * 0.8, duration: DRAW_SECONDS, ease: "easeInOut" as const }
      : { duration: 0.2, ease: "easeOut" as const };
  return (
    <svg className={loop ? styles.loop : styles.underline} viewBox={loop ? "0 0 100 40" : "0 0 100 8"} preserveAspectRatio="none" aria-hidden="true">
      <motion.path
        d={loop ? "M8 24C6 10 34 3 58 4C82 5 97 12 95 22C93 33 66 38 42 37C20 36 3 30 7 18C9 12 18 8 30 6" : "M1 5C14 2 27 7 41 4S68 2 82 5S95 5 99 3"}
        fill="none"
        vectorEffect="non-scaling-stroke"
        initial={false}
        animate={{ pathLength: drawn ? 1 : 0, opacity: drawn ? 1 : 0 }}
        transition={{ pathLength: transition, opacity: { duration: 0.08, delay: drawn && !instant ? FLY_SECONDS * 0.8 : drawn ? 0 : 0.16 } }}
      />
    </svg>
  );
}

/** The avatar's pencil, tiny: its tip marks the point it is drawing at. */
function Pencil() {
  const dotsId = `nav-pencil-dots-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg viewBox="0 0 28 92" className={styles.pencilArt}>
      <defs>
        <pattern id={dotsId} width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.5" fill="#1d1d1f" />
        </pattern>
      </defs>
      <g stroke="#1d1d1f" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <rect x="5" y="3" width="18" height="11" rx="4" fill="#fff" />
        <path d="M5 14h18v50H5Z" fill="#fff" />
        <path d="M5 14h18v50H5Z" fill={`url(#${dotsId})`} />
        <path d="M5 64h18L14 89Z" fill="#fff" />
        <path d="M11 81l3 8 3-8Z" fill="#1d1d1f" />
      </g>
    </svg>
  );
}

/**
 * The top bar. A tiny pencil lives in it: it flies to whichever link is hovered and draws a line
 * under it (or a loop around Contact), then comes to rest on the current page. The links' letters
 * roll on hover, and the name folds down to its initials once the page scrolls.
 */
export function NavBar() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const barRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLAnchorElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const stroke = useRef<AnimationPlaybackControls | null>(null);
  const positioned = useRef(false);

  const [hovered, setHovered] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const [nameHovered, setNameHovered] = useState(false);

  const pencilX = useMotionValue(0);
  const pencilY = useMotionValue(0);

  const activeIndex = ITEMS.findIndex((item) => item.activePrefix && pathname.startsWith(item.activePrefix));
  const shown = hovered ?? (activeIndex >= 0 ? activeIndex : null);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > NAME_FOLD_SCROLL_PX));

  useEffect(() => {
    const query = window.matchMedia(NARROW_QUERY);
    const update = () => setNarrow(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const moveTo = useCallback(
    (index: number, draw: boolean) => {
      const bar = barRef.current;
      const item = itemRefs.current[index];
      if (!bar || !item) return;
      const barRect = bar.getBoundingClientRect();
      const rect = item.getBoundingClientRect();
      const left = rect.left - barRect.left;
      const right = rect.right - barRect.left;
      const tipY = rect.bottom - barRect.top + TIP_OFFSET_PX;

      stroke.current?.stop();
      if (reduceMotion || !positioned.current) {
        pencilX.set(right);
        pencilY.set(tipY);
        positioned.current = true;
        return;
      }
      pencilY.set(tipY);
      if (!draw) {
        stroke.current = animate(pencilX, right, FLY);
        return;
      }
      stroke.current = animate(pencilX, left, {
        ...FLY,
        duration: FLY_SECONDS,
        onComplete: () => {
          stroke.current = animate(pencilX, right, { duration: DRAW_SECONDS, ease: "easeInOut" });
        },
      });
    },
    [pencilX, pencilY, reduceMotion],
  );

  useEffect(() => {
    if (shown === null) return;
    moveTo(shown, hovered !== null);
  }, [shown, hovered, moveTo]);

  // Keep the resting pencil on its link when the layout changes, including as the name folds.
  useEffect(() => {
    const bar = barRef.current;
    const name = nameRef.current;
    if (!bar || !name) return;
    const observer = new ResizeObserver(() => {
      positioned.current = false;
      if (shown !== null) moveTo(shown, false);
    });
    observer.observe(bar);
    observer.observe(name);
    return () => observer.disconnect();
  }, [shown, moveTo]);

  const hoverHandlers = (index: number) => ({
    onPointerEnter: (event: React.PointerEvent) => {
      if (event.pointerType === "mouse") setHovered(index);
    },
    onPointerLeave: () => setHovered(null),
    onFocus: (event: React.FocusEvent<HTMLAnchorElement>) => {
      if (event.currentTarget.matches(":focus-visible")) setHovered(index);
    },
    onBlur: () => setHovered(null),
  });

  const itemLink = (item: (typeof ITEMS)[number], index: number) => (
    <Link
      href={item.href}
      className={styles.link}
      aria-current={index === activeIndex ? "page" : undefined}
      ref={(node) => {
        itemRefs.current[index] = node;
      }}
      {...hoverHandlers(index)}
    >
      <RollingLabel text={item.label} />
      <Scribble drawn={shown === index} loop={index === CONTACT_INDEX} instant={!!reduceMotion} />
    </Link>
  );

  return (
    <nav ref={barRef} className={styles.bar} aria-label="Primary">
      <Link
        ref={nameRef}
        href="/"
        className={styles.name}
        aria-label={`${site.name}, home`}
        onPointerEnter={() => setNameHovered(true)}
        onPointerLeave={() => setNameHovered(false)}
      >
        <FoldingName folded={narrow || (scrolled && !nameHovered)} />
      </Link>

      <ul className={styles.links}>
        {LINKS.map((item, index) => (
          <li key={item.href}>{itemLink(item, index)}</li>
        ))}
      </ul>

      <div className={styles.contact}>{itemLink(CONTACT, CONTACT_INDEX)}</div>

      {!reduceMotion && (
        <motion.div
          className={styles.pencil}
          style={{ x: pencilX, y: pencilY }}
          initial={false}
          animate={{ opacity: shown === null ? 0 : 1, scale: shown === null ? 0.5 : 1 }}
          transition={{ type: "spring", bounce: 0, duration: 0.3 }}
          aria-hidden="true"
        >
          <motion.div
            className={styles.pencilTilt}
            animate={hovered !== null ? { rotate: [38, 28, 44, 32, 38] } : { rotate: 38 }}
            transition={hovered !== null ? { delay: FLY_SECONDS, duration: DRAW_SECONDS, ease: "easeInOut" } : { type: "spring", bounce: 0, duration: 0.4 }}
          >
            <Pencil />
          </motion.div>
        </motion.div>
      )}
    </nav>
  );
}
