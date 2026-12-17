import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import Link from "next/link";
import { TECH_KINDS } from "../../../content/tech";
import { getProjects, getTechUsage } from "@/lib/projects";

export const metadata: Metadata = pageMeta({
  title: "Tech Stack: React Native, Next.js, Node.js",
  description: "The technologies Jonathan Sanchez builds with, from React Native and Next.js to Node.js, MongoDB and AWS, with every project that uses each one.",
  path: "/tech",
});

// Bigger type for technologies used in more projects
const size = (n: number) => (n >= 8 ? "text-[clamp(44px,6.5vw,104px)]" : n >= 4 ? "text-[clamp(36px,4.6vw,72px)]" : n >= 2 ? "text-[clamp(28px,3.2vw,48px)]" : "text-[clamp(22px,2.2vw,32px)]");

export default function TechPage() {
  const usage = getTechUsage();
  const total = getProjects().length;
  return (
    <main id="main" className="px-pad pt-[14vh] pb-24">
      <header className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <h1 className="font-display text-[clamp(72px,15vw,250px)] leading-[0.82] font-extrabold tracking-[-0.05em] lg:col-span-7">
          Tech<span className="text-accent">.</span>
        </h1>
        <p className="max-w-[26em] text-[clamp(18px,1.6vw,24px)] text-muted lg:col-span-5 lg:pb-4">
          <span className="text-paper">{usage.length} technologies across {total} projects.</span> Bigger means used more. Pick one to see what I built with it.
        </p>
      </header>

      <div className="mt-[10vh] grid gap-12">
        {TECH_KINDS.map((kind) => {
          const items = usage.filter((t) => t.kind === kind);
          if (!items.length) return null;
          return (
            <section key={kind} aria-labelledby={`k-${kind}`} className="grid gap-4 border-t border-line pt-6 md:grid-cols-[14rem_1fr]">
              <h2 id={`k-${kind}`} className="font-pixel text-2xl tracking-[0.15em] text-accent uppercase">{kind}</h2>
              <ul className="flex flex-wrap items-baseline gap-x-8 gap-y-2">
                {items.map((t) => (
                  <li key={t.slug}>
                    <Link href={`/tech/${t.slug}`} className={`group inline-flex items-baseline gap-2 font-display leading-[1.05] font-extrabold tracking-[-0.03em] hover:text-accent ${size(t.projects.length)}`}>
                      {t.name}
                      <sup className="font-sans text-base font-normal tracking-normal text-accent-2 tabular-nums">
                        {t.projects.length}
                        <span className="sr-only"> {t.projects.length === 1 ? "project" : "projects"}</span>
                      </sup>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </main>
  );
}
