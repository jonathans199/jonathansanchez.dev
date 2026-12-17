import Link from "next/link";
import { footerNav, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line px-pad pt-14 pb-32 text-muted">
      <div className="flex flex-wrap justify-between gap-10">
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-10 gap-y-2 sm:grid-cols-3">
            {footerNav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-paper">{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="flex gap-6">
          {site.social.map((s) => (
            <li key={s.href}>
              <a href={s.href} className="hover:text-paper" rel="me noopener">{s.label}</a>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-12 text-sm">
        Designed after the Roland TR-909, the 80s drum machine: step pads, pixel readouts and a steady tempo.{" "}
        <Link href="/drum-machine" className="underline underline-offset-4 hover:text-paper">Play the real one</Link>.
      </p>
      <p className="mt-3 text-sm">© {new Date().getFullYear()} {site.name}</p>
    </footer>
  );
}
