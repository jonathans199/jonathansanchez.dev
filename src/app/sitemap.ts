import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/blog";
import { getProjects, getTechUsage } from "@/lib/projects";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // Pages without their own date use the build date so search engines recrawl after each release
  const built = new Date();
  const pages = ["", "/projects", "/experience", "/certifications", "/cto-experience", "/tech", "/collaborations", "/blog", "/community", "/drum-machine", "/privacy-policy"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, lastModified: built })),
    ...getProjects().map((p) => ({ url: `${site.url}/projects/${p.slug}`, lastModified: built })),
    ...getTechUsage().map((t) => ({ url: `${site.url}/tech/${t.slug}`, lastModified: built })),
    ...getPosts().map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.date })),
  ];
}
