"use client";

import { useEffect, useRef } from "react";
import { colors, fit, onRedraw, prefersCalm, rnd } from "./canvas";

// Hero pad grid that lights up around the pointer and idles on a beat
export function HeroPads() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    const hero = c?.parentElement;
    if (!c || !hero) return;
    const calm = prefersCalm();
    const heat = new Map<string, number>();
    let beat = 0;
    let last = 0;
    let raf = 0;
    const size = (w: number) => (w < 800 ? 34 : Math.round(w / 30));

    const draw = (t: number) => {
      const f = fit(c);
      if (!f) return;
      const [x, w, h] = f;
      const col = colors();
      const s = size(w);
      const g = 4;
      const nx = Math.ceil(w / s);
      const ny = Math.ceil(h / s);
      if (!calm && t - last > 460) {
        last = t;
        beat++;
        for (let j = 0; j < ny; j++) {
          const i = beat % nx;
          if (rnd(i * 31 + j * 7 + beat) > 0.72) heat.set(i + "," + j, 0.75);
        }
      }
      for (let j = 0; j < ny; j++)
        for (let i = 0; i < nx; i++) {
          const k = i + "," + j;
          const v = heat.get(k) || 0;
          const edge = Math.abs(i / nx - 0.5) * 2;
          x.globalAlpha = 0.16 + 0.2 * edge;
          x.fillStyle = col.off;
          x.fillRect(i * s, j * s, s - g, s - g);
          if (v > 0.02) {
            x.globalAlpha = v;
            x.fillStyle = rnd(i * 13 + j) > 0.74 ? col.b : col.a;
            x.fillRect(i * s, j * s, s - g, s - g);
            heat.set(k, v * 0.965);
          } else heat.delete(k);
        }
      if (calm)
        for (let n = 0; n < 26; n++) {
          const i = Math.floor(rnd(n) * nx);
          const j = Math.floor(rnd(n + 50) * ny);
          x.globalAlpha = 0.6;
          x.fillStyle = n % 4 ? col.a : col.b;
          x.fillRect(i * s, j * s, s - g, s - g);
        }
      x.globalAlpha = 1;
    };

    // The live loop reads colours every frame, so only the still version needs redraw events
    if (calm) return onRedraw(() => draw(0), { scroll: false });

    const move = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      const s = size(r.width);
      const i = Math.floor((e.clientX - r.left) / s);
      const j = Math.floor((e.clientY - r.top) / s);
      for (const [a, b, v] of [[0, 0, 1], [1, 0, 0.5], [-1, 0, 0.5], [0, 1, 0.5], [0, -1, 0.5]]) {
        const k = i + a + "," + (j + b);
        heat.set(k, Math.max(heat.get(k) || 0, v));
      }
    };
    const loop = (t: number) => {
      if (window.scrollY < window.innerHeight) draw(t);
      raf = requestAnimationFrame(loop);
    };
    hero.addEventListener("pointermove", move);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      hero.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} className="pads" aria-hidden="true" />;
}
