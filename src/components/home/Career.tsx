"use client";

import Link from "next/link";
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";
import type { Job } from "../../../content/experience";
import { hit, startAudio, type Voice } from "@/lib/drums";

// One drum per track, in track order
const voice: Voice[] = ["hat", "clap", "snare", "hitom", "cowbell", "rim", "lowtom", "open", "cowbell"];

type Props = { jobs: Job[]; from: number; to: number; heading: ReactNode; note: ReactNode };

// Experience as a step sequencer: one track per role, one step per year
export function Career({ jobs, from, to, heading, note }: Props) {
  const years = Array.from({ length: to - from + 1 }, (_, i) => from + i);
  const [open, setOpen] = useState(1);
  const [beat, setBeat] = useState<{ y: number; off: boolean } | null>(null);
  const timer = useRef<number | null>(null);
  const endOf = (j: Job) => (j.end === "present" ? to : j.end);
  const lit = (j: Job, y: number) => y >= j.start && y <= endOf(j);

  const stop = () => {
    if (timer.current !== null) window.clearInterval(timer.current);
    timer.current = null;
    setBeat(null);
  };

  const play = () => {
    if (timer.current !== null) return stop();
    let ac: AudioContext;
    try {
      ac = startAudio();
    } catch (e) {
      console.error("Audio is not available", e);
      return;
    }
    const steps = years.length * 2;
    let n = 0;
    const tick = () => {
      if (n >= steps) return stop();
      const y = from + Math.floor(n / 2);
      const off = n % 2 === 1;
      const t = ac.currentTime + 0.03;
      jobs.forEach((j, k) => {
        if (lit(j, y) && (!off || k === 0)) hit(voice[k % voice.length], t);
      });
      if (!off) hit("kick", t);
      setBeat({ y, off });
      n++;
    };
    tick();
    timer.current = window.setInterval(tick, 170);
  };

  useEffect(() => () => {
    if (timer.current !== null) window.clearInterval(timer.current);
  }, []);

  const playing = beat !== null;

  return (
    <section className="seq" id="experience" style={{ "--n": years.length } as CSSProperties}>
      <div className="seqhead">
        {heading}
        <div className="ctl">
          <p>{note}</p>
          <button className="play" type="button" aria-pressed={playing} onClick={play}>
            <i aria-hidden="true" />
            <span>{playing ? "Stop" : "Play my career"}</span>
          </button>
          <Link className="mk" href="/drum-machine">Or make your own beat</Link>
        </div>
      </div>
      <div className="years" aria-hidden="true">
        <span />
        {years.map((y) => (
          <span key={y} className={[y === to && "now", (y % 5 === 0 || y === from || y === to) && "tick"].filter(Boolean).join(" ") || undefined}>
            {String(y).slice(2)}
          </span>
        ))}
      </div>
      <ol className="tracks">
        {jobs.map((j, k) => (
          <li key={j.company} className={[j.cto && "cto", open === k && "open"].filter(Boolean).join(" ") || undefined}>
            <h3 className="trk-h">
              <button className="trk" type="button" aria-expanded={open === k} aria-controls={`job-${k}`} onClick={() => setOpen(open === k ? -1 : k)}>
                <b>{j.company}</b>
                {years.map((y) => {
                  const on = lit(j, y);
                  const col = beat?.y === y;
                  const struck = col && on && (!beat.off || k === 0);
                  return <i key={y} aria-hidden="true" className={[on && "lit", col && "col", struck && "hit"].filter(Boolean).join(" ") || undefined} />;
                })}
              </button>
            </h3>
            <div className="more" id={`job-${k}`}>
              <div>
                <dl>
                  <dt>{j.start} to {j.end}</dt>
                  <dd><small>{j.role}</small>{j.result}</dd>
                </dl>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
