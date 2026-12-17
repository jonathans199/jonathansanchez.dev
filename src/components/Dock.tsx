import Link from "next/link";
import { nav } from "@/lib/site";
import { MoreMenu } from "./MoreMenu";

const item = "rounded-full px-[11px] py-2.5 transition-colors hover:bg-white/10 md:px-4 md:py-[9px]";

export function Dock() {
  return (
    <nav
      aria-label="Main"
      className="fixed bottom-3.5 left-1/2 z-50 flex -translate-x-1/2 items-center rounded-full bg-[rgb(30_27_32/0.8)] p-1.5 text-[15px] whitespace-nowrap shadow-[0_8px_40px_#0008] backdrop-blur-lg md:bottom-5 md:gap-1 md:text-base"
    >
      <Link href="/" aria-label="Jonathan Sanchez, home" className={`${item} font-pixel text-[28px] leading-none font-bold tracking-wider text-accent`}>
        JS
      </Link>
      {nav.map((n) => (
        <Link key={n.href} href={n.href} className={`${item} ${n.desktopOnly ? "hidden md:inline" : ""} ${n.wideOnly ? "hidden lg:inline" : ""}`}>
          {n.label}
        </Link>
      ))}
      <MoreMenu className={item} />
      <Link href="/#contact" className="rounded-full bg-accent px-[11px] py-2.5 font-semibold text-ink md:px-4 md:py-[9px]">
        Contact
      </Link>
    </nav>
  );
}
