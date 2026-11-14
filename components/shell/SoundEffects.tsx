"use client";

import { useEffect } from "react";
import { playHover, playKeyUp, playTick, playWelcome, wakeAudio } from "@/lib/sound";

/** What counts as something you can press. */
const PRESSABLE = "a[href], button, [role='button'], summary, label";
/** The sound switch voices itself, so it can sound only when turning sound on. */
const SELF_VOICED = "[data-sound-switch]";
/** Sweeping across a list shouldn't rattle: hover ticks are at least this far apart. */
const HOVER_GAP_MS = 45;

/**
 * Mechanical-keyboard sounds across the whole site: pressing a link or button is a key going down
 * (on pointer down, Enter or Space, so it lands with the finger), letting go is the key springing
 * back, and moving the mouse onto one is a soft tap.
 */
export function SoundEffects() {
  useEffect(() => {
    const pressed = (target: EventTarget | null) =>
      target instanceof Element && target.closest(PRESSABLE) !== null && target.closest(SELF_VOICED) === null;

    const onPointerDown = (event: PointerEvent) => {
      playWelcome();
      if (event.button === 0 && pressed(event.target)) playTick();
      else wakeAudio();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      playWelcome();
      if ((event.key === "Enter" || event.key === " ") && !event.repeat && pressed(event.target)) playTick();
      else wakeAudio();
    };

    // The key springs back when the press that started on something pressable lets go.
    let holding = false;
    const onPress = (event: PointerEvent) => {
      holding = event.button === 0 && pressed(event.target);
    };
    const onRelease = () => {
      if (!holding) return;
      holding = false;
      playKeyUp();
    };
    const onKeyUp = (event: KeyboardEvent) => {
      if ((event.key === "Enter" || event.key === " ") && pressed(event.target)) playKeyUp();
    };

    // Mouse only (a finger has no hover), and once per thing you point at, not per pixel moved.
    let pointedAt: Element | null = null;
    let lastHover = 0;
    const onPointerOver = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !(event.target instanceof Element)) return;
      const target = event.target.closest(PRESSABLE);
      if (target === pointedAt) return;
      pointedAt = target;
      if (!target || event.timeStamp - lastHover < HOVER_GAP_MS) return;
      lastHover = event.timeStamp;
      playHover();
    };

    document.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("pointerdown", onPress, { passive: true });
    document.addEventListener("pointerup", onRelease, { passive: true });
    document.addEventListener("pointercancel", onRelease, { passive: true });
    document.addEventListener("pointerover", onPointerOver, { passive: true });
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("keyup", onKeyUp);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointerdown", onPress);
      document.removeEventListener("pointerup", onRelease);
      document.removeEventListener("pointercancel", onRelease);
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("keyup", onKeyUp);
    };
  }, []);

  return null;
}
