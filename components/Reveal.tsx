"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { spring } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section";
};

const REVEAL_OFFSET_PX = 24;

/**
 * Rises into place once, when scrolled into view. Reduced motion → opacity only. The first frame is
 * the same either way (the server can't know the setting), so reduced motion makes the rise instant.
 */
export function Reveal({ children, delay = 0, className, as = "div" }: RevealProps) {
  const reduceMotion = useReducedMotion();
  const Component = motion[as];
  const fade = { ...spring.default, duration: 0.7, delay };

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: REVEAL_OFFSET_PX }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={reduceMotion ? { ...fade, y: { duration: 0 } } : fade}
    >
      {children}
    </Component>
  );
}
