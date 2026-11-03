import type { Metadata } from "next";
import { About } from "@/components/About";

export const metadata: Metadata = {
  title: "About",
  description: "About Lwin Min Paing, a brand and UI designer from Myanmar.",
};

export default function AboutPage() {
  return <About />;
}
