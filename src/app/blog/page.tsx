import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import Link from "next/link";
import { TechPill } from "@/components/projects/TechPill";
import { formatDate, getPosts } from "@/lib/blog";

export const metadata: Metadata = pageMeta({
  title: "Blog: Engineering Guides and Build Notes",
  description: "Step-by-step guides by Jonathan Sanchez on deploying Node APIs to AWS, Heroku and Vercel, SSL, authentication, React and Swift.",
  path: "/blog",
});

export default function BlogPage() {
  const posts = getPosts();
  const years = posts.map((p) => Number(p.date.slice(0, 4)));

  return (
    <main id="main" className="px-pad pt-[14vh] pb-24">
      <header className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <h1 className="font-display text-[clamp(72px,15vw,250px)] leading-[0.82] font-extrabold tracking-[-0.05em] lg:col-span-7">
          Writing<span className="text-accent">.</span>
        </h1>
        <p className="max-w-[26em] text-[clamp(18px,1.6vw,24px)] text-muted lg:col-span-5 lg:pb-4">
          <span className="text-paper">{posts.length} posts</span> from {Math.min(...years)} to {Math.max(...years)}: deploying Node APIs, SSL on AWS,
          authentication, React and Swift. Older ones first ran on Medium.
        </p>
      </header>

      <ol className="mt-[12vh] border-t border-line">
        {posts.map((p) => (
          <li
            key={p.slug}
            className="group relative grid gap-x-10 gap-y-3 border-b border-line px-2 py-8 transition-colors hover:bg-panel md:grid-cols-[11rem_minmax(0,1fr)_7rem] md:px-4 md:py-10"
          >
            <time dateTime={p.date} className="font-pixel text-xl tracking-[0.12em] text-accent uppercase md:pt-1">
              {formatDate(p.date)}
            </time>
            <div className="min-w-0">
              <h2 className="font-display text-[clamp(26px,3vw,44px)] leading-[1.02] font-bold tracking-[-0.025em] text-balance">
                <Link href={`/blog/${p.slug}`} className="after:absolute after:inset-0 group-hover:text-accent focus-visible:text-accent">
                  {p.title}
                </Link>
              </h2>
              <p className="mt-3 max-w-[48em] text-muted">{p.description}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tags">
                {p.tags.map((t) => (
                  <li key={t}><TechPill name={t} /></li>
                ))}
              </ul>
            </div>
            <p className="text-sm text-muted md:pt-2 md:text-right">{p.readMinutes} min read</p>
          </li>
        ))}
      </ol>
    </main>
  );
}
