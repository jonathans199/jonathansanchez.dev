import Link from "next/link";
import { findTech } from "@/lib/projects";

const pill = "inline-block rounded-full border border-line px-3 py-1 text-sm";

export function TechPill({ name }: { name: string }) {
  const t = findTech(name);
  if (!t) return <span className={`${pill} text-muted`}>{name}</span>;
  return (
    <Link href={`/tech/${t.slug}`} className={`${pill} relative z-10 transition-colors hover:border-accent hover:text-accent`}>
      {name}
    </Link>
  );
}
