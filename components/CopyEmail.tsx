"use client";

import { useEffect, useState } from "react";
import { T, type Localized } from "@/lib/i18n";
import styles from "./Contact.module.css";

type CopyState = "idle" | "copied" | "failed";

const RESET_MS = 2000;
const MESSAGE: Record<CopyState, Localized> = {
  idle: { en: "Copy", my: "ကူးယူရန်" },
  copied: { en: "Copied", my: "ကူးယူပြီး" },
  failed: { en: "Press ⌘C", my: "⌘C နှိပ်ပါ" },
};

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<CopyState>("idle");

  useEffect(() => {
    if (state === "idle") return;
    const id = window.setTimeout(() => setState("idle"), RESET_MS);
    return () => window.clearTimeout(id);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch (error) {
      console.error("CopyEmail: clipboard write failed", error);
      setState("failed");
    }
  };

  return (
    <button type="button" className={styles.copy} onClick={copy} data-state={state}>
      <span aria-live="polite">
        <T {...MESSAGE[state]} />
      </span>
    </button>
  );
}
