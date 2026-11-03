import { Hero } from "@/components/Hero";
import { SayHello } from "@/components/HomeSections";
import { Recognition } from "@/components/Recognition";
import { WorkShowcase } from "@/components/WorkShowcase";
import { WorkIndex } from "@/components/WorkIndex";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Recognition />
      <WorkShowcase />
      <WorkIndex />
      <SayHello />
    </>
  );
}
