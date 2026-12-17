import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cover } from "@/components/projects/Cover";
import { ProjectLinks } from "@/components/projects/ProjectLinks";
import { TechPill } from "@/components/projects/TechPill";
import { getProject, getProjects } from "@/lib/projects";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs, pageMeta, personId, site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  const title = p.tagline ? `${p.title}: ${p.tagline}` : p.title;
  return pageMeta({ title, description: p.summary, path: `/projects/${p.slug}`, image: p.image });
}

const SOFTWARE = new Set(["Mobile app", "Web app", "Open source", "E-commerce"]);

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const all = getProjects();
  const next = all[(all.indexOf(p) + 1) % all.length];
  const os = [p.links?.ios && "iOS", p.links?.android && "Android"].filter(Boolean).join(", ");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": SOFTWARE.has(p.type) ? "SoftwareApplication" : "CreativeWork",
    name: p.title,
    description: p.summary,
    url: `${site.url}/projects/${p.slug}`,
    ...(p.image && { image: `${site.url}${p.image}` }),
    ...(p.year && { dateCreated: String(p.year) }),
    ...(SOFTWARE.has(p.type) && { applicationCategory: p.type === "Mobile app" ? "MobileApplication" : "WebApplication" }),
    ...(os && { operatingSystem: os }),
    ...(p.links?.live && { sameAs: p.links.live }),
    author: { "@type": "Person", "@id": personId, name: site.name, url: site.url },
  };

  return (
    <main id="main" className="px-pad pt-[13vh] pb-24">
      <JsonLd data={jsonLd} />
      <JsonLd data={breadcrumbs([{ name: "Work", path: "/projects" }, { name: p.title }])} />
      <nav aria-label="Breadcrumb" className="text-muted">
        <Link href="/projects" className="hover:text-accent">Work</Link> <span aria-hidden>/</span> {p.type}
      </nav>

      <header className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="font-pixel text-2xl tracking-[0.15em] text-accent uppercase">{[p.year, p.type, p.role, p.collaboration && "Collaboration"].filter(Boolean).join(" · ")}</p>
          <h1 className="mt-3 font-display text-[clamp(52px,9vw,150px)] leading-[0.88] font-extrabold tracking-[-0.045em]">{p.title}</h1>
          {p.tagline && <p className="mt-4 text-[clamp(20px,2vw,30px)] text-paper/80">{p.tagline}</p>}
        </div>
        <div className="lg:col-span-4 lg:justify-self-end">
          <ProjectLinks links={p.links} size="lg" />
        </div>
      </header>

      <figure className="relative mt-12 aspect-[16/9] overflow-hidden rounded-2xl border border-line bg-panel">
        <div className="absolute inset-4 md:inset-8">
          <Cover src={p.image} title={p.title} alt={`${p.title} screenshot`} sizes="100vw" fit="contain" priority />
        </div>
      </figure>

      <div className="mt-16 grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-[clamp(20px,1.9vw,28px)] leading-snug">{p.summary}</p>
          {p.html && (
            <div
              className="mt-8 text-lg text-muted [&_a]:text-accent [&_a]:underline [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-3xl [&_h2]:font-bold [&_h2]:text-paper [&_li]:mt-1 [&_p]:mt-5 [&_ul]:list-disc [&_ul]:pl-6"
              dangerouslySetInnerHTML={{ __html: p.html }}
            />
          )}
        </div>
        <aside className="lg:sticky lg:top-24 lg:col-span-4 lg:col-start-9 lg:self-start">
          <dl className="grid grid-cols-2 gap-6 border-y border-line py-6">
            {p.year && (<div><dt className="text-sm text-muted">Year</dt><dd className="mt-1 font-display text-2xl tabular-nums">{p.year}</dd></div>)}
            <div><dt className="text-sm text-muted">Type</dt><dd className="mt-1 font-display text-2xl">{p.type}</dd></div>
            {p.role && (<div><dt className="text-sm text-muted">Role</dt><dd className="mt-1 font-display text-2xl">{p.role}</dd></div>)}
            {p.collaboration && (<div><dt className="text-sm text-muted">Team</dt><dd className="mt-1 font-display text-2xl"><Link href="/collaborations" className="hover:text-accent">{p.partner ? `With ${p.partner}` : "Collaboration"}</Link></dd></div>)}
            <div><dt className="text-sm text-muted">Code</dt><dd className="mt-1 font-display text-2xl">{p.links?.github ? "Public" : p.privateCode ? "Private" : "Not listed"}</dd></div>
          </dl>
          <h2 className="mt-8 mb-3 text-sm text-muted">Built with</h2>
          <ul className="flex flex-wrap gap-1.5">
            {p.tech.map((t) => (
              <li key={t}><TechPill name={t} /></li>
            ))}
          </ul>
        </aside>
      </div>

      {p.features && p.features.length > 0 && (
        <section aria-labelledby="features" className="mt-24">
          <h2 id="features" className="font-display text-[clamp(36px,4.5vw,72px)] leading-none font-extrabold tracking-[-0.03em]">What it does</h2>
          <ul className="mt-10 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {p.features.map((f) => (
              <li key={f} className="flex gap-3 border-b border-line pb-4">
                <span aria-hidden className="mt-2 size-2.5 shrink-0 bg-accent" />
                {f}
              </li>
            ))}
          </ul>
        </section>
      )}

      <nav aria-label="Next project" className="mt-28 border-t border-line pt-10">
        <Link href={`/projects/${next.slug}`} className="group block">
          <span className="text-muted">Next project</span>
          <span className="mt-2 block font-display text-[clamp(40px,7vw,120px)] leading-none font-extrabold tracking-[-0.04em] group-hover:text-accent">
            {next.title} <span aria-hidden>→</span>
          </span>
        </Link>
      </nav>
    </main>
  );
}
