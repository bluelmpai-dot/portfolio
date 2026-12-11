import { PageTransition } from "@/components/shell/PageTransition";
import { ImageBand } from "@/components/site/ImageBand";
import { Statement } from "@/components/site/Statement";
import { WorkGrid } from "@/components/works/WorkGrid";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

/** The full-bleed band under the opening statement: the Late Set illustration. */
const FEATURED = projects.find((project) => project.slug === "late-set") ?? projects[0];
/** How many projects the home page previews before pointing to Work. */
const PREVIEW_COUNT = 3;

/** Home: who Lwin is in one sentence, a full-bleed picture, a first look at the work, then on to Work. */
export default function HomePage() {
  return (
    <PageTransition>
      <Statement lead={site.name}>
        designs brand identities, logos and interfaces with a little of Myanmar&apos;s warmth — calm, clear and made with care.
      </Statement>
      {FEATURED.image && <ImageBand image={FEATURED.image} />}
      <WorkGrid limit={PREVIEW_COUNT} />
    </PageTransition>
  );
}
