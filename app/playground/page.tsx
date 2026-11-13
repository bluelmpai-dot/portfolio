import type { Metadata } from "next";
import { PageTransition } from "@/components/shell/PageTransition";
import { Playground } from "@/components/Playground";

export const metadata: Metadata = {
  description: "Posters, icons and small experiments by Lwin Min Paing.",
};

export default function PlaygroundPage() {
  return (
    <PageTransition>
      <Playground />
    </PageTransition>
  );
}
