import { Hero } from "@/components/Hero";
import { Recognition } from "@/components/Recognition";
import { FeaturedCarousel } from "@/components/FeaturedCarousel";
import { WorkIndex } from "@/components/WorkIndex";
import { Shots } from "@/components/Shots";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Recognition />
      <FeaturedCarousel />
      <WorkIndex />
      <Shots />
      <About />
      <Contact />
    </>
  );
}
