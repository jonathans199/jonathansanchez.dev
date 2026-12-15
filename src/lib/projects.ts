import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { z } from "zod";
import { tech as techList, type Tech } from "../../content/tech";

export const PROJECT_TYPES = ["Mobile app", "Web app", "E-commerce", "Website", "Open source", "Design"] as const;
export type ProjectType = (typeof PROJECT_TYPES)[number];

const DIR = path.join(process.cwd(), "content/projects");
const PUBLIC = path.join(process.cwd(), "public");

const schema = z.strictObject({
  title: z.string().min(1),
  tagline: z.string().optional(),
  year: z.number().int().min(1995).max(2100).optional(),
  type: z.enum(PROJECT_TYPES),
  role: z.string().optional(),
  collaboration: z.boolean().optional(),
  partner: z.string().optional(),
  summary: z.string().min(20),
  tech: z.array(z.string().min(1)).min(1),
  image: z.string().startsWith("/").optional(),
  features: z.array(z.string()).optional(),
  links: z
    .strictObject({ live: z.url(), ios: z.url(), android: z.url(), github: z.url(), npm: z.url() })
    .partial()
    .optional(),
  privateCode: z.boolean().optional(),
  featured: z.number().int().positive().optional(),
});

export type Project = z.infer<typeof schema> & { slug: string; html: string };

let cache: Project[] | null = null;

/** All projects, newest first; fails the build with a clear message if a file is invalid. */
export function getProjects(): Project[] {
  if (cache && process.env.NODE_ENV === "production") return cache; // dev re-reads so edits show without a restart
  const files = fs.readdirSync(DIR).filter((f) => f.endsWith(".md"));
  const list = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const { data, content } = matter(fs.readFileSync(path.join(DIR, file), "utf8"));
    const parsed = schema.safeParse(data);
    if (!parsed.success) throw new Error(`content/projects/${file}: ${z.prettifyError(parsed.error)}`);
    const p = parsed.data;
    if (p.image && !fs.existsSync(path.join(PUBLIC, p.image))) throw new Error(`content/projects/${file}: image not found in public${p.image}`);
    return { ...p, slug, html: marked.parse(content.trim(), { async: false }) };
  });
  list.sort((a, b) => (b.year ?? 0) - (a.year ?? 0) || Number(!!b.featured) - Number(!!a.featured) || a.title.localeCompare(b.title));
  cache = list;
  return list;
}

export function getProject(slug: string) {
  return getProjects().find((p) => p.slug === slug);
}

const byName = new Map(techList.map((t) => [t.name, t]));
export const findTech = (name: string): Tech | undefined => byName.get(name);
export const getTechBySlug = (slug: string) => techList.find((t) => t.slug === slug);

/** Registered technologies with the projects that use them, most used first. */
export function getTechUsage() {
  const projects = getProjects();
  return techList
    .map((t) => ({ ...t, projects: projects.filter((p) => p.tech.includes(t.name)) }))
    .filter((t) => t.projects.length > 0)
    .sort((a, b) => b.projects.length - a.projects.length || a.name.localeCompare(b.name));
}

export function yearRange(projects: Project[]) {
  const years = projects.map((p) => p.year).filter((y): y is number => !!y);
  return years.length ? [Math.min(...years), Math.max(...years)] : null;
}
