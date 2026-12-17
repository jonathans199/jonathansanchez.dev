import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import Image from "next/image";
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
          <p>It&apos;s also where the whole site comes from. The design borrows from the Roland TR-909: the career timeline is a step sequencer, the numbers read out like a pixel display, and every page keeps the beat.</p>
          <Link className="pill" href="/">Meet Jonathan</Link>
        </div>
      </section>

      <figure className="dm-muse">
        <Image src="/img/roland-tr-909.webp" width={1600} height={945} sizes="(max-width: 1320px) 92vw, 1240px" alt="A Roland TR-909 Rhythm Composer seen from above: rows of black knobs, a red tempo display and sixteen cream step buttons" />
        <figcaption>
          <span>The muse: Roland TR-909 Rhythm Composer, 1983.</span>{" "}
          Photo by <a href="https://www.flickr.com/photos/54581307@N00" rel="noopener">Brandon Daniel</a>, <a href="https://commons.wikimedia.org/wiki/File:Roland_TR-909_(large).jpg" rel="noopener">via Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0/" rel="license noopener">CC BY-SA 2.0</a>.
        </figcaption>
      </figure>
    </main>
  );
}
