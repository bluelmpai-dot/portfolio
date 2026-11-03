import { Hero } from "@/components/Hero";
import { BookingCta, Intro, PlaygroundTeaser, Process } from "@/components/HomeSections";
import { Recognition } from "@/components/Recognition";
import { WorkShowcase } from "@/components/WorkShowcase";
import { WorkIndex } from "@/components/WorkIndex";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <Recognition />
      <WorkShowcase />
      <WorkIndex />
      <Process />
      <PlaygroundTeaser />
      <BookingCta />
    </>
  );
}
