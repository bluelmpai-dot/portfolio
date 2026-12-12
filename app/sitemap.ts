import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { PAGES, site } from "@/data/site";

/** Every page on the site, so Google can find them all: served at /sitemap.xml. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [...PAGES.map((page) => page.href), "/privacy"].map((path) => ({
    url: new URL(path, site.url).toString(),
    changeFrequency: "monthly" as const,
    priority: path === "/" ? 1 : 0.7,
  }));
  const work = projects.map((project) => ({
    url: new URL(`/work/${project.slug}`, site.url).toString(),
    changeFrequency: "yearly" as const,
    priority: 0.8,
  }));
  return [...pages, ...work];
}
