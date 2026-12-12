import type { MetadataRoute } from "next";
import { site } from "@/data/site";

/** Lets every search engine read the whole site and points them to the sitemap: served at /robots.txt. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", site.url).toString(),
  };
}
