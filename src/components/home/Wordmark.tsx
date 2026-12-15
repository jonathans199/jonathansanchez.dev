"use client";

import { useEffect, useRef } from "react";
import { colors, cssVar, fit, onRedraw } from "./canvas";

// Footer wordmark, set in pads
export function Wordmark({ text }: { text: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const font = `700 34px ${cssVar("--font-handjet") || "monospace"}`;
    const draw = () => {
      const r = c.getBoundingClientRect();
      if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
      const f = fit(c);
      if (!f) return;
      const [x, w, h] = f;
      const nx = 92;
      const s = w / nx;
      const ny = Math.floor(h / s);
      if (!ny || !w) return;
      const o = document.createElement("canvas");
      o.width = nx;
      o.height = ny;
      const y = o.getContext("2d", { willReadFrequently: true });
      if (!y) return;
      y.fillStyle = "#fff";
      y.font = font;
      y.textAlign = "center";
      y.textBaseline = "alphabetic";
      const m = y.measureText(text).width;
      y.setTransform((nx - 4) / m, 0, 0, 1, nx / 2, ny - 1);
      y.fillText(text, 0, 0);
      const d = y.getImageData(0, 0, nx, ny).data;
      x.fillStyle = colors().bg;
      for (let j = 0; j < ny; j++)
        for (let i = 0; i < nx; i++) if (d[(j * nx + i) * 4 + 3] > 110) x.fillRect(i * s, j * s, s - 2, s - 2);
    };
    let alive = true;
    const stop = onRedraw(draw);
    document.fonts
      .load(font)
      .then(() => alive && draw())
      .catch((e) => console.error("Wordmark font did not load", e));
    return () => {
      alive = false;
      stop();
    };
  }, [text]);

  return <canvas ref={ref} className="word" aria-hidden="true" />;
}
