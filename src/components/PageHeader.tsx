import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function PageHeader({
  back,
  eyebrow,
  title,
  intro,
  children,
}: {
  back?: { href: string; label: string };
  eyebrow?: string;
  title: React.ReactNode;
  intro?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="container-x pb-12 pt-32 md:pt-40">
      {back && (
        <Link href={back.href} className="inline-flex items-center gap-2 font-mono text-xs text-ink-3 hover:text-emerald">
          <ArrowLeft size={14} /> {back.label}
        </Link>
      )}
      {eyebrow && (
        <p className={`eyebrow ${back ? "mt-8" : ""}`}>
          {eyebrow}
        </p>
      )}
      <h1 className="mt-4 max-w-4xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-ink md:text-6xl">
        {title}
      </h1>
      {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-3 md:text-xl">{intro}</p>}
      {children}
    </header>
  );
}
