import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = pageMeta({
  title: "Community: Meetup Founder, Speaker, Judge",
  description: "Jonathan Sanchez founded Syntax Summit and devDive, South Florida developer meetups, and was a speaker and hackathon judge at Tech Hub South Florida. Director at Boca Raton Urban Gardens.",
  path: "/community",
});

type Item = { name: string; role: string; year?: number; text: string; live?: string; project?: string; img?: string; img2?: string; alt?: string };

const items: Item[] = [
  {
    name: "Boca Raton Urban Gardens",
    role: "Director",
    text: "Director at Boca Raton Urban Gardens, a nonprofit that creates and runs community gardens in Boca Raton. Residents rent raised beds, grow their own food and learn together at workshops and workdays.",
    live: "https://www.bocagardens.org/",
    img: "/img/boca-raton-urban-gardens.webp",
    alt: "The Boca Raton Urban Gardens website: Where community takes root",
  },
  {
    name: "Syntax Summit",
    role: "Founder",
    year: 2025,
    text: "Founded a monthly hands-on developer workshop and meetup serving the South Florida tech community. Brings developers of all levels together for collaborative, skills-based learning on topics ranging from vector search to modern web frameworks.",
    live: "https://www.syntaxsummit.com/",
    project: "/projects/syntax-summit",
    img: "/img/syntax-summit.webp",
    alt: "The Syntax Summit website",
  },
  {
    name: "devDive",
    role: "Founder",
    year: 2024,
    text: "Founded a local developer community focused on deep, hands-on learning sessions. Brings engineers together for technical deep-dives, code-alongs, and collaborative problem solving.",
    img: "/img/devdive.webp",
    img2: "/img/devdive-2.webp",
    alt: "devDive members together at a meetup",
  },
  {
    name: "Tech Hub South Florida",
    role: "Speaker and hackathon judge",
    text: "Judged a Tech Hub South Florida hackathon and spoke on building modern web applications and engineering practices. Engaged with the regional tech community of founders, engineers, and innovators driving South Florida's tech ecosystem.",
    img: "/img/tech-hub-south-florida.webp",
    alt: "Tech Hub South Florida PULSE 2026 event",
  },
];

export default function CommunityPage() {
  return (
    <main id="main" className="px-pad pt-[14vh] pb-24">
      <header className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <h1 className="font-display text-[clamp(56px,10vw,180px)] leading-[0.84] font-extrabold tracking-[-0.05em] lg:col-span-8">
          Community<span className="text-accent">.</span>
        </h1>
        <p className="max-w-[24em] text-[clamp(18px,1.6vw,24px)] text-muted lg:col-span-4 lg:pb-3">
          <span className="text-paper">Meetups I started, stages I&apos;ve stood on and a nonprofit I help lead.</span> South Florida builds better when people build together.
        </p>
      </header>

      <ol className="mt-[10vh] grid gap-[10vh]">
        {items.map((it, i) => (
          <li key={it.name} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className={`lg:col-span-5 ${i % 2 ? "lg:order-2 lg:col-start-8" : ""}`}>
              <p className="font-pixel text-2xl tracking-[0.15em] text-accent uppercase">{[it.role, it.year].filter(Boolean).join(" · ")}</p>
              <h2 className="mt-3 font-display text-[clamp(40px,5vw,84px)] leading-[0.95] font-extrabold tracking-[-0.035em]">{it.name}</h2>
              <p className="mt-5 max-w-[34em] text-lg text-muted">{it.text}</p>
              {(it.live || it.project) && (
                <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                  {it.live && <a href={it.live} target="_blank" rel="noopener" className="underline underline-offset-4 hover:text-accent">Visit site <span aria-hidden>↗</span><span className="sr-only"> (opens in a new tab)</span></a>}
                  {it.project && <Link href={it.project} className="underline underline-offset-4 hover:text-accent">How the site was built</Link>}
                </p>
              )}
            </div>
            <div className={`lg:col-span-7 ${i % 2 ? "lg:order-1 lg:col-start-1 lg:row-start-1" : ""}`}>
              {it.img ? (
                <div className={it.img2 ? "grid gap-4 lg:relative lg:block lg:pb-[14%]" : undefined}>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-panel">
                    <Image src={it.img} alt={it.alt ?? ""} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
                  </div>
                  {/* Second photo overlaps the first on desktop, stacks on phones */}
                  {it.img2 && (
                    <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-line bg-panel lg:absolute lg:right-[-4%] lg:bottom-0 lg:w-[52%] lg:border-4 lg:border-ink lg:shadow-[0_20px_60px_#000a]">
                      <Image src={it.img2} alt={it.alt ?? ""} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
                    </div>
                  )}
                </div>
              ) : (
                <p aria-hidden className="font-pixel text-[clamp(90px,16vw,260px)] leading-none font-bold text-panel select-none">{it.name}</p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </main>
  );
}
