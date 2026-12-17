import Image from "next/image";

// Screenshot, or a drawn pixel cover so a new project never looks unfinished
export function Cover({ src, title, sizes, fit = "cover", priority = false, alt = "" }: { src?: string; title: string; sizes: string; fit?: "cover" | "contain"; priority?: boolean; alt?: string }) {
  if (src) return <Image src={src} alt={alt} fill sizes={sizes} preload={priority} className={fit === "cover" ? "object-cover" : "object-contain"} />;
  const letters = title.replace(/[^A-Za-z0-9 ]/g, "").split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("");
  return (
    <div aria-hidden className="absolute inset-0 grid place-items-center bg-[repeating-linear-gradient(90deg,var(--line)_0_2px,transparent_2px_14px),repeating-linear-gradient(0deg,var(--line)_0_2px,transparent_2px_14px)]">
      <span className="font-pixel text-[clamp(48px,8vw,120px)] font-bold text-accent">{letters}</span>
    </div>
  );
}
