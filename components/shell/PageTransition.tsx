import { ViewTransition, type ReactNode } from "react";

/**
 * Wraps a page so that navigating to or from it animates: the new page rises over the old one
 * behind a curved edge while the old one sinks back and dims (see the view-transition rules in
 * globals.css). It lives in each page, not the layout, because layouts never enter or leave.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      {/* Solid and at least a screen tall, so the page coming in fully covers the one going out. */}
      <div style={{ minHeight: "100svh", background: "var(--bg)" }}>{children}</div>
    </ViewTransition>
  );
}
