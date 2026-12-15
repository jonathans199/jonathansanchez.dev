"use client";

import { type KeyboardEvent, useEffect, useRef, useState } from "react";
import { hit, setReverb, setVolume, startAudio, type Voice } from "@/lib/drums";

const STEPS = 16;
const INST: [Voice, string, "a" | "b"][] = [
  ["kick", "Kick", "a"], ["snare", "Snare", "a"], ["clap", "Clap", "a"], ["hat", "Closed hat", "b"], ["open", "Open hat", "b"],
  ["lowtom", "Low tom", "a"], ["hitom", "High tom", "a"], ["cowbell", "Cowbell", "b"], ["rim", "Rimshot", "b"],
];
const PRESETS: Record<string, [number, number, Partial<Record<Voice, string>>]> = {
  "Synth-pop": [118, 0, { kick: "x.......x.x.....", snare: "....x.......x...", clap: "....x.......x...", hat: "x.x.x.x.x.x.x...", open: "..............x." }],
  "Dance floor": [124, 0, { kick: "x...x...x...x...", clap: "....x.......x...", hat: ".x.x.x.x.x.x.x.x", open: "..x...x...x...x.", cowbell: "...x.......x..x." }],
  "Arena rock": [96, 0, { kick: "x.....x.x.......", snare: "....x.......x...", hat: "x.x.x.x.x.x.x...", hitom: ".............x..", lowtom: "..............xx" }],
  Funk: [104, 30, { kick: "x..x..x...x..x..", snare: "....x.......x..x", hat: "xxxxxxxxxxxxxxxx", rim: "..x.......x....." }],
  "Hip-hop '88": [92, 45, { kick: "x......xx.x.....", snare: "....x.......x...", hat: "x.x.x.x.x.x.x.x.", open: "..............x." }],
  Empty: [110, 0, {}],
};
const FIRST = "Synth-pop";

type Pattern = boolean[][];
const empty = (): Pattern => INST.map(() => Array<boolean>(STEPS).fill(false));
const fromPreset = (name: string): Pattern => INST.map(([id]) => (PRESETS[name][2][id] ?? ".".repeat(STEPS)).split("").map((c) => c === "x"));
const enc = (p: Pattern) => p.map((r) => parseInt(r.map((v) => (v ? 1 : 0)).join(""), 2).toString(16).padStart(4, "0")).join("");
const dec = (s: string): Pattern => (s.match(/.{4}/g) ?? []).map((h) => parseInt(h, 16).toString(2).padStart(STEPS, "0").split("").map((c) => c === "1"));
const within = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const MOVES: Record<string, [number, number]> = { ArrowRight: [0, 1], ArrowLeft: [0, -1], ArrowDown: [1, 0], ArrowUp: [-1, 0] };

function tap(voice: Voice) {
  try {
    startAudio();
    hit(voice);
  } catch (e) {
    console.error("Audio is not available", e);
  }
}

export function DrumMachine() {
  const [pat, setPat] = useState<Pattern>(() => fromPreset(FIRST));
  const [bpm, setBpm] = useState(PRESETS[FIRST][0]);
  const [swing, setSwing] = useState(PRESETS[FIRST][1]);
  const [verb, setVerb] = useState(50);
  const [vol, setVol] = useState(80);
  const [preset, setPreset] = useState(FIRST);
  const [playing, setPlaying] = useState(false);
  const [cur, setCur] = useState(-1);
  const [page, setPage] = useState(0);
  const [focus, setFocus] = useState<[number, number]>([0, 0]);
  const [say, setSay] = useState("");

  const live = useRef({ pat, bpm, swing });
  const engine = useRef({ ac: null as AudioContext | null, timer: 0, raf: 0, next: 0, step: 0, queue: [] as { step: number; t: number }[], playing: false });
  const cells = useRef<(HTMLButtonElement | null)[]>([]);
  const moved = useRef(false);
  const restored = useRef(false);

  // Restore a shared beat from the URL hash once, then keep the hash in sync
  useEffect(() => {
    if (restored.current) return;
    const h = new URLSearchParams(window.location.hash.slice(1));
    const b = h.get("b") ?? "";
    restored.current = true;
    if (!/^[0-9a-f]{36}$/.test(b)) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the URL is an external source read once on mount
    setPat(dec(b));
    setBpm(within(Number(h.get("t")) || 110, 60, 180));
    setSwing(within(Number(h.get("s")) || 0, 0, 60));
    setPreset("Empty");
    setSay("Shared beat loaded");
  }, []);

  useEffect(() => {
    live.current = { pat, bpm, swing };
    if (!restored.current) return;
    // An untouched preset keeps a clean URL, so a reload is not mistaken for a shared beat
    const [t, s] = PRESETS[preset];
    const untouched = enc(pat) === enc(fromPreset(preset)) && bpm === t && swing === s;
    const { pathname, search } = window.location;
    window.history.replaceState(window.history.state, "", untouched ? pathname + search : `#b=${enc(pat)}&t=${bpm}&s=${swing}`);
  }, [pat, bpm, swing, preset]);

  function schedule() {
    const e = engine.current;
    const ac = e.ac;
    if (!ac) return;
    const { pat: p, bpm: tempo, swing: sw } = live.current;
    const sp = 60 / tempo / 4;
    while (e.next < ac.currentTime + 0.12) {
      const t = e.next + (e.step % 2 ? (sw / 100) * sp * 0.66 : 0);
      INST.forEach(([id], r) => {
        if (p[r][e.step]) hit(id, t);
      });
      e.queue.push({ step: e.step, t });
      e.next += sp;
      e.step = (e.step + 1) % STEPS;
    }
  }

  function draw() {
    const e = engine.current;
    if (!e.playing || !e.ac) return;
    let s = -1;
    while (e.queue.length && e.queue[0].t <= e.ac.currentTime) s = e.queue.shift()!.step;
    if (s >= 0) setCur(s);
    e.raf = requestAnimationFrame(draw);
  }

  function start() {
    let ac: AudioContext;
    try {
      ac = startAudio();
    } catch (err) {
      console.error("Audio is not available", err);
      setSay("Sound is not available in this browser.");
      return;
    }
    const e = engine.current;
    Object.assign(e, { ac, playing: true, step: 0, queue: [], next: ac.currentTime + 0.06 });
    schedule();
    e.timer = window.setInterval(schedule, 25);
    e.raf = requestAnimationFrame(draw);
    setPlaying(true);
  }

  function stop() {
    const e = engine.current;
    e.playing = false;
    window.clearInterval(e.timer);
    cancelAnimationFrame(e.raf);
    setCur(-1);
    setPlaying(false);
  }

  const toggle = () => (engine.current.playing ? stop() : start());
  const toggleRef = useRef(toggle);
  useEffect(() => {
    toggleRef.current = toggle;
  });

  // Space bar starts and stops unless a control has focus
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== " " || (e.target instanceof Element && e.target.closest("button,input,select,a"))) return;
      e.preventDefault();
      toggleRef.current();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const e = engine.current;
    return () => {
      e.playing = false;
      window.clearInterval(e.timer);
      cancelAnimationFrame(e.raf);
    };
  }, []);

  // Move focus after paging so the target pad is visible first
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    cells.current[focus[0] * STEPS + focus[1]]?.focus();
  }, [focus, page]);

  function load(name: string) {
    const [t, s] = PRESETS[name];
    setPat(fromPreset(name));
    setBpm(t);
    setSwing(s);
    setPreset(name);
    setSay(name + " loaded");
  }

  function flip(r: number, i: number) {
    const on = !pat[r][i];
    setPat(pat.map((row, k) => (k === r ? row.map((v, j) => (j === i ? on : v)) : row)));
    if (on && !engine.current.playing) tap(INST[r][0]);
  }

  function onPadKey(e: KeyboardEvent<HTMLButtonElement>, r: number, i: number) {
    const mv = MOVES[e.key];
    if (!mv) return;
    e.preventDefault();
    const nr = (r + mv[0] + INST.length) % INST.length;
    const ni = (i + mv[1] + STEPS) % STEPS;
    if (window.matchMedia("(max-width: 700px)").matches) setPage(ni < 8 ? 0 : 1);
    moved.current = true;
    setFocus([nr, ni]);
  }

  function share() {
    const url = `${window.location.origin}${window.location.pathname}#b=${enc(pat)}&t=${bpm}&s=${swing}`;
    if (!navigator.clipboard) return setSay("Copy the address bar to share this beat.");
    navigator.clipboard
      .writeText(url)
      .then(() => setSay("Link copied. Send it to someone."))
      .catch((e) => {
        console.error("Copy failed", e);
        setSay("Copy the address bar to share this beat.");
      });
  }

  return (
    <section className="machine" id="machine" aria-label="Drum machine">
      <div className="deck">
        <button className="play" type="button" aria-pressed={playing} onClick={toggle}>
          <i aria-hidden="true" />
          <span>{playing ? "Stop" : "Play"}</span>
        </button>
        <div className="knob">
          <label htmlFor="bpm">Tempo</label>
          <output htmlFor="bpm">{bpm}</output>
          <input id="bpm" type="range" min={60} max={180} value={bpm} onChange={(e) => setBpm(+e.target.value)} />
        </div>
        <div className="knob">
          <label htmlFor="swing">Swing</label>
          <output htmlFor="swing">{swing}%</output>
          <input id="swing" type="range" min={0} max={60} value={swing} onChange={(e) => setSwing(+e.target.value)} />
        </div>
        <div className="knob">
          <label htmlFor="verb">Gated reverb</label>
          <output htmlFor="verb">{verb}%</output>
          <input id="verb" type="range" min={0} max={100} value={verb} onChange={(e) => { setVerb(+e.target.value); setReverb((+e.target.value / 100) * 0.7); }} />
        </div>
        <div className="knob">
          <label htmlFor="vol">Volume</label>
          <output htmlFor="vol">{vol}%</output>
          <input id="vol" type="range" min={0} max={100} value={vol} onChange={(e) => { setVol(+e.target.value); setVolume(+e.target.value / 100); }} />
        </div>
        <div className="knob pick">
          <label htmlFor="preset">Pattern</label>
          <select id="preset" value={preset} onChange={(e) => load(e.target.value)}>
            {Object.keys(PRESETS).map((n) => <option key={n}>{n}</option>)}
          </select>
        </div>
        <div className="tools">
          <button className="tool" type="button" onClick={() => { setPat(empty()); setSay("Pattern cleared"); }}>Clear</button>
          <button className="tool" type="button" onClick={share}>Copy link</button>
        </div>
      </div>
      <p className="sr-only" role="status">{say}</p>
      <div className="pager" role="group" aria-label="Steps shown">
        <button className="tool" type="button" aria-pressed={page === 0} onClick={() => setPage(0)}>Steps 1 to 8</button>
        <button className="tool" type="button" aria-pressed={page === 1} onClick={() => setPage(1)}>Steps 9 to 16</button>
      </div>
      <div className="leds" aria-hidden="true">
        <b />
        {Array.from({ length: STEPS }, (_, i) => <i key={i} className={cur === i ? "on" : undefined} />)}
      </div>
      <div className="grid" data-pg={page}>
        {INST.map(([id, name, c], r) => (
          <div key={id} className={`row ${c}`} role="group" aria-label={name}>
            <button type="button" className="inst" aria-label={`Play ${name}`} onClick={() => tap(id)}>{name}</button>
            {pat[r].map((on, i) => (
              <button
                key={i}
                ref={(el) => { cells.current[r * STEPS + i] = el; }}
                type="button"
                className={`s ${i < 8 ? "b1" : "b2"}${Math.floor(i / 4) % 2 ? " alt" : ""}${cur === i ? " now" : ""}`}
                aria-pressed={on}
                aria-label={`${name}, step ${i + 1}`}
                tabIndex={focus[0] === r && focus[1] === i ? 0 : -1}
                onClick={() => flip(r, i)}
                onKeyDown={(e) => onPadKey(e, r, i)}
              />
            ))}
          </div>
        ))}
      </div>
      <p className="hint">Tap a drum&apos;s name to hear it. Space bar starts and stops. Arrow keys move around the pads.</p>
    </section>
  );
}
