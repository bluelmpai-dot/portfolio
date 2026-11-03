import { Hero } from "@/components/Hero";
import { BookingCta, Intro } from "@/components/HomeSections";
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
      <BookingCta />
    </>
  );
}
