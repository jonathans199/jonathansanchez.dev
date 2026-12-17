import type { Metadata } from "next";
import { Funnel_Display, Funnel_Sans, Handjet } from "next/font/google";
import { ColorPicker } from "@/components/ColorPicker";
import { Dock } from "@/components/Dock";
import { SiteFooter } from "@/components/SiteFooter";
import { DEFAULT_SCHEME, schemeScript, site, defaultShareImage } from "@/lib/site";
import "./globals.css";

const display = Funnel_Display({ subsets: ["latin"], variable: "--font-funnel-display", display: "swap" });
const sans = Funnel_Sans({ subsets: ["latin"], variable: "--font-funnel-sans", display: "swap" });
const pixel = Handjet({ subsets: ["latin"], variable: "--font-handjet", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, title: site.title, description: site.description, url: site.url, images: [defaultShareImage] },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: [defaultShareImage] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scheme={DEFAULT_SCHEME} className={`${display.variable} ${sans.variable} ${pixel.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: schemeScript }} />
      </head>
      <body>
        <a href="#main" className="fixed -top-16 left-3 z-[60] bg-paper px-4 py-2.5 text-ink focus:top-3">
          Skip to content
        </a>
        <Dock />
        {children}
        <SiteFooter />
        <ColorPicker />
      </body>
    </html>
  );
}
