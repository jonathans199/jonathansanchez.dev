import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import Link from "next/link";
import { ArchiveRow, typeKey } from "@/components/projects/ArchiveRow";
import { Cover } from "@/components/projects/Cover";
import { ProjectLinks } from "@/components/projects/ProjectLinks";
import { TechPill } from "@/components/projects/TechPill";
import { TypeFilter } from "@/components/projects/TypeFilter";
import { PROJECT_TYPES, getProjects, yearRange } from "@/lib/projects";

export const metadata: Metadata = pageMeta({
  title: "Work: Apps and Platforms I Built and Led",
  description: "Mobile apps, web platforms, e-commerce and open source built or led by Jonathan Sanchez, with the technology behind each one.",
  path: "/projects",
});

export default function ProjectsPage() {
  const projects = getProjects();
  const featured = projects.filter((p) => p.featured).sort((a, b) => a.featured! - b.featured!);
  const range = yearRange(projects);
  const counts = PROJECT_TYPES.map((t) => ({ key: typeKey(t), label: t, count: projects.filter((p) => p.type === t).length })).filter((o) => o.count);

  return (
    <main id="main" className="px-pad pt-[14vh] pb-24">
      <header className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <h1 className="font-display text-[clamp(72px,15vw,250px)] leading-[0.82] font-extrabold tracking-[-0.05em] lg:col-span-7">
          Work<span className="text-accent">.</span>
        </h1>
        <p className="max-w-[26em] text-[clamp(18px,1.6vw,24px)] text-muted lg:col-span-5 lg:pb-4">
          <span className="text-paper">{projects.length} apps, platforms and sites</span>
          {range && ` from ${range[0]} to ${range[1]}`}: mobile apps in the stores, e-commerce, workforce software and open source.
        </p>
      </header>

      <section aria-labelledby="selected" className="mt-[12vh]">
        <h2 id="selected" className="mb-10 font-pixel text-2xl tracking-[0.2em] text-accent uppercase">Selected</h2>
        <ol className="grid gap-[10vh]">
          {featured.map((p, i) => (
            <li key={p.slug} className="group relative grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
              <div className={`relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-panel lg:col-span-7 ${i % 2 ? "lg:order-2 lg:col-start-6" : ""}`}>
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none">
                  <Cover src={p.image} title={p.title} sizes="(min-width: 1024px) 58vw, 100vw" priority={i === 0} />
                </div>
              </div>
              <div className={`lg:col-span-5 ${i % 2 ? "lg:order-1 lg:col-start-1 lg:row-start-1" : ""}`}>
                <p className="font-pixel text-[clamp(56px,6vw,96px)] leading-none font-bold text-accent-2" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className="mt-4 text-sm tracking-wide text-muted uppercase">
                  {p.year} · {p.type}
                </p>
                <h3 className="mt-2 font-display text-[clamp(36px,4.4vw,72px)] leading-[0.95] font-extrabold tracking-[-0.03em]">
                  <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0 group-hover:text-accent">
                    {p.title}
                  </Link>
                </h3>
                {p.tagline && <p className="mt-2 text-xl text-paper/80">{p.tagline}</p>}
                <p className="mt-4 max-w-[34em] text-muted">{p.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {p.tech.slice(0, 5).map((t) => (
                    <li key={t}><TechPill name={t} /></li>
                  ))}
                </ul>
                <div className="mt-5"><ProjectLinks links={p.links} /></div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="everything" className="mt-[16vh]">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 id="everything" className="font-display text-[clamp(44px,6vw,96px)] leading-none font-extrabold tracking-[-0.04em]">Everything</h2>
          <div className="flex gap-6">
            <Link href="/collaborations" className="text-muted underline-offset-4 hover:text-accent hover:underline">Collaborations →</Link>
            <Link href="/tech" className="text-muted underline-offset-4 hover:text-accent hover:underline">Browse by technology →</Link>
          </div>
        </div>
        <TypeFilter options={counts} total={projects.length} collabs={projects.filter((p) => p.collaboration).length}>
          <ul data-archive className="border-t border-line">
            {projects.map((p) => (
              <ArchiveRow key={p.slug} p={p} />
            ))}
          </ul>
        </TypeFilter>
      </section>
    </main>
  );
}
