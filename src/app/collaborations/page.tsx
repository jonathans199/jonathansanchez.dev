import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import Link from "next/link";
import { ArchiveRow } from "@/components/projects/ArchiveRow";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = pageMeta({
  title: "Collaborations",
  description: "Apps and platforms Jonathan Sanchez built with other teams, agencies and founders, from race tracking and rentals to e-commerce and mobile apps.",
  path: "/collaborations",
});

export default function CollaborationsPage() {
  const list = getProjects().filter((p) => p.collaboration);
  return (
    <main id="main" className="px-pad pt-[14vh] pb-24">
      <header className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <h1 className="font-display text-[clamp(46px,9.4vw,168px)] leading-[0.85] font-extrabold tracking-[-0.05em] lg:col-span-9">
          Collabo&shy;rations<span className="text-accent">.</span>
        </h1>
        <p className="max-w-[26em] text-[clamp(18px,1.6vw,24px)] text-muted lg:col-span-3 lg:pb-3">
          <span className="text-paper">{list.length} projects built with other teams.</span> Shared repos, shared launches. <Link href="/projects" className="text-paper underline underline-offset-4 hover:text-accent">See all work</Link>.
        </p>
      </header>
      <h2 className="sr-only">Projects</h2>
      <ul className="mt-14 border-t border-line">
        {list.map((p) => (
          <ArchiveRow key={p.slug} p={p} />
        ))}
      </ul>
    </main>
  );
}
