"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import type { CSSProperties, PointerEvent, ReactNode } from "react";
import { site } from "@/data/site";
import { followSpring, spring } from "@/lib/motion";
import { AvatarSticker } from "./AvatarSticker";
import { PaperPlane, Pencil, Sketchbook, Sparkle } from "./Doodles";
import { LocalTime } from "./LocalTime";
import styles from "./Hero.module.css";

/** How far (px) the nearest doodle shifts when the pointer reaches the edge of the hero. */
const PARALLAX_PX = 36;
const ENTRY_STAGGER_S = 0.07;

const links = [
  { href: "#work", label: "work" },
  { href: "#shots", label: "shots" },
  { href: "#about", label: "about" },
];

type FloaterProps = {
  children: ReactNode;
  /** Position and size, in CSS units relative to the hero. */
  style: CSSProperties;
  /** Parallax depth: 0 is fixed, 1 is the nearest layer. */
  depth: number;
  /** Seconds for one slow drift cycle. */
  drift: number;
  order: number;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  className?: string;
};

/** A doodle that drifts slowly and shifts with the pointer, nearer layers moving further. */
function Floater({ children, style, depth, drift, order, pointerX, pointerY, className }: FloaterProps) {
  const reduceMotion = useReducedMotion();
  const x = useTransform(pointerX, (v) => v * depth * PARALLAX_PX);
  const y = useTransform(pointerY, (v) => v * depth * PARALLAX_PX);

  return (
    <motion.div
      className={`${styles.floater} ${className ?? ""}`}
      style={{ ...style, x, y }}
      initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ ...spring.default, duration: 1, delay: 0.2 + order * ENTRY_STAGGER_S }}
    >
      <div className={styles.drift} style={{ "--drift": `${drift}s`, "--delay": `${-order * 3}s` } as CSSProperties}>
        {children}
      </div>
    </motion.div>
  );
}

/** Full-screen opening: a dark stage of drifting ink doodles behind a single line of navigation. */
export function Hero() {
  const reduceMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  // Independent, critically damped springs per axis so the scene follows the pointer smoothly.
  const pointerX = useSpring(rawX, followSpring);
  const pointerY = useSpring(rawY, followSpring);

  const track = (event: PointerEvent<HTMLElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    rawX.set((event.clientX - rect.left) / rect.width - 0.5);
    rawY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const recenter = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const floater = { pointerX, pointerY };

  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-title" onPointerMove={track} onPointerLeave={recenter}>
      <div className={styles.stage} aria-hidden="true">
        <Floater {...floater} order={0} depth={0.25} drift={34} style={{ left: "6%", top: "30%", width: "16rem" }}>
          <span className={styles.halftone} />
        </Floater>
        <Floater {...floater} order={1} depth={0.3} drift={40} style={{ right: "18%", top: "6%", width: "11rem" }}>
          <span className={styles.halftone} />
        </Floater>
        <Floater
          {...floater}
          order={2}
          depth={1}
          drift={22}
          style={{ left: "16%", top: "16%", width: "4.5rem" }}
          className={styles.hideSmall}
        >
          <Sparkle />
        </Floater>
        <Floater {...floater} order={3} depth={0.7} drift={30} style={{ left: "13%", bottom: "14%", width: "15rem" }}>
          <PaperPlane />
        </Floater>
        <Floater
          {...floater}
          order={4}
          depth={0.9}
          drift={26}
          style={{ right: "12%", bottom: "16%", width: "10rem" }}
          className={styles.hideSmall}
        >
          <Pencil className={styles.tilt} />
        </Floater>
        <Floater
          {...floater}
          order={5}
          depth={0.5}
          drift={32}
          style={{ right: "6%", top: "22%", width: "8.5rem" }}
          className={styles.hideSmall}
        >
          <Sketchbook />
        </Floater>
        <Floater {...floater} order={6} depth={1.2} drift={18} style={{ right: "30%", top: "14%", width: "2.2rem" }}>
          <Sparkle />
        </Floater>
        <Floater
          {...floater}
          order={7}
          depth={1.1}
          drift={20}
          style={{ left: "42%", bottom: "12%", width: "2.6rem" }}
          className={styles.hideSmall}
        >
          <Sparkle />
        </Floater>
        <Floater {...floater} order={8} depth={0.45} drift={28} style={{ left: "50%", top: "13%" }} className={styles.avatar}>
          <AvatarSticker name={site.name} greeting="Mingalaba!" sizes="(max-width: 640px) 9rem, 15rem" priority />
        </Floater>
      </div>

      <nav className={styles.line} aria-label="Introduction">
        <h1 id="hero-title" className={styles.name}>
          {site.name}
        </h1>
        <ul className={styles.links}>
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        <p className={styles.tagline}>
          {site.title.toLowerCase()}, {site.location.toLowerCase()}
        </p>
        <a href="#contact" className={styles.contact}>
          contact
        </a>
      </nav>

      <div className={styles.footer}>
        <span className={styles.status}>
          <span className={styles.dot} aria-hidden="true" />
          {site.availability}
        </span>
        <a href="#work" className={styles.scroll}>
          Scroll ↓
        </a>
        <span className={styles.time}>
          {site.location} · <LocalTime timeZone={site.timeZone} />
        </span>
      </div>
    </section>
  );
}
