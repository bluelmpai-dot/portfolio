import { Hero } from "@/components/Hero";
import { SayHello, SkillsMarquee } from "@/components/HomeSections";
import { Intro } from "@/components/Intro";
import { Recognition } from "@/components/Recognition";
import { SectionIndex } from "@/components/SectionIndex";
import { WorkLoop } from "@/components/WorkLoop";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Recognition />
      <Intro />
      <WorkLoop />
      <SkillsMarquee />
      <SayHello />
      <SectionIndex />
    </>
  );
}
