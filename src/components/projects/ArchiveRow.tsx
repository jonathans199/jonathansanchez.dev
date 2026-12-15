import Link from "next/link";
import type { Project } from "@/lib/projects";
import { Cover } from "./Cover";
import { ProjectLinks } from "./ProjectLinks";
import { TechPill } from "./TechPill";

export const typeKey = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export type ArchiveItem = Pick<Project, "slug" | "title" | "tagline" | "year" | "type" | "tech" | "image" | "links" | "role" | "collaboration" | "partner">;

// One row of the project archive; the title link covers the row, inner links sit above it
export function ArchiveRow({ p }: { p: ArchiveItem }) {
  return (
    <li data-type={typeKey(p.type)} data-collab={p.collaboration || undefined} className="group relative grid grid-cols-[3.5rem_1fr] gap-x-4 gap-y-3 border-b border-line px-2 py-5 transition-colors hover:bg-panel md:grid-cols-[4.5rem_7rem_minmax(0,1.4fr)_9rem_minmax(0,1.3fr)_10rem] md:items-center md:px-4">
      <span className="font-display text-lg text-muted tabular-nums">{p.year ?? "—"}</span>
      <div className="relative hidden aspect-[16/10] overflow-hidden rounded-md bg-panel md:block">
        <Cover src={p.image} title={p.title} sizes="112px" />
      </div>
      <div className="min-w-0">
        <h3 className="font-display text-xl leading-tight font-bold md:text-2xl">
          <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0 group-hover:text-accent">
            {p.title}
          </Link>
        </h3>
        {p.tagline && <p className="mt-1 text-muted">{p.tagline}</p>}
      </div>
      <p className="col-start-2 text-sm text-muted md:col-start-auto">
        {p.type}
        {p.role && ` · ${p.role}`}
        {p.collaboration && <span className="block text-accent-2">Collaboration{p.partner && ` with ${p.partner}`}</span>}
      </p>
      <ul className="col-start-2 flex flex-wrap gap-1.5 md:col-start-auto">
        {p.tech.slice(0, 4).map((t) => (
          <li key={t}><TechPill name={t} /></li>
        ))}
        {p.tech.length > 4 && <li className="self-center px-1 text-sm text-muted">+{p.tech.length - 4}</li>}
      </ul>
      <div className="col-start-2 md:col-start-auto">
        <ProjectLinks links={p.links} />
      </div>
    </li>
  );
}
