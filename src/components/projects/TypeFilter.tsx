"use client";

import { useState, type ReactNode } from "react";

type Option = { key: string; label: string; count: number };

// Hides archive rows whose data-type does not match; rows stay server-rendered for search engines
export function TypeFilter({ options, total, collabs, children }: { options: Option[]; total: number; collabs: number; children: ReactNode }) {
  const [active, setActive] = useState("all");
  const chips = [{ key: "all", label: "All", count: total }, ...options, ...(collabs ? [{ key: "collab", label: "Collaborations", count: collabs }] : [])];
  const shown = chips.find((o) => o.key === active)?.count ?? 0;
  const rule = active === "collab" ? "[data-archive]>li:not([data-collab])" : `[data-archive]>li:not([data-type="${active}"])`;
  return (
    <>
      <div role="group" aria-label="Filter by type" className="mb-6 flex flex-wrap gap-2">
        {chips.map((o) => (
          <button
            key={o.key}
            type="button"
            aria-pressed={active === o.key}
            onClick={() => setActive(o.key)}
            className="cursor-pointer rounded-full border border-line px-4 py-2 text-sm transition-colors hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:font-semibold aria-pressed:text-ink"
          >
            {o.label} <span className="tabular-nums opacity-70">{o.count}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{shown} projects shown</p>
      {active !== "all" && <style>{`${rule}{display:none}`}</style>}
      {children}
    </>
  );
}
