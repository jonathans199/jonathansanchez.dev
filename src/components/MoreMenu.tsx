"use client";

import Link from "next/link";
import { useRef } from "react";

// Pages the dock hides on small screens, opened from a native popover
const links = [
  { href: "/fractional-cto", label: "Fractional CTO" },
  { href: "/tech", label: "Tech" },
  { href: "/blog", label: "Blog" },
  { href: "/collaborations", label: "Collaborations" },
  { href: "/community", label: "Community" },
  { href: "/drum-machine", label: "Drum machine" },
];

export function MoreMenu({ className }: { className: string }) {
  const menu = useRef<HTMLDivElement>(null);
  const close = () => menu.current?.hidePopover();

  return (
    <>
      <button type="button" popoverTarget="more-menu" className={`${className} lg:hidden`}>
        More
      </button>
      <div
        ref={menu}
        id="more-menu"
        popover="auto"
        className="fixed inset-auto bottom-[84px] left-1/2 m-0 w-[min(320px,calc(100vw-32px))] -translate-x-1/2 rounded-3xl border border-line bg-panel p-2 text-paper shadow-[0_8px_40px_#000a] backdrop:bg-black/40"
      >
        <ul>
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={close} className="block rounded-2xl px-4 py-3 text-lg hover:bg-white/10 focus-visible:bg-white/10">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
