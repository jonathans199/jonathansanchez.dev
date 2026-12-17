import type { Metadata } from "next";

export const site = {
  name: "Jonathan Sanchez",
  url: "https://www.jonathansanchez.dev",
  title: "Jonathan Sanchez | Engineering Leader, Former CTO, AI Agents",
  description:
    "Engineering leader and former CTO and co-owner who builds teams that ship faster with AI agents, with the review and guardrails that keep it safe.",
  social: [
    { label: "GitHub", href: "https://github.com/jonathans199" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/jonathansanchez199/" },
    { label: "Medium", href: "https://medium.com/@jonathans199" },
  ],
};

export const personId = `${site.url}/#person`;

// Link-preview image for pages without their own; a page's openGraph replaces the layout's, so every page sets one
export const defaultShareImage = { url: "/og.jpg", width: 1200, height: 630, alt: "Jonathan Sanchez, engineering leader and former CTO: leads teams and ships with AI agents." };

type MetaInput = { title: string; description: string; path: string; image?: string; absolute?: boolean; type?: "website" | "article" };

// Title, canonical, Open Graph and Twitter in one place so pages never inherit the home page's values
export function pageMeta({ title, description, path, image, absolute, type = "website" }: MetaInput): Metadata {
  const shareTitle = absolute ? title : `${title} | ${site.name}`;
  const img = { images: [image ? { url: image } : defaultShareImage] };
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type, siteName: site.name, url: path, title: shareTitle, description, ...img },
    twitter: { card: "summary_large_image", title: shareTitle, description, ...img },
  };
}

// BreadcrumbList for a page; the last item is the current page and needs no path
export function breadcrumbs(items: { name: string; path?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, ...(it.path ? { item: `${site.url}${it.path}` } : {}) })),
  };
}

export const nav = [
  { href: "/projects", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/tech", label: "Tech", desktopOnly: true },
  { href: "/blog", label: "Blog", desktopOnly: true },
];

export const footerNav = [
  ...nav.map(({ href, label }) => ({ href, label })),
  { href: "/collaborations", label: "Collaborations" },
  { href: "/community", label: "Community" },
  { href: "/certifications", label: "Certifications" },
  { href: "/cto-experience", label: "CTO experience" },
  { href: "/projects/react-native-image-gallery-swiper", label: "Packages" },
  { href: "/drum-machine", label: "Drum machine" },
  { href: "/privacy-policy", label: "Privacy policy" },
];

export const SCHEME_KEY = "scheme";
export const schemes = [
  { id: "blue-coral", label: "Blue and coral", a: "#5aa9ff", b: "#ff7d5c" },
  { id: "pink-cyan", label: "Pink and cyan", a: "#ff5fa2", b: "#3fd6e0" },
  { id: "teal-coral", label: "Teal and coral", a: "#2fd6c3", b: "#ff6f61" },
] as const;
export type SchemeId = (typeof schemes)[number]["id"];
export const DEFAULT_SCHEME: SchemeId = "blue-coral";

// Runs in <head> before paint so a saved scheme never flashes the default
export const schemeScript = `(function(){try{var s=localStorage.getItem(${JSON.stringify(SCHEME_KEY)});if(${JSON.stringify(schemes.map((s) => s.id))}.indexOf(s)>-1)document.documentElement.setAttribute("data-scheme",s)}catch(e){console.error("Saved color scheme is unavailable",e)}})()`;
