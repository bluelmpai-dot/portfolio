import { Backdrop } from "@/components/Backdrop";
import { Hero } from "@/components/Hero";
import { SayHello, SkillsMarquee } from "@/components/HomeSections";
import { Intro } from "@/components/Intro";
import { Recognition } from "@/components/Recognition";
import { WorkLoop } from "@/components/WorkLoop";

export default function HomePage() {
  return (
    <div data-scroll-axis="x">
      <Backdrop />
      <Hero />
      <Recognition />
      <Intro />
      <WorkLoop />
      <SkillsMarquee />
      <SayHello />
    </div>
  );
}
