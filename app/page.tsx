import { PageTransition } from "@/components/shell/PageTransition";
import { AboutBlock } from "@/components/site/AboutBlock";
import { ContactBlock } from "@/components/site/ContactBlock";
import { ImageBand } from "@/components/site/ImageBand";
import { PlayGrid } from "@/components/site/PlayGrid";
import { Statement } from "@/components/site/Statement";
import { WorkGrid } from "@/components/works/WorkGrid";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

/** The full-bleed band under the opening statement: the Late Set illustration. */
const FEATURED = projects.find((project) => project.slug === "late-set") ?? projects[0];

/**
 * The whole site on one page, in the order the section pills list it: intro (a statement and a
 * full-bleed picture), work, play, about (with Lwin's portrait), and contact.
 */
export default function HomePage() {
  return (
    <PageTransition>
      <div id="intro">
        <Statement lead={site.name}>designs brand identities, logos and interfaces with a little of Myanmar&apos;s warmth — calm, clear and made with care.</Statement>
        {FEATURED.image && <ImageBand image={FEATURED.image} />}
      </div>
      <WorkGrid />
      <div id="play">
        <PlayGrid />
      </div>
      <AboutBlock portrait />
      <ContactBlock />
    </PageTransition>
  );
}
