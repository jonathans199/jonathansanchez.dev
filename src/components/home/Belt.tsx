"use client";

import { useState } from "react";

// Scrolling strip of outside-work words with a pause button for keyboard users (WCAG 2.2.2)
export function Belt({ items }: { items: string[] }) {
  const [paused, setPaused] = useState(false);
  return (
    <div className={`belt${paused ? " paused" : ""}`}>
      <div className="run" role="list" aria-label="Outside work">
        {items.map((l) => <span key={l} role="listitem">{l}</span>)}
        {items.map((l) => <span key={`${l}-again`} aria-hidden="true">{l}</span>)}
      </div>
      <button type="button" className="belt-toggle" aria-pressed={paused} onClick={() => setPaused(!paused)}>
        {paused ? "Play" : "Pause"} <span className="sr-only">scrolling words</span>
      </button>
    </div>
  );
}
