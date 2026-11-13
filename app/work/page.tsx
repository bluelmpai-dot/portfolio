import type { Metadata } from "next";
import { PageTransition } from "@/components/shell/PageTransition";
import { WorksIndex } from "@/components/works/WorksIndex";

export const metadata: Metadata = {
  title: "Works · Lwin Min Paing",
  description: "Selected projects by Lwin Min Paing: brand identities, apps and illustration.",
};

export default function ProjectsPage() {
  return (
    <PageTransition>
      <WorksIndex />
    </PageTransition>
  );
}
