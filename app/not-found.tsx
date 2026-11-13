import Link from "next/link";
import { PageTransition } from "@/components/shell/PageTransition";
import type { CSSProperties } from "react";
import { AvatarSticker } from "@/components/AvatarSticker";
import { site } from "@/data/site";

export default function NotFound() {
  return (
    <PageTransition>
    <section className="container section" style={{ paddingTop: "8rem", minHeight: "70svh" }}>
      <div style={{ "--sticker-size": "12rem" } as CSSProperties}>
        <AvatarSticker name={site.name} greeting="Hmm?" sizes="12rem" />
      </div>
      <p className="eyebrow" style={{ marginTop: "3rem" }}>
        404
      </p>
      <h1 className="h2" style={{ marginTop: "0.75rem" }}>
        This page wandered <span className="serif">off.</span>
      </h1>
      <p className="muted" style={{ marginTop: "1rem" }}>
        <Link href="/" className="text-link">
          Head back home ›
        </Link>
      </p>
    </section>
    </PageTransition>
  );
}
