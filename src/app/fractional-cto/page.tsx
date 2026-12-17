import type { Metadata } from "next";
import Link from "next/link";
import { aiWork, ctoRoles, engagements, proof, services } from "../../../content/fractional";
import { site } from "@/lib/site";

const description = "Fractional and AI CTO for startups and growing businesses. Former CTO and co-owner at ICP Miami, Asoftio, HempTemps and more, and interim CTO at an AI platform.";

export const metadata: Metadata = {
  title: "Fractional CTO and AI CTO",
  description,
  alternates: { canonical: "/fractional-cto" },
  openGraph: { title: "Fractional CTO and AI CTO | Jonathan Sanchez", description, url: `${site.url}/fractional-cto` },
};

const kicker = "font-pixel text-2xl tracking-[0.15em] text-accent uppercase";
const h2 = "font-display text-[clamp(40px,5.5vw,92px)] leading-[0.95] font-extrabold tracking-[-0.04em]";

export default function FractionalCtoPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Fractional CTO",
    name: "Fractional CTO and AI CTO",
    description,
    url: `${site.url}/fractional-cto`,
    provider: { "@type": "Person", name: site.name, url: site.url, jobTitle: "Fractional CTO" },
  };

  return (
    <main id="main" className="px-pad pt-[14vh] pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <header>
        <p className={kicker}>Fractional CTO · AI CTO</p>
        <h1 className="mt-4 max-w-[12em] font-display text-[clamp(52px,8.6vw,150px)] leading-[0.9] font-extrabold tracking-[-0.045em]">
          A CTO when you need one<span className="text-accent">.</span>{" "}
          <span className="text-muted">Before you need a full-time one.</span>
        </h1>
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <p className="max-w-[30em] text-[clamp(19px,1.7vw,26px)] leading-snug lg:col-span-7">
            I&apos;ve been a CTO, an interim CTO and a business co-owner. I help startups and growing businesses make the technology calls that move the business, and build the team that ships them.
          </p>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <Link href="/#contact" className="rounded-full bg-accent px-6 py-3.5 font-semibold text-ink transition-transform hover:-translate-y-0.5 focus-visible:-translate-y-0.5">Start a conversation</Link>
            <Link href="/projects" className="rounded-full border-2 border-paper px-6 py-3 font-semibold transition-transform hover:-translate-y-0.5 focus-visible:-translate-y-0.5">See the work</Link>
          </div>
        </div>
      </header>

      <section aria-labelledby="roles" className="mt-[16vh]">
        <h2 id="roles" className={h2}>Companies I&apos;ve led technology for</h2>
        <ul className="mt-12 grid border-t border-line md:grid-cols-2">
          {ctoRoles.map((r) => (
            <li key={r.company} className="border-b border-line py-8 md:odd:pr-10 md:even:border-l md:even:pl-10">
              <p className="inline-block rounded-full bg-accent-2 px-3 py-1 text-xs font-semibold tracking-wider text-ink uppercase">{r.role}</p>
              <h3 className="mt-4 font-display text-[clamp(30px,3.2vw,52px)] leading-none font-extrabold tracking-[-0.03em]">
                {r.href ? <Link href={r.href} className="hover:text-accent">{r.company}</Link> : r.company}
              </h3>
              {r.about && <p className="mt-3 max-w-[34em] text-muted">{r.about}</p>}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="proof" className="mt-[14vh]">
        <h2 id="proof" className={kicker}>Results</h2>
        <ul className="mt-8 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {proof.map((p) => (
            <li key={p.value}>
              <p className="font-pixel text-[clamp(72px,8vw,128px)] leading-[0.85] font-bold text-accent">{p.value}</p>
              <p className="mt-4 max-w-[18em] text-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="ai" className="mt-[14vh] grid gap-10 lg:grid-cols-12">
        <h2 id="ai" className={`${h2} lg:col-span-5`}>AI, past the demo</h2>
        <ol className="grid gap-8 lg:col-span-7">
          {aiWork.map((a, i) => (
            <li key={a.title} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-line pt-6">
              <span aria-hidden className="font-pixel text-3xl text-accent-2">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="font-display text-[clamp(24px,2.4vw,36px)] leading-tight font-extrabold tracking-[-0.02em]">{a.title}</h3>
                <p className="mt-2 text-muted">{a.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {services.length > 0 && (
        <section aria-labelledby="help" className="mt-[14vh]">
          <h2 id="help" className={h2}>What I help with</h2>
          <ul className="mt-10 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <li key={s} className="flex gap-3 border-b border-line pb-4 text-lg">
                <span aria-hidden className="mt-2.5 size-2.5 shrink-0 bg-accent" />
                {s}
              </li>
            ))}
          </ul>
        </section>
      )}

      {engagements.length > 0 && (
        <section aria-labelledby="how" className="mt-[14vh]">
          <h2 id="how" className={h2}>How it works</h2>
          <ul className="mt-10 grid gap-8 md:grid-cols-3">
            {engagements.map((e) => (
              <li key={e.name} className="rounded-2xl border border-line bg-panel p-8">
                <h3 className="font-display text-3xl font-extrabold tracking-[-0.02em]">{e.name}</h3>
                <p className="mt-3 text-muted">{e.text}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="start" className="mt-[16vh] border-t border-line pt-14">
        <h2 id="start" className={h2}>
          Tell me what you&apos;re building<span className="text-accent">.</span>
        </h2>
        <p className="mt-5 max-w-[34em] text-lg text-muted">And where the team is stuck. I&apos;ll tell you honestly whether a fractional CTO is the right fit.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/#contact" className="rounded-full bg-accent px-6 py-3.5 font-semibold text-ink transition-transform hover:-translate-y-0.5 focus-visible:-translate-y-0.5">Start a conversation</Link>
          <a href="https://www.linkedin.com/in/jonathansanchez199/" rel="me noopener" className="rounded-full border-2 border-paper px-6 py-3 font-semibold transition-transform hover:-translate-y-0.5 focus-visible:-translate-y-0.5">Message me on LinkedIn</a>
        </div>
      </section>
    </main>
  );
}
