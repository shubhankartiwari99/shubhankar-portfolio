import { Briefcase, GraduationCap } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import type { EducationEntry, WorkEntry } from "@/lib/content";

export default function Experience({ work, education }: { work: WorkEntry[]; education: EducationEntry[] }) {
  return (
    <section id="experience" className="container-x py-24 md:py-32">
      <SectionHeading
        eyebrow="Experience"
        title={
          <>
            Where I&apos;ve <span className="gradient-text">worked</span>
          </>
        }
      />

      <ol className="relative space-y-8 border-l border-white/10 pl-8 md:pl-10">
        {work.map((w, i) => (
          <li key={w.org} className="relative">
            <span
              className="absolute -left-[calc(2rem+9px)] top-7 grid h-[18px] w-[18px] place-items-center rounded-full border border-emerald/50 bg-[#06080e] md:-left-[calc(2.5rem+9px)]"
              aria-hidden="true"
            >
              <span className="h-2 w-2 rounded-full bg-emerald" />
            </span>
            <Reveal delay={i * 0.05} className="card p-6 md:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald/10 text-emerald">
                    <Briefcase size={20} />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-ink md:text-2xl">{w.org}</h3>
                    {w.place && <p className="text-sm text-ink-4">{w.place}</p>}
                  </div>
                </div>
                <span className="chip">{w.period}</span>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                {[...w.roles].reverse().map((r, j, all) => (
                  <span key={r} className="flex items-center gap-2">
                    <span
                      className={`rounded-lg border px-2.5 py-1 text-sm ${
                        j === all.length - 1 ? "border-emerald/40 bg-emerald/10 text-emerald" : "border-white/10 text-ink-2"
                      }`}
                    >
                      {r}
                    </span>
                    {j < all.length - 1 && <span className="text-ink-4" aria-hidden="true">→</span>}
                  </span>
                ))}
              </div>

              {w.context && <p className="mt-5 leading-relaxed text-ink-3">{w.context}</p>}
              <ul className="mt-4 space-y-2.5 text-ink-2">
                {w.points.map((p) => (
                  <li key={p} className="flex gap-3 leading-relaxed">
                    <span className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-emerald" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>

      <h3 className="mt-16 font-display text-2xl font-bold text-ink">Education</h3>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {education.map((e, i) => (
          <Reveal key={e.org} delay={i * 0.08} className="card card-hover p-6">
            <div className="flex items-start justify-between gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-indigo/15 text-indigo">
                <GraduationCap size={20} />
              </span>
              <span className="chip">{e.period}</span>
            </div>
            <h4 className="mt-4 font-display text-lg font-bold text-ink">{e.org}</h4>
            <p className="mt-1 text-ink-2">{e.degree}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-3">{e.note}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
