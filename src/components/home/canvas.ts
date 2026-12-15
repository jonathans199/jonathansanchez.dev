// Small helpers shared by the home page canvases; browser only
export type Colors = { a: string; b: string; bg: string; off: string; tx: string };
export type Ctx = CanvasRenderingContext2D;

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const rnd = (n: number) => {
  const x = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return x - Math.floor(x);
};
export const prefersCalm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let cache: Colors | null = null;
// Registered at module load so it runs before any canvas redraw listener
if (typeof window !== "undefined") window.addEventListener("schemechange", () => (cache = null));

// Reads scheme colours from CSS variables, cached until the scheme changes
export function colors(): Colors {
  if (cache) return cache;
  const s = getComputedStyle(document.documentElement);
  const v = (n: string) => s.getPropertyValue(n).trim();
  cache = { a: v("--accent"), b: v("--accent-2"), bg: v("--ink"), off: v("--panel"), tx: v("--paper") };
  return cache;
}

export function cssVar(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

// Sizes the backing store to the element at up to 2x density and clears it
export function fit(c: HTMLCanvasElement): [Ctx, number, number] | null {
  const d = Math.min(window.devicePixelRatio || 1, 2);
  const w = c.clientWidth;
  const h = c.clientHeight;
  if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) {
    c.width = Math.round(w * d);
    c.height = Math.round(h * d);
  }
  const x = c.getContext("2d");
  if (!x) return null;
  x.setTransform(d, 0, 0, d, 0, 0);
  x.clearRect(0, 0, w, h);
  return [x, w, h];
}

// Calls draw on scroll, resize, scheme change and font load; returns a cleanup
export function onRedraw(draw: () => void, { scroll = true } = {}) {
  let raf = 0;
  let alive = true;
  const run = () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => alive && draw());
  };
  if (scroll) window.addEventListener("scroll", run, { passive: true });
  window.addEventListener("resize", run);
  window.addEventListener("schemechange", run);
  document.fonts.ready.then(run).catch((e) => console.error("Fonts did not load", e));
  run();
  return () => {
    alive = false;
    cancelAnimationFrame(raf);
    window.removeEventListener("scroll", run);
    window.removeEventListener("resize", run);
    window.removeEventListener("schemechange", run);
  };
}
