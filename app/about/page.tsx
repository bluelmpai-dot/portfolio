import type { Metadata } from "next";
import { About } from "@/components/About";

export const metadata: Metadata = {
  description: "About Lwin Min Paing, a design student from Myanmar at Multimedia University, Cyberjaya.",
};

export default function AboutPage() {
  return <About />;
}
