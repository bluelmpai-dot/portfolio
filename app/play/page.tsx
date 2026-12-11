import type { Metadata } from "next";
import { PageTransition } from "@/components/shell/PageTransition";
import { PlayGrid } from "@/components/site/PlayGrid";
import { Statement } from "@/components/site/Statement";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `Play · ${site.name}`,
  description: `Posters, icons and small experiments by ${site.name}, made for the joy of it.`,
};

/** Play: an opening line, then the posters and experiments; any of them opens large. */
export default function PlayPage() {
  return (
    <PageTransition>
      <Statement lead="Play.">Posters, icons and small experiments — the things I make when nobody asked.</Statement>
      <PlayGrid showHead={false} />
    </PageTransition>
  );
}
