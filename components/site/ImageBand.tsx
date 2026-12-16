"use client";

import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import type { ProjectImage } from "@/data/projects";
import styles from "./Site.module.css";

const SHUFFLE_MS = 2500;

/** A new array in random order (Fisher–Yates). */
function shuffled<T>(items: readonly T[]): T[] {
  return items.reduce<T[]>((deck, item, index) => {
    const spot = Math.floor(Math.random() * (index + 1));
    return [...deck.slice(0, spot), item, ...deck.slice(spot)];
  }, []);
}

/**
 * A full-bleed picture, a screen tall, that settles from a slight zoom as it scrolls into view. It
 * opens on the first picture, then goes through the others in a new random order on every visit.
 */
export function ImageBand({ images }: { images: ProjectImage[] }) {
  const reduceMotion = useReducedMotion();
  const [deck, setDeck] = useState(images);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);

  // After the first paint, so the server's page and the browser's agree.
  useEffect(() => setDeck(([first, ...rest]) => [first, ...shuffled(rest)]), []);

  useEffect(() => {
    if (!playing || reduceMotion) return;
    const timer = setInterval(() => setStep((current) => current + 1), SHUFFLE_MS);
    return () => clearInterval(timer);
  }, [playing, reduceMotion]);

  const shown = step % deck.length;
  const last = step > 0 ? (step - 1) % deck.length : -1;

  return (
    <figure className={styles.band}>
      {/* Only the pictures seen so far and the next one, so the page doesn't load all of them at once. */}
      {deck.slice(0, step + 2).map((image, index) => (
        <Image
          key={image.src}
          src={image.src}
          alt={image.alt}
          aria-hidden={index !== shown}
          fill
          sizes="100vw"
          className={styles.bandImage}
          data-slide={index === shown ? "shown" : index === last ? "last" : undefined}
        />
      ))}
      <button type="button" className={styles.bandPause} onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause the pictures" : "Play the pictures"}>
        <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d={playing ? "M4 3h3v10H4zM9 3h3v10H9z" : "M5 3l8 5-8 5z"} />
        </svg>
      </button>
    </figure>
  );
}
