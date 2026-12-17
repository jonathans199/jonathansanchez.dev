import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Metadata } from "next";
import { experience, timeline } from "../../content/experience";
import { CaseArt, type ArtName } from "@/components/home/CaseArt";
import { Career } from "@/components/home/Career";
import { HeroPads } from "@/components/home/HeroPads";
import { Proof, type Stat } from "@/components/home/Proof";
import { Belt } from "@/components/home/Belt";
import { Wordmark } from "@/components/home/Wordmark";
import { ContactForm } from "@/components/contact/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { personId, site } from "@/lib/site";

const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen"];
const trackWord = (n: number) => WORDS[n] ?? String(n);

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Who Jonathan is, for search engines and AI answers; employer left out on purpose
const profile = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, publisher: { "@id": personId } },
    { "@type": "ProfilePage", "@id": `${site.url}/#profile`, url: site.url, mainEntity: { "@id": personId } },
    {
      "@type": "Person",
      "@id": personId,
      name: site.name,
      url: site.url,
      image: `${site.url}/img/portrait-cut.webp`,
      jobTitle: "Engineering leader",
      description: site.description,
      knowsAbout: ["Engineering leadership", "Agentic engineering", "AI agents", "AI product development", "Retrieval-augmented generation", "LangChain", "React Native", "Next.js", "Node.js", "TypeScript", "AWS", "Product information management", "E-commerce"],
      hasCredential: certifications.map((c) => ({ "@type": "EducationalOccupationalCredential", name: c.name, recognizedBy: { "@type": "Organization", name: c.issuer } })),
      knowsLanguage: ["English", "Spanish"],
      sameAs: site.social.map((s) => s.href),
    },
  ],
};
import { certifications } from "../../content/certifications";
import "./home.css";

const stats: Stat[] = [
  { from: 0, to: 2, fmt: "millions", caption: <>Monthly users on CYPHER Learning, an AI learning platform. <br />I lead a team of 10 across the US, Romania and India.</> },
  { from: 500, to: 3000, fmt: "money", caption: <>Annual sales at ICP, up from under $500K. <br />Co-owner and CTO.</> },
  { from: 0, to: 60, fmt: "pct", caption: <>Online sales growth at City Furniture, <br />helped by the catalog platform I led.</> },
  { from: 0, to: 150, fmt: "plus", caption: <>Engineers mentored at Boca Code, <br />across 12 cohorts.</> },
];

const cases: { art: ArtName; title: ReactNode; label: string; text: string; href: string }[] = [
  { art: "search", title: "Ten AI agents for a law firm", label: "McCready Law AI agents", text: "A case assistant, call summaries and eight agents that draft demand letters, lien letters and case reviews, each checked by an attorney.", href: "/projects/mccready-law-ai-agents" },
  { art: "double", title: <>Twice the catalog, <br />half the time</>, label: "City Furniture", text: "Led the Akeneo PIM rollout at City Furniture. Product enrichment time fell 50% while the catalog doubled.", href: "/projects" },
  { art: "shifts", title: "A workforce, in sync", label: "HempTemps", text: "CTO of HempTemps. Set the platform strategy, built the product, and hired and mentored the team behind it.", href: "/projects/hemptemps-employment-platform" },
];

const life = ["Rosita, the motorcycle", "Cielo, the Maltese", "Boating", "Woodworking", "Volleyball", "Former restaurant owner", "Traveling", "Learning Portuguese"];

export default function Home() {
  return (
    <main id="main" className="home">
      <JsonLd data={profile} />
      <section className="hero">
        <HeroPads />
        <h1>
          <span className="lead">Jonathan Sanchez is an engineer who</span>{" "}
          <span className="big back">
            <span>leads</span> <span>teams</span>
          </span>{" "}
          <span className="big front">
            <span className="sr-only">and </span>ships with <em>AI agents</em>.
          </span>
        </h1>
        <Image
          className="me"
          src="/img/portrait-cut.webp"
          width={1086}
          height={1448}
          alt="Jonathan Sanchez in a dark coat, looking to the side"
          sizes="(max-width: 800px) 92vw, (max-width: 1222px) 440px, 36vw"
          preload
          fetchPriority="high"
        />
        <p className="sub">Former CTO and business co-owner. Faster delivery, with the review, testing and guardrails that keep it safe.</p>
      </section>

      <Proof stats={stats} />

      <section className="work" id="work">
        <h2 className="sr-only">Selected work</h2>
        {cases.map((c, k) => (
          <article key={c.art} className={`case c${k + 1}`}>
            {k !== 1 && <CaseArt name={c.art} />}
            <div className="txt">
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <Link href={c.href}>
                Read the case<span className="sr-only">: {c.label}</span>
              </Link>
            </div>
            {k === 1 && <CaseArt name={c.art} />}
          </article>
        ))}
      </section>

      <Career
        jobs={experience}
        from={timeline.from}
        to={timeline.to}
        heading={<h2>Two decades, <br />{trackWord(experience.length)} tracks.</h2>}
        note={<>Every lit step is a year on the job. Tracks in <span className="key" aria-hidden="true" /><span className="sr-only">the second accent colour</span> are businesses I ran as CTO or owner.</>}
      />

      <section className="off" id="offstage">
        <Image src="/img/drums.webp" width={800} height={1000} sizes="(max-width: 800px) 90vw, 34vw" alt="Jonathan Sanchez playing his drum kit at an outdoor gig by the ocean" />
        <div className="txt">
          <h2>Off the clock, <br />I keep time. <br /><em>On drums.</em></h2>
          <p>For fun, I play drums in Notorious, a Duran Duran tribute band in South Florida.</p>
          <div className="pills">
            <Link className="pill" href="/drum-machine">Play on my drum machine</Link>
          </div>
        </div>
      </section>
      <Belt items={life} />

      <section className="end" id="contact">
        <h2>Let&apos;s jam.</h2>
        <div className="reach">
          <p>Building something, or curious how my teams ship with AI agents? Drop me a line.</p>
          <div>
            <ContactForm />
            <p className="alt">
              Prefer LinkedIn? <a href="https://www.linkedin.com/in/jonathansanchez199/" rel="me noopener">Message me there</a>
            </p>
          </div>
        </div>
        <Wordmark text="SANCHEZ" />
      </section>
    </main>
  );
}
