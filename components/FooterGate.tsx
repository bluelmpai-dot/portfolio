"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Pages that end without the site footer. */
const NO_FOOTER = new Set(["/about", "/contact", "/playground"]);

/** Renders the footer (passed as children) everywhere except the pages listed above. */
export function FooterGate({ children }: { children: ReactNode }) {
  return NO_FOOTER.has(usePathname()) ? null : children;
}
