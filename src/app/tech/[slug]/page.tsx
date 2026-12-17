import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchiveRow } from "@/components/projects/ArchiveRow";
import { TechIcon } from "@/components/projects/TechIcon";
import { findTech, getTechUsage, yearRange } from "@/lib/projects";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs, pageMeta } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getTechUsage().map((t) => ({ slug: t.slug }));
}

const find = (slug: string) => getTechUsage().find((t) => t.slug === slug);

export async function generateMetadata({ params }: PageProps<"/tech/[slug]">): Promise<Metadata> {
  const t = find((await params).slug);
  if (!t) return {};
  const n = t.projects.length;
  return pageMeta({ title: `${t.name} projects`, description: `${n} ${n === 1 ? "project" : "projects"} Jonathan Sanchez built with ${t.name}: ${t.projects.slice(0, 4).map((p) => p.title).join(", ")}.`, path: `/tech/${t.slug}` });
}

export default async function TechDetailPage({ params }: PageProps<"/tech/[slug]">) {
  const t = find((await params).slug);
  if (!t) notFound();
  const range = yearRange(t.projects);

  // Technologies most often used alongside this one
  const pairs = new Map<string, number>();
  for (const p of t.projects) for (const o of p.tech) if (o !== t.name && findTech(o)) pairs.set(o, (pairs.get(o) ?? 0) + 1);
  const paired = [...pairs].sort((a, b) => b[1] - a[1]).slice(0, 6);

  return (
    <main id="main" className="px-pad pt-[13vh] pb-24">
      <JsonLd data={breadcrumbs([{ name: "Tech", path: "/tech" }, { name: t.name }])} />
      <nav aria-label="Breadcrumb" className="text-muted">
        <Link href="/tech" className="hover:text-accent">Tech</Link> <span aria-hidden>/</span> {t.kind}
      </nav>
      <header className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <TechIcon src={t.icon} className="mb-6 size-16 text-accent md:size-20" />
          <h1 className="font-display text-[clamp(52px,10vw,170px)] leading-[0.86] font-extrabold tracking-[-0.045em]">{t.name}</h1>
        </div>
        <p className="text-[clamp(18px,1.6vw,24px)] text-muted lg:col-span-4 lg:pb-3">
          <span className="text-paper">
            Used in {t.projects.length} {t.projects.length === 1 ? "project" : "projects"}
          </span>
          {range && (range[0] === range[1] ? ` in ${range[0]}` : ` from ${range[0]} to ${range[1]}`)}.
        </p>
      </header>

      <h2 className="sr-only">Projects</h2>
      <ul className="mt-14 border-t border-line">
        {t.projects.map((p) => (
          <ArchiveRow key={p.slug} p={p} />
        ))}
      </ul>

      {paired.length > 0 && (
        <section aria-labelledby="paired" className="mt-20">
          <h2 id="paired" className="font-pixel text-2xl tracking-[0.15em] text-accent uppercase">Often paired with</h2>
          <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
            {paired.map(([name, n]) => (
              <li key={name}>
                <Link href={`/tech/${findTech(name)!.slug}`} className="font-display text-[clamp(28px,3vw,44px)] font-extrabold tracking-[-0.03em] hover:text-accent">
                  {name}
                  <sup className="ml-1 font-sans text-base font-normal tracking-normal text-accent-2 tabular-nums">{n}</sup>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
