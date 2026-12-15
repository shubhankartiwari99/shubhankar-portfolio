import Reveal from "./Reveal";

export default function SectionHeading({ eyebrow, title, intro }: { eyebrow: string; title: React.ReactNode; intro?: string }) {
  return (
    <Reveal className="mb-12 max-w-3xl">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl md:text-5xl">{title}</h2>
      {intro && <p className="mt-4 text-lg leading-relaxed text-ink-3">{intro}</p>}
    </Reveal>
  );
}
