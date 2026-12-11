import type { Metadata } from "next";
import { PageTransition } from "@/components/shell/PageTransition";
import { AboutBlock } from "@/components/site/AboutBlock";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `About · ${site.name}`,
  description: `${site.name} — ${site.title} based in ${site.location}.`,
};

/** About: who Lwin is, the portrait, and what he does and uses. */
export default function AboutPage() {
  return (
    <PageTransition>
      <AboutBlock portrait headingLevel={1} />
    </PageTransition>
  );
}
