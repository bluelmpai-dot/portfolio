"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { dither, type Rgb } from "@/lib/dither";
import { clockPlace, clockText, handAngles, type ClockPlace, type ClockText } from "@/lib/localClock";
import styles from "./LocalClock.module.css";

const TICK_MARKS = 12;
/** On-screen size of one dither dot (px), matching the hero's face. */
const DOT_PX = 6;
/** Share of the dial's radius that prints solid before fading out through the dots. */
const SOLID_SHARE = 0.56;
/** Numbers here because the canvas needs them; these are --blue and --graphite. */
const DIAL_INK: Rgb = [0, 113, 227];
const DIAL_PAPER: Rgb = [29, 29, 31];

/** The dial: a blue disc whose edge breaks up into dots, in the same 1-bit print as the hero. */
function paintDial(canvas: HTMLCanvasElement) {
  const size = Math.max(1, Math.round(canvas.clientWidth / DOT_PX));
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  if (!context) return;
  const source = context.createImageData(size, size);
  for (let i = 0; i < size * size; i += 1) {
    const [x, y] = [i % size, Math.floor(i / size)];
    const distance = Math.hypot(x + 0.5 - size / 2, y + 0.5 - size / 2) / (size / 2);
    const tone = Math.min(1, Math.max(0, (distance - SOLID_SHARE) / (1 - SOLID_SHARE)));
    source.data.fill(Math.round(tone * 255), i * 4, i * 4 + 3);
    source.data[i * 4 + 3] = 255;
  }
  const output = context.createImageData(size, size);
  dither(source.data, output.data, size, { ink: DIAL_INK, paper: DIAL_PAPER, solidInk: 0 });
  context.putImageData(output, 0, 0);
}

/**
 * A full-screen clock closing the About page, showing the visitor's own time and date: quiet numbers in the corners around
 * a dithered dial, with a thin blue second hand.
 */
export function LocalClock() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const dialRef = useRef<HTMLCanvasElement>(null);
  const hourRef = useRef<HTMLDivElement>(null);
  const minuteRef = useRef<HTMLDivElement>(null);
  const secondRef = useRef<HTMLDivElement>(null);
  const [text, setText] = useState<ClockText | null>(null);
  const [place, setPlace] = useState<ClockPlace | null>(null);

  useEffect(() => {
    const dial = dialRef.current;
    if (!dial) return;
    paintDial(dial);
    const observer = new ResizeObserver(() => paintDial(dial));
    observer.observe(dial);
    return () => observer.disconnect();
  }, []);

  // The hands run only while the panel is on screen; the numbers change when the minute does.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    let frame = 0;
    let shownMinute = -1;
    const setHand = (hand: HTMLDivElement | null, degrees: number) => {
      if (hand) hand.style.rotate = `${degrees}deg`;
    };
    const update = () => {
      const now = new Date();
      const angles = handAngles(now, !reduceMotion);
      setHand(hourRef.current, angles.hour);
      setHand(minuteRef.current, angles.minute);
      setHand(secondRef.current, angles.second);
      if (now.getMinutes() !== shownMinute) {
        shownMinute = now.getMinutes();
        setText(clockText(now));
        setPlace(clockPlace(now));
      }
    };
    const run = () => {
      update();
      frame = requestAnimationFrame(run);
    };
    update();
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) run();
    });
    observer.observe(section);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [reduceMotion]);

  return (
    <section ref={sectionRef} className={styles.clock} aria-label="Your local time">
      <p className="visually-hidden">
        {text ? `Where you are, it's ${text.hour}:${text.minute} on ${text.longDate}.` : "Your local time."}
      </p>
      <div aria-hidden="true">
        <span className={`${styles.big} ${styles.topLeft}`}>{text?.hour ?? "--"}</span>
        <span className={`${styles.big} ${styles.topRight}`}>{text?.minute ?? "--"}</span>
        <span className={`${styles.big} ${styles.bottomLeft}`}>{text?.month ?? "---"}</span>
        <span className={`${styles.big} ${styles.bottomRight}`}>{text?.day ?? "--"}</span>
        <p className={styles.where}>
          <span>Your time</span>
          {place && (
            <span className={styles.city}>
              {place.city}
              {place.city && place.offset ? " · " : ""}
              {place.offset}
            </span>
          )}
        </p>
        <div className={styles.dial}>
          <canvas ref={dialRef} className={styles.print} />
          {Array.from({ length: TICK_MARKS }, (_, mark) => (
            <span key={mark} className={styles.tick} style={{ rotate: `${(mark * 360) / TICK_MARKS}deg` }} />
          ))}
          <div ref={hourRef} className={`${styles.hand} ${styles.hour}`} />
          <div ref={minuteRef} className={`${styles.hand} ${styles.minute}`} />
          <div ref={secondRef} className={styles.second} />
          <span className={styles.pin} />
        </div>
      </div>
    </section>
  );
}
