import type { Metadata } from "next";
import { PageTransition } from "@/components/shell/PageTransition";
import { ContactBlock } from "@/components/site/ContactBlock";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `Contact · ${site.name}`,
  description: `Get in touch with ${site.name} about a logo, a brand or an interface.`,
};

/** Contact: the invitation, the email large, and where else to find Lwin. */
export default function ContactPage() {
  return (
    <PageTransition>
      <ContactBlock headingLevel={1} tall />
    </PageTransition>
  );
}
