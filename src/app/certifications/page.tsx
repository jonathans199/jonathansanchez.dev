import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs, pageMeta } from "@/lib/site";
import { sortedCertifications } from "../../../content/certifications";

export const metadata: Metadata = pageMeta({
  title: "Certifications: AWS, Microsoft, CompTIA, ITIL",
  description: "Jonathan Sanchez's certifications, including AWS Certified Developer – Associate and Cloud Practitioner, MCSA, CompTIA A+ and Network+, and ITIL.",
  path: "/certifications",
});

export default function CertificationsPage() {
  const issuers = new Set(sortedCertifications.map((c) => c.issuer)).size;
  return (
    <main id="main" className="px-pad pt-[14vh] pb-24">
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Experience", path: "/experience" }, { name: "Certifications" }])} />
      <header className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <h1 className="font-display text-[clamp(52px,10vw,180px)] leading-[0.84] font-extrabold tracking-[-0.05em] lg:col-span-8">
          Certifications<span className="text-accent">.</span>
        </h1>
        <p className="max-w-[24em] text-[clamp(18px,1.6vw,24px)] text-muted lg:col-span-4 lg:pb-3">
          <span className="text-paper">{sortedCertifications.length} certifications from {issuers} issuers.</span> Cloud, systems, networking and service management, and still adding.
        </p>
      </header>

      <ul className="mt-[10vh] grid border-t border-line md:grid-cols-2">
        {sortedCertifications.map((c) => (
          <li key={c.name} className="border-b border-line py-8 md:odd:pr-10 md:even:border-l md:even:pl-10">
            <p className="font-pixel text-xl tracking-[0.12em] text-accent uppercase">
              {c.issuer}
              {c.year ? <span className="text-accent-2"> · {c.year}</span> : null}
            </p>
            <h2 className="mt-2 font-display text-[clamp(26px,2.6vw,40px)] leading-tight font-extrabold tracking-[-0.02em]">{c.name}</h2>
            <p className="mt-3 max-w-[34em] text-muted">{c.about}</p>
            {c.url && (
              <a href={c.url} target="_blank" rel="noopener" className="mt-3 inline-block underline underline-offset-4 hover:text-accent focus-visible:text-accent">
                Verify <span aria-hidden>↗</span>
                <span className="sr-only"> {c.name} (opens in a new tab)</span>
              </a>
            )}
          </li>
        ))}
      </ul>

      <p className="mt-20 text-lg text-muted">
        See where they&apos;re put to work in <Link href="/experience" className="text-paper underline underline-offset-4 hover:text-accent">Experience</Link> and <Link href="/projects" className="text-paper underline underline-offset-4 hover:text-accent">Work</Link>.
      </p>
    </main>
  );
}
