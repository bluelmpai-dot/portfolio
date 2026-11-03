import Link from "next/link";
import type { CSSProperties } from "react";
import { AvatarSticker } from "@/components/AvatarSticker";
import { site } from "@/data/site";
import { T } from "@/lib/i18n";

export default function NotFound() {
  return (
    <section className="container section" style={{ paddingTop: "8rem", minHeight: "70svh" }}>
      <div style={{ "--sticker-size": "12rem" } as CSSProperties}>
        <AvatarSticker name={site.name} greeting="Hmm?" sizes="12rem" />
      </div>
      <p className="eyebrow" style={{ marginTop: "3rem" }}>
        404
      </p>
      <h1 className="h2" style={{ marginTop: "0.75rem" }}>
        <span data-l="en">
          This page wandered <span className="serif">off.</span>
        </span>
        <span data-l="my" lang="my">
          ဒီစာမျက်နှာ လမ်းပျောက်သွားပါပြီ။
        </span>
      </h1>
      <p className="muted" style={{ marginTop: "1rem" }}>
        <Link href="/" style={{ color: "var(--accent)" }}>
          <T en="Head back home" my="ပင်မစာမျက်နှာသို့ ပြန်သွားရန်" /> →
        </Link>
      </p>
    </section>
  );
}
