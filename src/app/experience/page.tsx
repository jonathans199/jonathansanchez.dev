import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { experience, timeline } from "../../../content/experience";

export const metadata: Metadata = {
  title: "Experience",
  description: "Jonathan Sanchez's career from Carnival Cruise Lines to CTO and co-owner roles, City Furniture, Boca Code and CYPHER Learning, with a result for every role.",
  alternates: { canonical: "/experience" },
};

const years = Array.from({ length: timeline.to - timeline.from + 1 }, (_, i) => timeline.from + i);

// Other CTO roles Jonathan has confirmed; dates and results still to come
const moreCto = ["Bundle IQ (interim)"];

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
            <li key={j.company} className="grid gap-x-10 gap-y-4 border-b border-line py-8 md:grid-cols-[9rem_minmax(0,1fr)] lg:grid-cols-[9rem_minmax(0,1fr)_minmax(0,24rem)] lg:items-center">
              <p className="font-display text-xl text-muted tabular-nums">
                {j.start}
                <span aria-hidden> – </span>
                <span className="sr-only"> to </span>
                {j.end === "present" ? "Now" : j.end}
              </p>
              <div className="flex items-start gap-6">
                <div className="min-w-0 flex-1">
                <h2 className="font-display text-[clamp(30px,3.4vw,54px)] leading-[0.98] font-extrabold tracking-[-0.03em]">{j.company}</h2>
                <p className="mt-2 text-lg">
                  {j.role}
                  {j.cto && j.role !== "CTO" && <span className="ml-3 inline-block rounded-full bg-accent-2 px-2.5 py-0.5 align-middle text-xs font-semibold tracking-wider text-ink uppercase">{j.role.includes("CTO") ? "CTO" : "Owner"}</span>}
                </p>
                <p className="mt-2 max-w-[36em] text-muted">{j.result}</p>
                </div>
                {j.image && <Image src={j.image} alt={`${j.company}`} width={120} height={120} className="size-24 shrink-0 rounded-xl border border-line object-cover md:size-[120px]" />}
              </div>
              <div aria-hidden className="grid grid-cols-[repeat(22,1fr)] gap-[3px] md:col-start-2 lg:col-start-auto">
                {years.map((y) => (
                  <span key={y} className={`aspect-square rounded-[2px] ${y >= j.start && y <= end ? (j.cto ? "bg-accent-2" : "bg-accent") : "bg-panel"}`} />
                ))}
              </div>
            </li>
          );
        })}
      </ol>

      <section aria-labelledby="more-cto" className="mt-20 grid gap-6 md:grid-cols-[9rem_minmax(0,1fr)] md:gap-x-10">
        <h2 id="more-cto" className="font-pixel text-2xl tracking-[0.15em] text-accent uppercase">Also CTO</h2>
        <ul className="flex flex-wrap gap-x-8 gap-y-2">
          {moreCto.map((c) => (
            <li key={c} className="font-display text-[clamp(28px,3vw,44px)] font-extrabold tracking-[-0.03em]">{c}</li>
          ))}
        </ul>
      </section>

      <p className="mt-20 text-lg text-muted">
        See what came out of these roles in <Link href="/projects" className="text-paper underline underline-offset-4 hover:text-accent">Work</Link>.
      </p>
    </main>
  );
}
