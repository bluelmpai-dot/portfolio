import { Hero } from "@/components/Hero";
import { Recognition } from "@/components/Recognition";
import { WorkShowcase } from "@/components/WorkShowcase";
import { WorkIndex } from "@/components/WorkIndex";
import { Contact } from "@/components/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Recognition />
      <WorkShowcase />
      <WorkIndex />
      <Contact />
    </>
  );
}
