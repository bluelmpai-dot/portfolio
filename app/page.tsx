import { PageTransition } from "@/components/shell/PageTransition";
import { ImageBand } from "@/components/site/ImageBand";
import { Statement } from "@/components/site/Statement";
import { WorkGrid } from "@/components/works/WorkGrid";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

/** The picture the full-bleed band opens on: the Late Set illustration. */
const OPENING_SLUG = "late-set";
/** Every project's thumbnail, the opening one first. */
const THUMBNAILS = [...projects]
  .sort((a, b) => Number(b.slug === OPENING_SLUG) - Number(a.slug === OPENING_SLUG))
  .flatMap((project) => project.portrait?.image ?? project.image ?? []);
/** How many projects the home page previews before pointing to Work. */
const PREVIEW_COUNT = 3;

/** Home: who Lwin is in one sentence, the projects' pictures shuffling full-bleed, a first look at the work, then on to Work. */
export default function HomePage() {
  return (
    <PageTransition>
      <Statement lead={site.name}>
        designs brand identities, logos and interfaces with a little of Myanmar&apos;s warmth — calm, clear and made with care.
      </Statement>
      <ImageBand images={THUMBNAILS} />
      <WorkGrid limit={PREVIEW_COUNT} />
    </PageTransition>
  );
}
