// Single-colour icon drawn from the SVG's shape so it follows the colour scheme
export function TechIcon({ src, className = "" }: { src?: string; className?: string }) {
  if (!src) return null;
  return <span aria-hidden className={`inline-block bg-current ${className}`} style={{ mask: `url(${src}) center / contain no-repeat`, WebkitMask: `url(${src}) center / contain no-repeat` }} />;
}
