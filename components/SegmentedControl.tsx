"use client";

import { motion } from "motion/react";
import styles from "./SegmentedControl.module.css";

type Option<Value extends string> = { value: Value; label: string };

type SegmentedControlProps<Value extends string> = {
  options: Option<Value>[];
  value: Value;
  onChange: (value: Value) => void;
  /** What the choices are about, for screen readers. */
  label: string;
  /** Unique per control on a page, so each thumb slides only within its own control. */
  id: string;
};

/** A row of choices with a thumb that slides to the chosen one, like Apple's segmented controls. */
export function SegmentedControl<Value extends string>({ options, value, onChange, label, id }: SegmentedControlProps<Value>) {
  return (
    <div className={styles.control} role="group" aria-label={label}>
      {options.map((option) => (
        <button key={option.value} type="button" className={styles.option} aria-pressed={value === option.value} onClick={() => onChange(option.value)}>
          {value === option.value && (
            <motion.span layoutId={`${id}-thumb`} className={styles.thumb} transition={{ type: "spring", bounce: 0.2, duration: 0.45 }} />
          )}
          <span className={styles.label}>{option.label}</span>
        </button>
      ))}
    </div>
  );
}
