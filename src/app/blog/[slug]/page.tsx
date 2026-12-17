import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TechPill } from "@/components/projects/TechPill";
import { formatDate, getPost, getPosts } from "@/lib/blog";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs, pageMeta, personId, site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getPosts().find((x) => x.slug === slug);
  if (!p) return {};
  // Long titles skip the name suffix so they fit in search results
  const meta = pageMeta({ title: p.title, description: p.description, path: `/blog/${p.slug}`, image: p.image, absolute: p.title.length > 42, type: "article" });
  return { ...meta, openGraph: { ...meta.openGraph, type: "article", publishedTime: p.date, authors: [site.url], tags: p.tags } };
}

// Long-form Markdown styles; code blocks and tables scroll inside themselves so the page never does
const prose = [
  "max-w-[68ch] text-lg leading-[1.7] text-paper/90",
  "[&>*+*]:mt-6",
  "[&_h2]:mt-16 [&_h2]:font-display [&_h2]:text-[clamp(28px,3vw,40px)] [&_h2]:leading-tight [&_h2]:font-bold [&_h2]:tracking-[-0.02em] [&_h2]:text-paper",
  "[&_h3]:mt-12 [&_h3]:font-display [&_h3]:text-2xl [&_h3]:leading-snug [&_h3]:font-bold [&_h3]:text-paper",
  "[&_h4]:mt-10 [&_h4]:font-bold [&_h4]:text-paper",
  "[&_strong]:font-semibold [&_strong]:text-paper",
  "[&_a]:text-accent [&_a]:underline [&_a]:underline-offset-4 [&_a]:[overflow-wrap:anywhere] [&_a:hover]:decoration-2",
  "[&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:mt-2 [&_li]:pl-1 [&_li::marker]:text-accent [&_li>ul]:mt-2 [&_li>ol]:mt-2",
  "[&_img]:mx-auto [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-xl [&_img]:border [&_img]:border-line [&_img]:bg-panel",
  "[&_blockquote]:border-l-4 [&_blockquote]:border-accent-2 [&_blockquote]:pl-5 [&_blockquote]:text-muted",
  "[&_hr]:my-12 [&_hr]:border-line",
  "[&_table]:block [&_table]:max-w-full [&_table]:overflow-x-auto [&_table]:border-collapse [&_table]:text-base",
  "[&_th]:border [&_th]:border-line [&_th]:bg-panel [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_td]:border [&_td]:border-line [&_td]:px-3 [&_td]:py-2",
  "[&_:not(pre)>code]:rounded [&_:not(pre)>code]:border [&_:not(pre)>code]:border-line [&_:not(pre)>code]:bg-panel [&_:not(pre)>code]:px-1.5 [&_:not(pre)>code]:py-0.5 [&_:not(pre)>code]:font-mono [&_:not(pre)>code]:text-[0.85em] [&_:not(pre)>code]:[overflow-wrap:anywhere]",
  "[&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:border [&_pre]:border-line [&_pre]:bg-panel! [&_pre]:p-5 [&_pre]:font-mono [&_pre]:text-[15px] [&_pre]:leading-relaxed [&_pre]:[tab-size:2]",
].join(" ");

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const p = await getPost(slug);
  if (!p) notFound();

  const all = getPosts();
  const i = all.findIndex((x) => x.slug === p.slug);
  const older = all[i + 1];
  const newer = all[i - 1];
  const url = `${site.url}/blog/${p.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.description,
    url,
    mainEntityOfPage: url,
    datePublished: p.date,
    keywords: p.tags.join(", "),
    ...(p.image && { image: `${site.url}${p.image}` }),
    author: { "@type": "Person", "@id": personId, name: site.name, url: site.url },
  };

  return (
    <main id="main" className="px-pad pt-[13vh] pb-24">
      <JsonLd data={jsonLd} />
      <JsonLd data={breadcrumbs([{ name: "Blog", path: "/blog" }, { name: p.title }])} />
      <nav aria-label="Breadcrumb" className="text-muted">
        <Link href="/blog" className="hover:text-accent">Blog</Link> <span aria-hidden>/</span> {p.tags[0]}
      </nav>

      <article className="mt-8">
        <header className="max-w-[1100px]">
          <p className="font-pixel text-xl tracking-[0.15em] text-accent uppercase md:text-2xl">
            <time dateTime={p.date}>{formatDate(p.date)}</time> · <span className="whitespace-nowrap">{p.readMinutes} min read</span>
          </p>
          <h1 className="mt-3 font-display text-[clamp(40px,6.4vw,104px)] leading-[0.95] font-extrabold tracking-[-0.04em] text-balance">{p.title}</h1>
          <p className="mt-6 max-w-[38em] text-[clamp(19px,1.8vw,26px)] leading-snug text-paper/80">{p.description}</p>
          <p className="mt-6 text-muted">
            By <Link href="/" className="text-paper hover:text-accent">Jonathan Sanchez</Link>, engineering leader and <Link href="/fractional-cto" className="text-paper underline underline-offset-4 hover:text-accent">fractional CTO</Link>.
          </p>
        </header>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12">
          <aside className="border-y border-line py-5 lg:sticky lg:top-24 lg:order-2 lg:col-span-3 lg:col-start-10 lg:self-start lg:py-6">
            <h2 className="sr-only">About this post</h2>
            <ul className="flex flex-wrap gap-1.5" aria-label="Tags">
              {p.tags.map((t) => (
                <li key={t}><TechPill name={t} /></li>
              ))}
            </ul>
            {p.mediumUrl && (
              <a href={p.mediumUrl} className="mt-5 inline-block text-muted underline-offset-4 hover:text-accent hover:underline">
                Originally published on Medium <span aria-hidden>↗</span>
              </a>
            )}
          </aside>
          <div className={`min-w-0 lg:col-span-8 ${prose}`} dangerouslySetInnerHTML={{ __html: p.html }} />
        </div>
      </article>

      <nav aria-label="More posts" className="mt-28 grid gap-10 border-t border-line pt-10 md:grid-cols-2">
        {older && (
          <Link href={`/blog/${older.slug}`} className="group block">
            <span className="text-muted"><span aria-hidden>←</span> Older post</span>
            <span className="mt-2 block font-display text-[clamp(26px,3vw,44px)] leading-[1.02] font-bold tracking-[-0.025em] text-balance group-hover:text-accent">{older.title}</span>
          </Link>
        )}
        {newer && (
          <Link href={`/blog/${newer.slug}`} className="group block md:col-start-2 md:text-right">
            <span className="text-muted">Newer post <span aria-hidden>→</span></span>
            <span className="mt-2 block font-display text-[clamp(26px,3vw,44px)] leading-[1.02] font-bold tracking-[-0.025em] text-balance group-hover:text-accent">{newer.title}</span>
          </Link>
        )}
      </nav>
    </main>
  );
}
