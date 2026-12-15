import type { MetadataRoute } from "next";
import { getProjects, getTechUsage } from "@/lib/projects";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/projects", "/experience", "/tech", "/blog", "/community", "/drum-machine", "/privacy-policy"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}` })),
    ...getProjects().map((p) => ({ url: `${site.url}/projects/${p.slug}` })),
    ...getTechUsage().map((t) => ({ url: `${site.url}/tech/${t.slug}` })),
  ];
}
