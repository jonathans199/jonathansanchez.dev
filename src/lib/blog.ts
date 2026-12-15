import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked, type Tokens } from "marked";
import { createHighlighter, type Highlighter } from "shiki";
import { z } from "zod";

const DIR = path.join(process.cwd(), "content/blog");
const PUBLIC = path.join(process.cwd(), "public");
const THEME = "github-dark-default";
const LANGS = ["bash", "javascript", "typescript", "json", "swift", "objective-c", "tsx", "jsx", "yaml", "css", "html", "diff", "ruby", "python"];
const ALIASES: Record<string, string> = { sh: "bash", shell: "bash", js: "javascript", ts: "typescript", objectivec: "objective-c", objc: "objective-c" };

const schema = z.strictObject({
  title: z.string().min(1),
  description: z.string().min(20),
  date: z.union([z.date(), z.iso.date()]).transform((d) => (typeof d === "string" ? d : d.toISOString().slice(0, 10))),
  tags: z.array(z.string().min(1)).min(1),
  mediumUrl: z.url().optional(),
  image: z.string().startsWith("/").optional(),
});

export type PostMeta = z.output<typeof schema> & { slug: string; readMinutes: number };
export type Post = PostMeta & { html: string };

type Source = { meta: PostMeta; body: string; file: string };
let cache: Source[] | null = null;

// Medium-style estimate: 265 words a minute plus 12s for the first image, 1s less for each next one down to 3s
function readMinutes(body: string) {
  const words = body.replace(/!\[[^\]]*\]\([^)]*\)/g, "").split(/\s+/).filter(Boolean).length;
  const images = (body.match(/!\[[^\]]*\]\([^)]*\)/g) ?? []).length;
  let seconds = (words / 265) * 60;
  for (let i = 0; i < images; i++) seconds += Math.max(12 - i, 3);
  return Math.max(1, Math.ceil(seconds / 60));
}

// Width and height of a PNG or JPEG, or null when the file is neither
function imageSize(file: string): { width: number; height: number } | null {
  const b = fs.readFileSync(file);
  if (b.subarray(1, 4).toString() === "PNG") return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  if (b[0] !== 0xff || b[1] !== 0xd8) return null;
  for (let i = 2; i + 9 < b.length; ) {
    if (b[i] !== 0xff) return null;
    const marker = b[i + 1];
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) return { width: b.readUInt16BE(i + 7), height: b.readUInt16BE(i + 5) };
    i += 2 + b.readUInt16BE(i + 2);
  }
  return null;
}

function checkImage(file: string, src: string) {
  const full = path.join(PUBLIC, src);
  if (!fs.existsSync(full)) throw new Error(`content/blog/${file}: image not found in public${src}`);
  const size = imageSize(full);
  if (!size) throw new Error(`content/blog/${file}: public${src} is not a valid PNG or JPEG`);
  return size;
}

function load(): Source[] {
  if (cache && process.env.NODE_ENV === "production") return cache; // dev re-reads so edits show without a restart
  const files = fs.readdirSync(DIR).filter((f) => f.endsWith(".md"));
  const list = files.map((file) => {
    const { data, content } = matter(fs.readFileSync(path.join(DIR, file), "utf8"));
    const parsed = schema.safeParse(data);
    if (!parsed.success) throw new Error(`content/blog/${file}: ${z.prettifyError(parsed.error)}`);
    if (parsed.data.image) checkImage(file, parsed.data.image);
    const body = content.trim();
    return { file, body, meta: { ...parsed.data, slug: file.replace(/\.md$/, ""), readMinutes: readMinutes(body) } };
  });
  list.sort((a, b) => b.meta.date.localeCompare(a.meta.date) || a.meta.title.localeCompare(b.meta.title));
  cache = list;
  return list;
}

/** All posts, newest first; fails the build with a clear message if a file is invalid. */
export function getPosts(): PostMeta[] {
  return load().map((s) => s.meta);
}

let highlighter: Promise<Highlighter> | null = null;
const getHighlighter = () => (highlighter ??= createHighlighter({ themes: [THEME], langs: LANGS }));

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function render(source: Source, hl: Highlighter) {
  const marked = new Marked({
    gfm: true,
    walkTokens(token) {
      // The post title is the page's only h1
      if (token.type === "heading" && token.depth === 1) token.depth = 2;
    },
    renderer: {
      code({ text, lang }: Tokens.Code) {
        const name = (lang ?? "").trim().split(/\s/)[0].toLowerCase();
        const resolved = ALIASES[name] ?? name;
        const known = hl.getLoadedLanguages().includes(resolved);
        return hl.codeToHtml(text, { lang: known ? resolved : "text", theme: THEME }) + "\n";
      },
      image({ href, text, title }: Tokens.Image) {
        const local = href.startsWith("/");
        const size = local ? checkImage(source.file, href) : null;
        const dims = size ? ` width="${size.width}" height="${size.height}"` : "";
        const t = title ? ` title="${escape(title)}"` : "";
        return `<img src="${escape(href)}" alt="${escape(text)}"${t}${dims} loading="lazy" decoding="async">`;
      },
    },
  });
  return marked.parse(source.body, { async: false });
}

const htmlCache = new Map<string, string>();

/** One post with its Markdown rendered to HTML and code highlighted at build time. */
export async function getPost(slug: string): Promise<Post | undefined> {
  const source = load().find((s) => s.meta.slug === slug);
  if (!source) return undefined;
  let html = htmlCache.get(slug);
  if (!html) {
    html = render(source, await getHighlighter());
    htmlCache.set(slug, html);
  }
  return { ...source.meta, html };
}

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
