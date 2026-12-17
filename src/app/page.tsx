import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { experience, timeline } from "../../content/experience";

const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen"];
const trackWord = (n: number) => WORDS[n] ?? String(n);
import { CaseArt, type ArtName } from "@/components/home/CaseArt";
import { Career } from "@/components/home/Career";
import { HeroPads } from "@/components/home/HeroPads";
import { Proof, type Stat } from "@/components/home/Proof";
import { Belt } from "@/components/home/Belt";
import { Wordmark } from "@/components/home/Wordmark";
import { ContactForm } from "@/components/contact/ContactForm";
import "./home.css";

const stats: Stat[] = [
  { from: 500, to: 3000, fmt: "money", caption: <>Annual sales at ICP, up from under $500K. <br />Co-owner and CTO.</> },
  { from: 0, to: 7, fmt: "plus", caption: <>Mobile apps launched at Legacy Research. <br />They had none.</> },
  { from: 0, to: 150, fmt: "plus", caption: <>Engineers mentored at Boca Code, <br />across 12 cohorts.</> },
];

const cases: { art: ArtName; title: ReactNode; label: string; text: string; href: string }[] = [
  { art: "search", title: "A law firm that can ask its own files", label: "law firm AI assistant", text: "A retrieval-based AI assistant for a law firm, built with LangChain.", href: "/projects" },
  { art: "double", title: <>Twice the catalog, <br />half the time</>, label: "City Furniture", text: "Led the Akeneo PIM rollout at City Furniture. Product enrichment time fell 50% while the catalog doubled.", href: "/projects" },
  { art: "shifts", title: "A workforce, in sync", label: "HempTemps", text: "CTO of HempTemps. Set the platform strategy, built the product, and hired and mentored the team behind it.", href: "/projects/hemptemps-employment-platform" },
];

const life = ["Rosita, the motorcycle", "Cielo, the Maltese", "Boating", "Woodworking", "Volleyball", "Former restaurant owner", "Traveling", "Learning Portuguese"];

export default function Home() {
  return (
    <main id="main" className="home">
      <section className="hero">
        <HeroPads />
        <h1>
          <span className="lead">Jonathan Sanchez is an engineering leader who</span>{" "}
          <span className="big back">
            <span>builds</span> <span>teams</span>
          </span>{" "}
          <span className="big front">
            <span className="sr-only">and </span>ships products.
          </span>
        </h1>
        <Image
          className="me"
          src="/img/portrait-cut.webp"
          width={1086}
          height={1448}
          alt="Jonathan Sanchez in a dark coat, looking to the side"
          sizes="(max-width: 800px) 112vw, (max-width: 1143px) 560px, 49vw"
          preload
          fetchPriority="high"
        />
        <p className="sub">Former CTO and business co-owner, from workforce software to heavy equipment.</p>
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
        <Image src="/img/drummer.webp" width={800} height={1279} sizes="(max-width: 800px) 100vw, 58vw" alt="Jonathan Sanchez on stage beside a drum kit, under blue and pink lights" />
        <div className="txt">
          <h2>Off the clock, <br />I keep time. <br /><em>On drums.</em></h2>
          <p>For fun, I play drums in Notorious, a Duran Duran tribute band in South Florida.</p>
          <div className="pills">
            <Link className="pill" href="/drum-machine">Play the drum machine</Link>
            <a className="pill ghost" href="https://www.notorioustribute.com/">See the band</a>
          </div>
        </div>
      </section>
      <Belt items={life} />

      <section className="end" id="contact">
        <h2>Need someone to <br />set the tempo?</h2>
        <div className="reach">
          <p>Tell me what you&apos;re building and where the team is stuck.</p>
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
