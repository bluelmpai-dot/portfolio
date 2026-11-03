"use client";

import { useEffect, useState } from "react";

const TICK_MS = 15_000;

/** Live clock in the designer's time zone. Renders a stable placeholder on the server. */
export function LocalTime({ timeZone }: { timeZone: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    let formatter: Intl.DateTimeFormat;
    try {
      formatter = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone });
    } catch (error) {
      console.error(`LocalTime: invalid time zone "${timeZone}"`, error);
      return;
    }
    const update = () => setTime(formatter.format(new Date()));
    update();
    const id = window.setInterval(update, TICK_MS);
    return () => window.clearInterval(id);
  }, [timeZone]);

  return <time suppressHydrationWarning>{time ?? "--:--"}</time>;
}
