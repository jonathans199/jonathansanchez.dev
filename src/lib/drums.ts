// 80s drum voices synthesised live with the Web Audio API; browser only
export const VOICES = ["kick", "snare", "clap", "hat", "open", "lowtom", "hitom", "cowbell", "rim"] as const;
export type Voice = (typeof VOICES)[number];
type Filter = [BiquadFilterType, number, number?];

let ac: AudioContext | null = null;
let out: GainNode;
let reverbIn: ConvolverNode;
let reverbWet: GainNode;
let noiseBuffer: AudioBuffer;
let openHat: GainNode | null = null;

function init(): AudioContext {
  if (ac) return ac;
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  ac = new Ctor();
  const comp = ac.createDynamicsCompressor();
  comp.threshold.value = -14;
  comp.ratio.value = 4;
  out = ac.createGain();
  out.gain.value = 0.8;
  out.connect(comp).connect(ac.destination);

  const rate = ac.sampleRate;
  noiseBuffer = ac.createBuffer(1, rate, rate);
  const n = noiseBuffer.getChannelData(0);
  for (let i = 0; i < n.length; i++) n[i] = Math.random() * 2 - 1;

  // Gated reverb: a dense tail cut off hard, the classic 80s snare
  const len = Math.floor(rate * 0.28);
  const ir = ac.createBuffer(2, len, rate);
  for (let c = 0; c < 2; c++) {
    const d = ir.getChannelData(c);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - (i / len) * 0.35) * (i > len - 220 ? (len - i) / 220 : 1);
  }
  reverbIn = ac.createConvolver();
  reverbIn.buffer = ir;
  reverbWet = ac.createGain();
  reverbWet.gain.value = 0.35;
  reverbIn.connect(reverbWet).connect(out);
  return ac;
}

function envelope(g: GainNode, t: number, peak: number, d: number) {
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(peak, t + 0.001);
  g.gain.exponentialRampToValueAtTime(0.0001, t + d);
}

function chain(src: AudioNode, filters: Filter[] = []): AudioNode {
  let node = src;
  for (const [type, f, q] of filters) {
    const b = ac!.createBiquadFilter();
    b.type = type;
    b.frequency.value = f;
    if (q) b.Q.value = q;
    node.connect(b);
    node = b;
  }
  return node;
}

function send(g: GainNode, amount: number) {
  if (!amount) return;
  const s = ac!.createGain();
  s.gain.value = amount;
  g.connect(s).connect(reverbIn);
}

function noise(t: number, d: number, filters: Filter[], peak: number, rev = 0) {
  const s = ac!.createBufferSource();
  const g = ac!.createGain();
  s.buffer = noiseBuffer;
  envelope(g, t, peak, d);
  chain(s, filters).connect(g).connect(out);
  send(g, rev);
  s.start(t);
  s.stop(t + d + 0.05);
}

function tone(t: number, type: OscillatorType, f0: number, f1: number, bend: number, d: number, peak: number, rev = 0, filters: Filter[] = []) {
  const o = ac!.createOscillator();
  const g = ac!.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f0, t);
  if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + bend);
  envelope(g, t, peak, d);
  chain(o, filters).connect(g).connect(out);
  send(g, rev);
  o.start(t);
  o.stop(t + d + 0.05);
}

function metal(t: number, d: number, peak: number): GainNode {
  const g = ac!.createGain();
  const bus = ac!.createGain();
  for (const r of [2, 3, 4.16, 5.43, 6.79, 8.21]) {
    const o = ac!.createOscillator();
    o.type = "square";
    o.frequency.value = 40 * r;
    o.connect(bus);
    o.start(t);
    o.stop(t + d + 0.05);
  }
  chain(bus, [["bandpass", 10000], ["highpass", 7000]]).connect(g).connect(out);
  envelope(g, t, peak, d);
  return g;
}

const play: Record<Voice, (t: number, v: number) => void> = {
  kick: (t, v) => { tone(t, "sine", 160, 42, 0.32, 0.55, 1.1 * v); tone(t, "triangle", 900, 120, 0.02, 0.03, 0.35 * v); },
  snare: (t, v) => { noise(t, 0.22, [["highpass", 1400], ["lowpass", 9000]], 0.55 * v, 0.9); tone(t, "triangle", 220, 160, 0.06, 0.12, 0.45 * v, 0.5); },
  clap: (t, v) => { for (const o of [0, 0.011, 0.022]) noise(t + o, 0.012, [["bandpass", 1150, 1.4]], 0.8 * v); noise(t + 0.03, 0.2, [["bandpass", 1150, 1.2]], 0.7 * v, 0.8); },
  hat: (t, v) => {
    if (openHat) { openHat.gain.cancelScheduledValues(t); openHat.gain.setTargetAtTime(0, t, 0.008); openHat = null; }
    metal(t, 0.055, 0.32 * v);
  },
  open: (t, v) => { openHat = metal(t, 0.42, 0.28 * v); },
  lowtom: (t, v) => tone(t, "sine", 140, 80, 0.3, 0.45, 0.8 * v, 0.25),
  hitom: (t, v) => tone(t, "sine", 240, 140, 0.25, 0.35, 0.7 * v, 0.25),
  cowbell: (t, v) => { tone(t, "square", 540, 0, 0, 0.28, 0.16 * v, 0, [["bandpass", 800, 1.5]]); tone(t, "square", 800, 0, 0, 0.28, 0.16 * v, 0, [["bandpass", 800, 1.5]]); },
  rim: (t, v) => { tone(t, "triangle", 1700, 0, 0, 0.03, 0.5 * v, 0, [["highpass", 800]]); noise(t, 0.02, [["bandpass", 3000, 2]], 0.3 * v); },
};

/** Creates or resumes audio; call from a user gesture. */
export function startAudio(): AudioContext {
  const ctx = init();
  if (ctx.state !== "running") ctx.resume().catch((e) => console.error("Audio could not start", e));
  return ctx;
}

export function hit(voice: Voice, time?: number, velocity = 1) {
  const ctx = init();
  play[voice](time ?? ctx.currentTime, velocity);
}

export function setVolume(x: number) {
  init();
  out.gain.value = x;
}

export function setReverb(x: number) {
  init();
  reverbWet.gain.value = x;
}
