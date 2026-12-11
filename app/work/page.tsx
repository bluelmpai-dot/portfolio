import type { Metadata } from "next";
import { PageTransition } from "@/components/shell/PageTransition";
import { Statement } from "@/components/site/Statement";
import { WorkGrid } from "@/components/works/WorkGrid";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `Work · ${site.name}`,
  description: `Selected brand identities, logos, interfaces and illustrations by ${site.name}.`,
};

/** Work: an opening line, then every project as a card. */
export default function WorkPage() {
  return (
    <PageTransition>
      <Statement lead="Work.">Brands, logos, apps and illustrations — each one made to feel at home where it lives.</Statement>
      <WorkGrid showHead={false} />
    </PageTransition>
  );
}
