import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="min-h-[70svh] px-pad pt-[16vh] pb-24">
      <p className="font-pixel text-[clamp(120px,24vw,360px)] leading-[0.8] font-bold text-accent">404</p>
      <h1 className="mt-8 font-display text-[clamp(36px,5vw,72px)] leading-none font-extrabold tracking-[-0.03em]">This track is not on the record.</h1>
      <p className="mt-6 text-muted">The page moved or never existed. <Link href="/" className="text-paper underline underline-offset-4">Head back home</Link>.</p>
    </main>
  );
}
