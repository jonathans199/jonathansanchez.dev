"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { clamp, colors, fit, onRedraw, prefersCalm, rnd } from "./canvas";

export type Stat = { from: number; to: number; fmt: "money" | "plus" | "pct" | "pctPlus" | "millions"; caption: ReactNode };

const format = {
  money: (v: number) => (v >= 1000 ? "$" + (v / 1000).toFixed(v >= 2995 ? 0 : 1) + "M" : "$" + Math.round(v) + "K"),
  plus: (v: number) => Math.round(v) + (v > 0 ? "+" : ""),
  pct: (v: number) => Math.round(v) + "%",
  pctPlus: (v: number) => Math.round(v) + "%" + (v > 0 ? "+" : ""),
  millions: (v: number) => Math.round(v * 10) / 10 + "M",
};

// Results: scrolling counts each number up while the grid behind it fills
export function Proof({ stats }: { stats: Stat[] }) {
  const sec = useRef<HTMLElement>(null);
  const fill = useRef<HTMLCanvasElement>(null);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const proof = sec.current;
    const c = fill.current;
    const ol = list.current;
    if (!proof || !c || !ol || prefersCalm()) return;
    const items = [...ol.children] as HTMLElement[];

    return onRedraw(() => {
      const r = proof.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const p = clamp(-r.top / (r.height - window.innerHeight));
      const n = items.length;
      const i = Math.min(n - 1, Math.floor(p * n));
      const q = clamp((p * n - i) / 0.62);
      items.forEach((el, k) => {
        el.classList.toggle("on", k === i);
        const s = stats[k];
        const num = el.querySelector(".num");
        if (num) num.textContent = format[s.fmt](s.from + (s.to - s.from) * (k === i ? q : 1));
      });
      const f = fit(c);
      if (!f) return;
      const [x, w, h] = f;
      const col = colors();
      const nx = w < 800 ? 10 : 24;
      const sz = w / nx;
      const ny = Math.ceil(h / sz);
      for (let j = 0; j < ny; j++)
        for (let cx = 0; cx < nx; cx++) {
          const up = 1 - j / ny;
          const o = i === 1 ? 1 - cx / nx : cx / nx;
          const th = 0.55 * up + 0.35 * (1 - o) + 0.22 * rnd(cx * 9 + j * 5 + i * 77);
          if (q * 0.98 > th) {
            x.globalAlpha = 0.16 + 0.2 * rnd(cx + j * 3);
            x.fillStyle = i === 1 ? col.b : col.a;
            x.fillRect(cx * sz, j * sz, sz - 4, sz - 4);
          }
        }
      x.globalAlpha = 1;
    });
  }, [stats]);

  return (
    <section ref={sec} className="proof" aria-label="Results">
      <div className="pin">
        <canvas ref={fill} className="fill" aria-hidden="true" />
        <ol ref={list}>
          {stats.map((s, k) => (
            <li key={k} className={k === 0 ? "on" : undefined}>
              <p className="num">{format[s.fmt](s.to)}</p>
              <p className="cap">{s.caption}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
