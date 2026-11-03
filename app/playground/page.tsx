import type { Metadata } from "next";
import { Playground } from "@/components/Playground";

export const metadata: Metadata = {
  title: "Playground",
  description: "Posters, icons and small experiments by Lwin Min Paing.",
};

export default function PlaygroundPage() {
  return <Playground />;
}
