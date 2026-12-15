import type { Project } from "@/lib/projects";

const LABELS = { live: "Visit site", ios: "App Store", android: "Google Play", github: "Code", npm: "npm" } as const;

export function ProjectLinks({ links, size = "sm" }: { links: Project["links"]; size?: "sm" | "lg" }) {
  if (!links) return null;
  const entries = (Object.keys(LABELS) as (keyof typeof LABELS)[]).filter((k) => links[k]);
  const cls =
    size === "lg"
      ? "rounded-full border border-line px-4 py-2 transition-colors first:border-accent first:bg-accent first:font-semibold first:text-ink hover:border-accent"
      : "text-muted underline-offset-4 hover:text-accent hover:underline";
  return (
    <ul className={`relative z-10 flex flex-wrap ${size === "lg" ? "gap-2" : "gap-x-4 gap-y-1 text-sm"}`}>
      {entries.map((k) => (
        <li key={k}>
          <a href={links[k]} className={`inline-block ${cls}`} target="_blank" rel="noopener">
            {LABELS[k]} <span aria-hidden>↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
