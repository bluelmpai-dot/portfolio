import type { Metadata } from "next";
import { ProjectStack } from "@/components/ProjectStack";

export const metadata: Metadata = {
  description: "Selected projects by Lwin Min Paing: brand identities, apps and illustration.",
};

export default function ProjectsPage() {
  return <ProjectStack />;
}
