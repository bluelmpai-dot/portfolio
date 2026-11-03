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
import { InleBoat, Lotus, Pagoda, Parasol, Teacup } from "./BurmeseDoodles";
import { PaperPlane, Pencil, Sketchbook, Sparkle } from "./Doodles";
import { LocalTime } from "./LocalTime";
import styles from "./Hero.module.css";

/** How far (px) the nearest doodle shifts when the pointer reaches the edge of the hero. */
const PARALLAX_PX = 36;
const ENTRY_STAGGER_S = 0.06;

const links = [
  { href: "#work", label: "work" },
  { href: "#shots", label: "shots" },
  { href: "#about", label: "about" },
];

/** drift: a slow wandering loop · bob: rocking on water · sway: pivoting from the base · twinkle: a star's pulse. */
type FloatMotion = "drift" | "bob" | "sway" | "twinkle";

type FloaterSpec = {
  id: string;
  node: ReactNode;
  /** Position and size, relative to the hero. */
  style: CSSProperties;
  /** Parallax depth: 0 is fixed, 1 is the nearest layer. */
  depth: number;
  motion: FloatMotion;
  /** Seconds per animation cycle. */
  period: number;
  /** Hidden on phones to keep the small screen calm. */
  desktopOnly?: boolean;
};

const halftone = <span className={styles.halftone} />;

const FLOATERS: FloaterSpec[] = [
  { id: "dots-left", node: halftone, style: { left: "4%", top: "34%", width: "16rem" }, depth: 0.25, motion: "drift", period: 34 },
  { id: "dots-right", node: halftone, style: { right: "20%", top: "4%", width: "11rem" }, depth: 0.3, motion: "drift", period: 40, desktopOnly: true },
  { id: "pagoda", node: <Pagoda />, style: { left: "7%", top: "7%", width: "7.5rem" }, depth: 0.6, motion: "drift", period: 30 },
  { id: "spark-a", node: <Sparkle />, style: { left: "22%", top: "12%", width: "3.5rem" }, depth: 1, motion: "twinkle", period: 2.8, desktopOnly: true },
  {
    id: "mingalaba",
    node: (
      <span className={styles.script} lang="my" title="Mingalaba — hello">
        မင်္ဂလာပါ
      </span>
    ),
    style: { left: "27%", top: "30%" },
    depth: 0.8,
    motion: "drift",
    period: 24,
  },
  { id: "parasol", node: <Parasol />, style: { left: "47%", top: "6%", width: "8rem" }, depth: 0.7, motion: "sway", period: 9 },
  { id: "spark-b", node: <Sparkle />, style: { right: "33%", top: "16%", width: "2rem" }, depth: 1.2, motion: "twinkle", period: 3.4 },
  { id: "sketchbook", node: <Sketchbook />, style: { right: "7%", top: "9%", width: "7.5rem" }, depth: 0.5, motion: "drift", period: 32, desktopOnly: true },
  { id: "lotus", node: <Lotus />, style: { right: "17%", top: "30%", width: "7rem" }, depth: 0.9, motion: "sway", period: 11, desktopOnly: true },
  { id: "plane", node: <PaperPlane />, style: { left: "9%", bottom: "14%", width: "13rem" }, depth: 0.7, motion: "drift", period: 26, desktopOnly: true },
  { id: "spark-c", node: <Sparkle />, style: { left: "30%", bottom: "26%", width: "2.2rem" }, depth: 1.1, motion: "twinkle", period: 3, desktopOnly: true },
  { id: "boat", node: <InleBoat />, style: { left: "38%", bottom: "11%", width: "11rem" }, depth: 0.5, motion: "bob", period: 7 },
  { id: "teacup", node: <Teacup />, style: { right: "31%", bottom: "14%", width: "5.5rem" }, depth: 1, motion: "drift", period: 22, desktopOnly: true },
  { id: "pencil", node: <Pencil className={styles.tilt} />, style: { right: "10%", bottom: "18%", width: "9rem" }, depth: 0.9, motion: "drift", period: 26, desktopOnly: true },
  {
    id: "myanmar",
    node: (
      <span className={`${styles.script} ${styles.scriptSmall}`} lang="my" title="Myanmar">
        မြန်မာ
      </span>
    ),
    style: { right: "5%", bottom: "32%" },
    depth: 0.6,
    motion: "drift",
    period: 28,
    desktopOnly: true,
  },
  { id: "spark-d", node: <Sparkle />, style: { right: "45%", bottom: "27%", width: "1.6rem" }, depth: 1.3, motion: "twinkle", period: 2.6, desktopOnly: true },
];

type FloaterProps = {
  spec: FloaterSpec;
  order: number;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
};

/** A doodle with its own idle motion that also shifts with the pointer, nearer layers moving further. */
function Floater({ spec, order, pointerX, pointerY }: FloaterProps) {
  const reduceMotion = useReducedMotion();
  const x = useTransform(pointerX, (v) => v * spec.depth * PARALLAX_PX);
  const y = useTransform(pointerY, (v) => v * spec.depth * PARALLAX_PX);
  const idle = { "--period": `${spec.period}s`, "--delay": `${-order * 1.7}s` } as CSSProperties;

  return (
    <motion.div
      className={`${styles.floater} ${spec.desktopOnly ? styles.desktopOnly : ""}`}
      style={{ ...spec.style, x, y }}
      initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ ...spring.default, duration: 1, delay: 0.15 + order * ENTRY_STAGGER_S }}
    >
      <div className={styles[spec.motion]} style={idle}>
        {spec.node}
      </div>
    </motion.div>
  );
}

/** Full-screen opening: a dark stage of animated ink doodles with a Burmese touch, behind one line of navigation. */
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

  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-title" onPointerMove={track} onPointerLeave={recenter}>
      <div className={styles.stage} aria-hidden="true">
        {FLOATERS.map((spec, i) => (
          <Floater key={spec.id} spec={spec} order={i} pointerX={pointerX} pointerY={pointerY} />
        ))}
        <span className={styles.acheik} />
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
