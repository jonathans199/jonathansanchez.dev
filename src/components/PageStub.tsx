// Placeholder for pages that later build phases replace
export function PageStub({ title, note }: { title: string; note: string }) {
  return (
    <main id="main" className="min-h-[70svh] px-pad pt-[16vh] pb-24">
      <h1 className="font-display text-[clamp(56px,10vw,170px)] leading-[0.95] font-extrabold tracking-[-0.04em]">{title}</h1>
      <p className="mt-6 max-w-[30em] text-[clamp(18px,1.6vw,24px)] text-muted">{note}</p>
    </main>
  );
}
