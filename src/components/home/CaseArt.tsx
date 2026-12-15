"use client";

import { useEffect, useRef } from "react";
import { type Colors, type Ctx, clamp, colors, fit, onRedraw, prefersCalm, rnd } from "./canvas";

// Case art, drawn from data so a new project never needs a screenshot
const art = {
  search(x: Ctx, w: number, h: number, p: number, col: Colors) {
    const nx = w < 800 ? 14 : 34;
    const s = w / nx;
    const ny = Math.ceil(h / s);
    const hit = [Math.floor(nx * 0.74), Math.floor(ny * 0.24)];
    const R = p * nx * 0.95;
    for (let j = 0; j < ny; j++)
      for (let i = 0; i < nx; i++) {
        if (i < nx * 0.7 && j > ny * 0.36) continue;
        const d = Math.hypot(i - hit[0], j - hit[1]);
        const ring = Math.abs(d - R) < 1.3;
        const r = rnd(i * 17 + j * 3);
        if (d < 1.2) {
          x.globalAlpha = 1;
          x.fillStyle = col.b;
          x.fillRect(i * s, j * s, s - 4, s - 4);
          continue;
        }
        x.globalAlpha = ring ? 0.95 : r > 0.42 ? 0.1 + 0.1 * r : 0;
        x.fillStyle = ring ? "#fff" : col.bg;
        x.fillRect(i * s, j * s, s - 4, s * (0.3 + 0.7 * r) - 4);
      }
  },
  double(x: Ctx, w: number, h: number, p: number, col: Colors) {
    const nx = w < 800 ? 12 : 32;
    const s = w / nx;
    const ny = Math.ceil(h / s);
    const top = Math.floor(ny * (w < 800 ? 0.66 : 0.64));
    const n = nx * (ny - top);
    const show = n * (0.5 + 0.5 * clamp((p - 0.25) * 2));
    let k = 0;
    for (let i = 0; i < nx; i++)
      for (let j = ny - 1; j >= top; j--) {
        const on = k++ < show;
        x.globalAlpha = on ? 1 : 0.12;
        x.fillStyle = k > n * 0.5 && on ? "#fff" : col.bg;
        x.fillRect(i * s, j * s, s - 5, s - 5);
      }
  },
  shifts(x: Ctx, w: number, h: number, p: number, col: Colors) {
    const rows = w < 800 ? 9 : 11;
    const rh = (h * (w < 800 ? 0.54 : 0.44)) / rows;
    const u = w / 24;
    for (let j = 0; j < rows; j++) {
      const a = rnd(j * 3) * 9;
      const l = 5 + rnd(j * 7) * 8;
      const off = (1 - p) * (j % 2 ? 1 : -1) * w * 0.22;
      x.fillStyle = j % 4 === 1 ? col.b : col.a;
      x.globalAlpha = 0.95;
      const cells = Math.floor(l);
      for (let i = 0; i < cells; i++) x.fillRect((a + i) * u + off, j * rh + 10, u - 5, rh - 7);
      x.globalAlpha = 0.4;
      const s2 = a + cells + 1.5;
      const c2 = Math.floor(Math.max(0, 24 - s2) * 0.7);
      for (let i = 0; i < c2; i++) x.fillRect((s2 + i) * u - off, j * rh + 10, u - 5, rh - 7);
    }
  },
};

export type ArtName = keyof typeof art;

export function CaseArt({ name }: { name: ArtName }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    const box = c?.parentElement;
    if (!c || !box) return;
    const calm = prefersCalm();
    return onRedraw(() => {
      const r = box.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const f = fit(c);
      if (!f) return;
      const [x, w, h] = f;
      art[name](x, w, h, calm ? 1 : clamp(1 - (r.top / window.innerHeight) * 0.9), colors());
      x.globalAlpha = 1;
    });
  }, [name]);

  return <canvas ref={ref} aria-hidden="true" />;
}
