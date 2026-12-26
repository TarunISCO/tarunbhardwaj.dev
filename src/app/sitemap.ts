import type { MetadataRoute } from "next";
import { publishedPosts } from "@/content/posts";
import { showResume } from "@/content/resume";
import { caseStudies, site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", "/services", "/writing", "/flagship", "/about", "/ask", ...(showResume ? ["/resume"] : [])].map((path) => ({
    url: `${site.url}${path}`,
  }));
  const work = caseStudies.map((c) => ({ url: `${site.url}/work/${c.slug}` }));
  const writing = publishedPosts().map((p) => ({ url: `${site.url}/writing/${p.slug}`, lastModified: p.date }));
  return [...pages, ...work, ...writing];
}
