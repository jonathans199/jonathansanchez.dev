"use client";

import { useSyncExternalStore } from "react";
import { DEFAULT_SCHEME, SCHEME_KEY, schemes } from "@/lib/site";

const EVENT = "schemechange";
const subscribe = (cb: () => void) => {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
};
const current = () => document.documentElement.dataset.scheme ?? DEFAULT_SCHEME;

function choose(id: string) {
  document.documentElement.setAttribute("data-scheme", id);
  try {
    localStorage.setItem(SCHEME_KEY, id);
  } catch (e) {
    console.error("Could not save the color scheme", e);
  }
  window.dispatchEvent(new Event(EVENT));
}

export function ColorPicker() {
  const active = useSyncExternalStore(subscribe, current, () => DEFAULT_SCHEME);

  return (
    <div role="group" aria-label="Colors" className="fixed right-3 bottom-[82px] z-50 flex gap-2 md:right-4 md:bottom-[26px]">
      {schemes.map((s) => (
        <button
          key={s.id}
          type="button"
          title={s.label}
          aria-label={s.label}
          aria-pressed={active === s.id}
          onClick={() => choose(s.id)}
          className="size-6 cursor-pointer rounded-full border-2 border-transparent aria-pressed:border-white md:size-[26px]"
          style={{ background: `linear-gradient(135deg, ${s.a} 50%, ${s.b} 50%)` }}
        />
      ))}
    </div>
  );
}
