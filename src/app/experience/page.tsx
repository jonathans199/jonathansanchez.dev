import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import Link from "next/link";
import { experience, timeline } from "../../../content/experience";
import { sortedCertifications } from "../../../content/certifications";

export const metadata: Metadata = pageMeta({
  title: "CTO and Engineering Leadership Experience",
  description: "Two decades in software: CTO and co-owner roles, AI Lead Advocate at City Furniture, mentor to 150+ engineers, and lead engineer at CYPHER Learning.",
  path: "/experience",
});

const years = Array.from({ length: timeline.to - timeline.from + 1 }, (_, i) => timeline.from + i);


export default function ExperiencePage() {
  const cto = experience.filter((j) => j.role.includes("CTO")).length;
  const owner = experience.filter((j) => /owner/i.test(j.role)).length;
  return (
    <main id="main" className="px-pad pt-[14vh] pb-24">
      <header className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <h1 className="font-display text-[clamp(60px,12vw,210px)] leading-[0.84] font-extrabold tracking-[-0.05em] lg:col-span-8">
          Experience<span className="text-accent">.</span>
        </h1>
        <p className="max-w-[24em] text-[clamp(18px,1.6vw,24px)] text-muted lg:col-span-4 lg:pb-3">
          <span className="text-paper">
            {timeline.from} to today. {experience.length} roles, {cto} as CTO, {owner} as a business co-owner.
          </span>{" "}
          Every lit square is a year on the job.
        </p>
      </header>

      <ol className="mt-[10vh] border-t border-line">
        {experience.map((j) => {
          const end = j.end === "present" ? timeline.to : j.end;
          return (
            <li key={j.company} className="grid gap-x-10 gap-y-4 border-b border-line py-8 md:grid-cols-[9rem_minmax(0,1fr)] lg:grid-cols-[9rem_minmax(0,1fr)_minmax(0,24rem)] lg:items-start">
              <p className="font-display text-xl text-muted tabular-nums lg:pt-4">
                {j.start}
                <span aria-hidden> – </span>
                <span className="sr-only"> to </span>
                {j.end === "present" ? "Now" : j.end}
              </p>
              <div>
                <h2 className="font-display text-[clamp(30px,3.4vw,54px)] leading-[0.98] font-extrabold tracking-[-0.03em]">{j.company}</h2>
                <p className="mt-2 text-lg">
                  {j.role}
                  {j.cto && j.role !== "CTO" && <span className="ml-3 inline-block rounded-full bg-accent-2 px-2.5 py-0.5 align-middle text-xs font-semibold tracking-wider text-ink uppercase">{j.role.includes("CTO") ? "CTO" : "Owner"}</span>}
                </p>
                <p className="mt-2 max-w-[36em] text-muted">{j.result}</p>
                {j.highlights && (
                  <ul className="mt-4 grid max-w-[40em] gap-2 text-[15px] text-muted/90">
                    {j.highlights.map((h) => (
                      <li key={h} className="flex gap-3">
                        <span aria-hidden className="mt-[0.55em] size-1.5 shrink-0 bg-accent" />
                        {h}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div aria-hidden className="grid grid-cols-[repeat(22,1fr)] gap-[3px] md:col-start-2 lg:col-start-auto lg:pt-6">
                {years.map((y) => (
                  <span key={y} className={`aspect-square rounded-[2px] ${y >= j.start && y <= end ? (j.cto ? "bg-accent-2" : "bg-accent") : "bg-panel"}`} />
                ))}
              </div>
            </li>
          );
        })}
      </ol>

      {/* Concurrent CTO roles are named only on /cto-experience, never with dates */}
      <section aria-labelledby="cto-roles" className="mt-20 grid gap-6 md:grid-cols-[9rem_minmax(0,1fr)] md:gap-x-10">
        <h2 id="cto-roles" className="font-pixel text-2xl leading-tight tracking-[0.15em] text-accent uppercase">CTO roles</h2>
        <div>
          <p className="max-w-[22em] font-display text-[clamp(28px,3vw,44px)] leading-[1.05] font-extrabold tracking-[-0.03em]">
            Hands-on technology leadership for startups and growing businesses.
          </p>
          <p className="mt-4 max-w-[36em] text-lg text-muted">
            <Link href="/cto-experience" className="text-paper underline underline-offset-4 hover:text-accent">See the companies and results</Link>.
          </p>
        </div>
      </section>

      <section aria-labelledby="certs" className="mt-20 grid gap-6 md:grid-cols-[9rem_minmax(0,1fr)] md:gap-x-10">
        <h2 id="certs" className="font-pixel text-2xl leading-tight tracking-[0.15em] text-accent uppercase">Certifications</h2>
        <ul className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-3">
          {sortedCertifications.map((c) => (
            <li key={c.name} className="border-b border-line py-5 sm:pr-8">
              <p className="text-sm text-muted">{c.issuer}{c.year ? <span className="font-pixel text-base tracking-[0.1em] text-accent-2"> · {c.year}</span> : null}</p>
              <h3 className="mt-1 font-display text-xl leading-tight font-extrabold tracking-[-0.01em]">{c.name}</h3>
              {c.url && (
                <a href={c.url} target="_blank" rel="noopener" className="mt-2 inline-block text-sm underline underline-offset-4 hover:text-accent focus-visible:text-accent">
                  Verify <span aria-hidden>↗</span><span className="sr-only"> {c.name} (opens in a new tab)</span>
                </a>
              )}
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-20 text-lg text-muted">
        See what came out of these roles in <Link href="/projects" className="text-paper underline underline-offset-4 hover:text-accent">Work</Link>.
      </p>
    </main>
  );
}
