"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { spring } from "@/lib/motion";
import { Sparkle } from "./Doodles";
import styles from "./AvatarSticker.module.css";

type AvatarStickerProps = {
  name: string;
  /** Short line in the speech bubble. */
  greeting: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

const ENTRY_DELAY_S = 0.25;

/** The ink avatar on a white sticker, with a halftone shadow, sparkles and a speech bubble. */
export function AvatarSticker({ name, greeting, className, sizes = "26rem", priority }: AvatarStickerProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={`${styles.wrap} ${className ?? ""}`}
      initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ ...spring.default, duration: 0.9, delay: ENTRY_DELAY_S }}
    >
      <span className={styles.shadow} aria-hidden="true" />
      <motion.div
        className={styles.sticker}
        whileHover={reduceMotion ? undefined : { rotate: -4, scale: 1.03 }}
        whileTap={reduceMotion ? undefined : { scale: 0.97 }}
        transition={spring.default}
      >
        <Image
          src="/avatar.png"
          alt={`Illustrated portrait of ${name}`}
          fill
          sizes={sizes}
          priority={priority}
          className={styles.image}
          draggable={false}
        />
      </motion.div>
      <Sparkle className={styles.sparkleLarge} />
      <Sparkle className={styles.sparkleSmall} />
      <span className={styles.bubble} aria-hidden="true">
        {greeting}
      </span>
    </motion.div>
  );
}
