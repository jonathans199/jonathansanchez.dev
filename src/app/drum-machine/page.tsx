import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import Link from "next/link";
import { DrumMachine } from "@/components/drum-machine/DrumMachine";
import "@/components/drum-machine/drum-machine.css";

export const metadata: Metadata = pageMeta({
  title: "Drum machine",
  description: "Make a beat on a free 80s drum machine in your browser. Nine synthesised drums, swing, gated reverb and shareable patterns.",
  path: "/drum-machine",
});

export default function Page() {
  return (
    <main id="main" className="dm">
      <header className="dm-head">
        <Link className="who" href="/">Jonathan Sanchez</Link>
        <h1>Make a beat.</h1>
        <p>An 80s drum machine that runs in your browser. Pick a pattern, tap the pads, and send your beat to a friend.</p>
      </header>

      <DrumMachine />

      <section className="dm-about">
        <h2>No samples.<br />Just math.</h2>
        <div>
          <p>Every drum is made live in your browser, the way 80s machines made them: oscillators, filtered noise and a short, hard-cut reverb on the snare.</p>
          <p>I play drums in Notorious, a Duran Duran tribute band, and lead engineering teams the rest of the week. This is where the two meet.</p>
          <p>It&apos;s also where the whole site comes from. The design borrows from these machines: the career timeline is a step sequencer, the numbers read out like a pixel display, and every page keeps the beat.</p>
          <Link className="pill" href="/">Meet Jonathan</Link>
        </div>
      </section>
    </main>
  );
}
